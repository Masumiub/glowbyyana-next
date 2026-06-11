// app/skin-type/[slug]/page.js
export const revalidate = 300;
export const dynamic = 'force-dynamic';
export const dynamicParams = true;

import { getAllCategories } from '@/app/lib/api/categories';
import { getFilteredProductsPage } from '@/app/lib/api/products';
import { skinTypes } from '@/app/lib/utils/skinTypes';
import ProductsFilter from '@/app/components/products/ProductsFilter';
import Link from 'next/link';

export async function generateStaticParams() {
  // Build on-demand to avoid dynamic rendering conflicts with query-string pagination.
  return [];
}

function parseComma(value) {
  if (!value) return [];
  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export default async function SkinTypePage({ params, searchParams }) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  
  const skinType = skinTypes.find(st => st.slug === slug);

  if (!skinType) {
    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Skin Type Not Found</h1>
        <p className="text-gray-600">The skin type youre looking for doesnt exist.</p>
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

    const effectiveSkinTypes = selectedSkinTypes.length ? selectedSkinTypes : [slug];
    const selectedSkinTypeCategoryIds = effectiveSkinTypes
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
    });

    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-8">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold mb-2">Exploring {skinType.name} Products</h2>
            <p className="text-gray-600 mb-4">
              {"We're curating the perfect products for " + skinType.name.toLowerCase() + ". Check back soon or browse our current collection."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/categories" className="btn btn-primary">
                Browse All Categories
              </Link>
              <Link href="/search" className="btn btn-outline">
                Search Products
              </Link>
            </div>
          </div>
        ) : (
          <ProductsFilter
            products={products}
            heading={skinType.name}
            subheading={skinType.description}
            emptyMessage={`Try changing filters to find products for ${skinType.name.toLowerCase()}.`}
            basePath={`/skin-type/${slug}`}
            currentPage={page}
            totalPages={totalPages}
            totalProducts={total}
            categoryOptions={categoryOptions}
            skinTypeOptions={skinTypes.map((type) => ({ slug: type.slug, name: type.name }))}
            appliedFilters={{
              minPrice,
              maxPrice,
              categoryIds: selectedCategoryIds,
              skinTypes: effectiveSkinTypes,
              extraParams: {},
            }}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error(`❌ Skin type page error for ${skinType.name}:`, error.message);
    
    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">{skinType.icon}</div>
        <h1 className="text-3xl font-bold mb-4">{skinType.name}</h1>
        <p className="text-gray-600 mb-4">
          Were currently updating our product recommendations for {skinType.name.toLowerCase()}.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/categories" className="btn btn-primary">
            Browse Categories
          </Link>
          <Link href="/" className="btn btn-outline">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }
}
