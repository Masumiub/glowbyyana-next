import { getCategoryBySlug } from '@/app/lib/api/categories';
import { getAllCategories } from '@/app/lib/api/categories';
import { getFilteredProductsPage } from '@/app/lib/api/products';
import ProductsFilter from '@/app/components/products/ProductsFilter';
import { skinTypes } from '@/app/lib/utils/skinTypes';

export const revalidate = 300;
export const dynamic = 'force-dynamic';
export const dynamicParams = true;

export async function generateStaticParams() {
  // Build on-demand to avoid high request volume to WooCommerce during build.
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return {
    title: `${slug?.replace(/-/g, ' ') || 'Category'} - Glow by Yana`,
    description: 'Browse our products',
  };
}

function parseComma(value) {
  if (!value) return [];
  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export default async function CategoryPage({ params, searchParams }) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  
  try {
    // Fetch category first
    const category = await getCategoryBySlug(slug);

    if (!category) {
      return (
        <div className="w-full md:max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
          <p className="text-gray-600">The category "{slug}" doesn't exist.</p>
          <a href="/categories" className="btn btn-primary mt-4">Browse Categories</a>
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

    const categoryIds =
      selectedCategoryIds.length > 0
        ? [...selectedCategoryIds, ...selectedSkinTypeCategoryIds]
        : [String(category.id), ...selectedSkinTypeCategoryIds];

    const { products, total, totalPages } = await getFilteredProductsPage({
      page,
      limit: 12,
      minPrice,
      maxPrice,
      categoryIds,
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
              We're working on adding more products to this category.
            </p>
            <a href="/categories" className="btn btn-primary">
              Browse All Categories
            </a>
          </div>
        ) : (
          <ProductsFilter
            products={products}
            heading={category.name}
            subheading={category.description || `Browse products in ${category.name}.`}
            emptyMessage="Try changing filters to find products in this category."
            basePath={`/categories/${slug}`}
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
    console.error('❌ Category page error:', error);
    
    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Temporarily Unavailable</h1>
        <p className="text-gray-600 mb-4">
          We're having trouble loading this category right now. Please try again later.
        </p>
        <a href="/categories" className="btn btn-primary">
          Browse Categories
        </a>
      </div>
    );
  }
}
