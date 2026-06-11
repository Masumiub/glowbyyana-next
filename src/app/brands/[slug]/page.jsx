import { getAllCategories } from '@/app/lib/api/categories';
import { getBrandBySlug } from '@/app/lib/api/brands';
import { getFilteredProductsPage } from '@/app/lib/api/products';
import ProductsFilter from '@/app/components/products/ProductsFilter';
import { skinTypes } from '@/app/lib/utils/skinTypes';

export const revalidate = 300;
export const dynamic = 'force-dynamic';
export const dynamicParams = true;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return {
    title: `${slug?.replace(/-/g, ' ') || 'Brand'} - Glow by Yana`,
    description: 'Browse products by brand.',
  };
}

function parseComma(value) {
  if (!value) return [];
  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export default async function BrandPage({ params, searchParams }) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  try {
    const brand = await getBrandBySlug(slug);

    if (!brand) {
      return (
        <div className="w-full md:max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Brand Not Found</h1>
          <p className="text-gray-600">The brand "{slug}" doesn't exist.</p>
          <a href="/brands" className="btn btn-primary mt-4">Browse Brands</a>
        </div>
      );
    }

    const page = parseInt(resolvedSearchParams?.page || '1', 10) || 1;
    const minPrice = resolvedSearchParams?.minPrice || '';
    const maxPrice = resolvedSearchParams?.maxPrice || '';
    const selectedCategoryIds = parseComma(resolvedSearchParams?.categories);
    const selectedSkinTypes = parseComma(resolvedSearchParams?.skinTypes);

    const allCategories = await getAllCategories();
    const skinTypeIdMap = new Map(
      skinTypes
        .map((type) => {
          const categoryBySlug = allCategories.find((cat) => cat.slug === type.slug);
          return [type.slug, categoryBySlug?.id];
        })
        .filter(([, id]) => id)
    );

    const selectedSkinTypeCategoryIds = selectedSkinTypes
      .map((skinSlug) => skinTypeIdMap.get(skinSlug))
      .filter(Boolean)
      .map(String);

    const categoryIds = [...selectedCategoryIds, ...selectedSkinTypeCategoryIds];

    const { products, total, totalPages } = await getFilteredProductsPage({
      page,
      limit: 12,
      minPrice,
      maxPrice,
      categoryIds,
      brandIds: [brand.id],
    });

    const categoryOptions = allCategories.map((cat) => ({
      id: String(cat.id),
      name: cat.name,
    }));

    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-8">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold mb-2">No Products Found</h2>
            <p className="text-gray-600 mb-4">
              We're working on adding more products for {brand.name}.
            </p>
            <a href="/brands" className="btn btn-primary">
              Browse All Brands
            </a>
          </div>
        ) : (
          <ProductsFilter
            products={products}
            heading={brand.name}
            subheading={`Browse products by ${brand.name}.`}
            emptyMessage={`Try changing filters to find products from ${brand.name}.`}
            basePath={`/brands/${slug}`}
            currentPage={page}
            totalPages={totalPages}
            totalProducts={total}
            categoryOptions={categoryOptions}
            skinTypeOptions={skinTypes.map((type) => ({ slug: type.slug, name: type.name }))}
            appliedFilters={{
              minPrice,
              maxPrice,
              categoryIds: selectedCategoryIds,
              skinTypes: selectedSkinTypes,
              extraParams: {},
            }}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('Brand page error:', error);

    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Temporarily Unavailable</h1>
        <p className="text-gray-600 mb-4">
          We're having trouble loading this brand right now. Please try again later.
        </p>
        <a href="/brands" className="btn btn-primary">
          Browse Brands
        </a>
      </div>
    );
  }
}
