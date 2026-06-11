import Link from 'next/link';
import { getAllCategories } from '@/app/lib/api/categories';
import { getFilteredProductsPage } from '@/app/lib/api/products';
import ProductsFilter from '@/app/components/products/ProductsFilter';
import { skinTypes } from '@/app/lib/utils/skinTypes';
import { skinConcerns } from '@/app/lib/utils/skinConcerns';

export const revalidate = 300;
export const dynamic = 'force-dynamic';
export const dynamicParams = true;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const concern = skinConcerns.find((item) => item.slug === slug);

  return {
    title: `${concern?.name || 'Skin Concern'} - Glow by Yana`,
    description: concern?.description || 'Browse products by skin concern.',
  };
}

function parseComma(value) {
  if (!value) return [];
  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function resolveConcernCategorySlug(concern) {
  if (!concern) return null;
  if (concern.categorySlug) return concern.categorySlug;

  const path = concern.wordpressCategoryPath || '';
  const segments = path.split('/').filter(Boolean);
  return segments[segments.length - 1] || null;
}

export default async function SkinConcernPage({ params, searchParams }) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  const concern = skinConcerns.find((item) => item.slug === slug);
  if (!concern) {
    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Skin Concern Not Found</h1>
        <p className="text-gray-600">The skin concern "{slug}" doesn't exist.</p>
      </div>
    );
  }

  try {
    const page = parseInt(resolvedSearchParams?.page || '1', 10) || 1;
    const minPrice = resolvedSearchParams?.minPrice || '';
    const maxPrice = resolvedSearchParams?.maxPrice || '';
    const selectedCategoryIds = parseComma(resolvedSearchParams?.categories);
    const selectedSkinTypes = parseComma(resolvedSearchParams?.skinTypes);

    const allCategories = await getAllCategories();
    const categoryOptions = allCategories.map((cat) => ({
      id: String(cat.id),
      name: cat.name,
    }));

    const concernCategorySlug = resolveConcernCategorySlug(concern);
    const concernCategory = allCategories.find((cat) => cat.slug === concernCategorySlug);
    if (!concernCategory) {
      return (
        <div className="w-full md:max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">{concern.name}</h1>
          <p className="text-gray-600 mb-4">
            We could not map this concern to a category yet. Please try again shortly.
          </p>
          <Link href="/categories" className="btn btn-primary">Browse Categories</Link>
        </div>
      );
    }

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

    const categoryIds = Array.from(
      new Set([String(concernCategory.id), ...selectedCategoryIds, ...selectedSkinTypeCategoryIds])
    );

    const { products, total, totalPages } = await getFilteredProductsPage({
      page,
      limit: 12,
      minPrice,
      maxPrice,
      categoryIds,
    });

    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-8">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">{concern.icon}</div>
            <h2 className="text-2xl font-bold mb-2">No Products Found</h2>
            <p className="text-gray-600 mb-4">
              We are still curating products for {concern.name.toLowerCase()}.
            </p>
            <Link href="/categories" className="btn btn-primary">Browse All Categories</Link>
          </div>
        ) : (
          <ProductsFilter
            products={products}
            heading={concern.name}
            subheading={concern.description}
            emptyMessage={`Try changing filters to find products for ${concern.name.toLowerCase()}.`}
            basePath={`/skin-concern/${slug}`}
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
    console.error(`Skin concern page error for ${concern.name}:`, error);

    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">{concern.name}</h1>
        <p className="text-gray-600 mb-4">
          We are currently updating this page. Please try again soon.
        </p>
        <Link href="/" className="btn btn-outline">Continue Shopping</Link>
      </div>
    );
  }
}
