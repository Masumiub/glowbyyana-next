// app/search/page.js
import { getFilteredProductsPage } from '@/app/lib/api/products';
import { getAllCategories } from '@/app/lib/api/categories';
import ProductsFilter from '@/app/components/products/ProductsFilter';
import { skinTypes } from '@/app/lib/utils/skinTypes';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

function parseComma(value) {
  if (!value) return [];
  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export default async function SearchPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const { q } = resolvedSearchParams;
  const query = q?.toLowerCase().trim();

  if (!query) {
    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Search</h1>
        <p className="text-gray-600">Enter a search term to find products.</p>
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
      search: q,
      minPrice,
      maxPrice,
      categoryIds,
    });

    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-8">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold mb-2">No products found</h2>
            <p className="text-gray-600 mb-4">
              Try different keywords or browse our categories
            </p>
            <Link href="/" className="btn btn-primary">
              Browse Categories
            </Link>
          </div>
        ) : (
          <ProductsFilter
            products={products}
            heading="Search Results"
            subheading={`${total} products found for "${query}"`}
            emptyMessage={`No products matched "${query}" with the selected filters.`}
            basePath="/search"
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
              extraParams: { q },
            }}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('Search page error:', error);
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Error</h1>
        <p className="text-gray-600">Failed to load search results.</p>
      </div>
    );
  }
}
