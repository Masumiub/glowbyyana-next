// app/products/[slug]/page.js
import ProductDetails from '@/app/components/products/ProductDetails';
import { getProductBySlug, getProductsByIds, getRelatedProducts } from '@/app/lib/api/products';


export const revalidate = 300;
export const dynamic = 'force-dynamic';
export const dynamicParams = true;

export async function generateStaticParams() {
  // Avoid hammering WooCommerce during build; pages are generated on-demand with ISR.
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params; // Await params
  try {
    const product = await getProductBySlug(slug);

    if (!product) {
      return {
        title: 'Product - Glow by Yana',
        description: 'Browse premium skincare products at Glow by Yana.',
      };
    }
    
    return {
      title: `${product?.name} - Glow by Yana`,
      description: product?.short_description || product?.description,
    };
  } catch (error) {
    return {
      title: 'Product - Glow by Yana',
      description: 'Browse premium skincare products at Glow by Yana.',
    };
  }
}

export default async function ProductPage({ params }) {
  const { slug } = await params; // Await params
  
  let product = null;
  try {
    product = await getProductBySlug(slug);
  } catch (error) {
    console.error(`Product page fetch failed for slug "${slug}":`, error?.message || error);
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Temporarily Unavailable</h1>
        <p className="text-gray-600">
          We are having trouble loading this product right now. Please try again shortly.
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
        <p className="text-gray-600">The product youre looking for doesnt exist.</p>
      </div>
    );
  }

  const relatedProducts = await getRelatedProducts({
    productId: product.id,
    relatedIds: product.related_ids || [],
    categoryIds: (product.categories || []).map((cat) => cat.id),
    limit: 8
  });

  const isBoughtTogetherMetaKey = (key = '') => {
    const normalized = String(key).toLowerCase();
    return [
      'woobt_ids',
      '_woobt_ids',
      'woobt_products',
      'woobt_selected_products',
      'woobt_related_ids',
      'woosb_ids',
      '_woosb_ids'
    ].includes(normalized) || normalized.includes('woobt');
  };

  const parseIds = (value) => {
    const normalize = (ids) => Array.from(
      new Set((ids || []).map((id) => Number(id)).filter((id) => Number.isFinite(id) && id > 0))
    );

    if (!value) return [];

    if (Array.isArray(value)) {
      const ids = value.flatMap((item) => {
        if (typeof item === 'number' || typeof item === 'string') return [item];
        if (item && typeof item === 'object') {
          return [item.id, item.product_id, item.productId, item.value];
        }
        return [];
      });
      return normalize(ids);
    }

    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (!trimmed) return [];

      try {
        const parsed = JSON.parse(trimmed);
        return parseIds(parsed);
      } catch {
        // Handles formats like "123/1 456/1" and PHP serialized values containing "123/1".
        const slashPatternIds = Array.from(trimmed.matchAll(/(\d+)\/\d+/g)).map((match) => Number(match[1]));
        if (slashPatternIds.length > 0) return normalize(slashPatternIds);

        // Handles quoted numeric strings, e.g. a:1:{i:0;s:3:"123";}
        const quotedIds = Array.from(trimmed.matchAll(/"(\d+)"/g)).map((match) => Number(match[1]));
        if (quotedIds.length > 0) return normalize(quotedIds);

        const ids = trimmed
          .split(/[,\s|]+/)
          .map((token) => Number(token.trim()))
          .filter(Number.isFinite);
        return normalize(ids);
      }
    }

    if (typeof value === 'object') {
      const directIds = normalize([
        value.id,
        value.product_id,
        value.productId,
        value.value
      ]);

      if (directIds.length > 0) return directIds;

      const nestedIds = Object.values(value).flatMap((nested) => parseIds(nested));
      return normalize(nestedIds);
    }

    return [];
  };

  const fetchBoughtTogetherIdsFromHtml = async (permalink) => {
    if (!permalink) return [];

    try {
      const response = await fetch(permalink, { cache: 'no-store' });
      if (!response.ok) return [];

      const html = await response.text();
      const ids = Array.from(
        html.matchAll(/class=["'][^"']*woobt-product[^"']*["'][^>]*data-pid=["'](\d+)["']/g)
      ).map((match) => Number(match[1]));

      return Array.from(
        new Set(ids.filter((id) => Number.isFinite(id) && id > 0 && id !== Number(product.id)))
      );
    } catch (error) {
      console.error('Failed to parse bought together ids from product HTML:', error?.message || error);
      return [];
    }
  };

  let boughtTogetherIds = Array.isArray(product.meta_data)
    ? Array.from(
      new Set(
        product.meta_data
          .filter((meta) => isBoughtTogetherMetaKey(meta?.key))
          .flatMap((meta) => parseIds(meta?.value))
          .filter((id) => Number.isFinite(id) && Number(id) > 0 && Number(id) !== Number(product.id))
      )
    )
    : [];

  if (boughtTogetherIds.length === 0) {
    boughtTogetherIds = await fetchBoughtTogetherIdsFromHtml(product.permalink);
  }

  const boughtTogetherProducts = boughtTogetherIds.length > 0
    ? await getProductsByIds(boughtTogetherIds)
    : [];

  return <ProductDetails product={product} relatedProducts={relatedProducts} boughtTogetherProducts={boughtTogetherProducts} />;
}
