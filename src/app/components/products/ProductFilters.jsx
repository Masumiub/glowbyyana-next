'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProductCard from '@/app/components/ui/ProductCard';

const DEFAULT_PRICE_MIN = 0;
const DEFAULT_PRICE_MAX = 10000;

function toNumberOrNull(value) {
  if (value === '' || value === null || value === undefined) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function buildParams({
  page = 1,
  minPrice,
  maxPrice,
  categoryIds = [],
  skinTypes = [],
  extraParams = {}
}) {
  const params = new URLSearchParams();
  params.set('page', String(page));
  if (minPrice !== '' && minPrice !== null && minPrice !== undefined) params.set('minPrice', String(minPrice));
  if (maxPrice !== '' && maxPrice !== null && maxPrice !== undefined) params.set('maxPrice', String(maxPrice));
  if (categoryIds.length) params.set('categories', categoryIds.join(','));
  if (skinTypes.length) params.set('skinTypes', skinTypes.join(','));

  Object.entries(extraParams).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      params.set(key, String(value));
    }
  });

  return params.toString();
}

export default function ProductFilters({
  products = [],
  heading = 'Products',
  subheading = '',
  emptyMessage = 'No products found for the selected filters.',
  basePath = '',
  currentPage = 1,
  totalPages = 1,
  totalProducts = 0,
  categoryOptions = [],
  skinTypeOptions = [],
  appliedFilters = {
    minPrice: '',
    maxPrice: '',
    categoryIds: [],
    skinTypes: [],
    extraParams: {},
  },
}) {
  const router = useRouter();
  const [minPrice, setMinPrice] = useState(appliedFilters.minPrice || '');
  const [maxPrice, setMaxPrice] = useState(appliedFilters.maxPrice || '');
  const [selectedCategories, setSelectedCategories] = useState(appliedFilters.categoryIds || []);
  const [selectedSkinTypes, setSelectedSkinTypes] = useState(appliedFilters.skinTypes || []);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const visibleProducts = useMemo(() => products || [], [products]);
  const priceBounds = useMemo(() => {
    const prices = (products || [])
      .map((product) => toNumberOrNull(product?.price))
      .filter((price) => price !== null);
    const minFromProducts = prices.length ? Math.floor(Math.min(...prices)) : DEFAULT_PRICE_MIN;
    const maxFromProducts = prices.length ? Math.ceil(Math.max(...prices)) : DEFAULT_PRICE_MAX;

    const appliedMin = toNumberOrNull(appliedFilters.minPrice);
    const appliedMax = toNumberOrNull(appliedFilters.maxPrice);

    const min = Math.max(
      DEFAULT_PRICE_MIN,
      Math.min(minFromProducts, appliedMin ?? minFromProducts)
    );
    const max = Math.max(
      min + 1,
      Math.max(maxFromProducts, appliedMax ?? maxFromProducts, DEFAULT_PRICE_MAX)
    );

    return { min, max };
  }, [products, appliedFilters.minPrice, appliedFilters.maxPrice]);

  const minPriceNumber = Math.max(
    priceBounds.min,
    Math.min(toNumberOrNull(minPrice) ?? priceBounds.min, priceBounds.max - 1)
  );
  const maxPriceNumber = Math.min(
    priceBounds.max,
    Math.max(toNumberOrNull(maxPrice) ?? priceBounds.max, minPriceNumber + 1)
  );

  function toggleItem(value, selectedList, setter) {
    setter(
      selectedList.includes(value)
        ? selectedList.filter((item) => item !== value)
        : [...selectedList, value]
    );
  }

  const renderFilterPanel = () => (
    <div className="bg-white border border-gray-200 rounded-xl p-4 h-fit">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-lg">Filters</h2>
        <button onClick={clearFilters} className="btn btn-xs btn-ghost" type="button">
          Clear
        </button>
      </div>

      <div className="space-y-5">
        <div>
          <p className="font-medium mb-2 text-sm">Price Range</p>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>৳ {minPriceNumber}</span>
              <span>৳ {maxPriceNumber}</span>
            </div>
            <div className="relative h-8">
              <input
                type="range"
                min={priceBounds.min}
                max={priceBounds.max}
                value={minPriceNumber}
                onChange={(e) => {
                  const nextMin = Math.min(Number(e.target.value), maxPriceNumber - 1);
                  setMinPrice(String(nextMin));
                }}
                className="range range-xs absolute inset-x-0 top-0"
              />
              <input
                type="range"
                min={priceBounds.min}
                max={priceBounds.max}
                value={maxPriceNumber}
                onChange={(e) => {
                  const nextMax = Math.max(Number(e.target.value), minPriceNumber + 1);
                  setMaxPrice(String(nextMax));
                }}
                className="range range-xs absolute inset-x-0 top-3"
              />
            </div>
          </div>
        </div>

        <div>
          <p className="font-medium mb-2 text-sm">Categories</p>
          <div className="max-h-44 overflow-y-auto space-y-1 pr-1">
            {categoryOptions.map((cat) => (
              <label key={cat.id} className="label cursor-pointer justify-start gap-2 py-0.5">
                <input
                  type="checkbox"
                  className="checkbox checkbox-xs"
                  checked={selectedCategories.includes(String(cat.id))}
                  onChange={() => toggleItem(String(cat.id), selectedCategories, setSelectedCategories)}
                />
                <span className="label-text text-sm">{cat.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <p className="font-medium mb-2 text-sm">Skin Types</p>
          <div className="max-h-44 overflow-y-auto space-y-1 pr-1">
            {skinTypeOptions.map((type) => (
              <label key={type.slug} className="label cursor-pointer justify-start gap-2 py-0.5">
                <input
                  type="checkbox"
                  className="checkbox checkbox-xs"
                  checked={selectedSkinTypes.includes(type.slug)}
                  onChange={() => toggleItem(type.slug, selectedSkinTypes, setSelectedSkinTypes)}
                />
                <span className="label-text text-sm">{type.name}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <button className="btn btn-sm btn-primary w-full mt-4" type="button" onClick={applyFilters}>
        Apply Filters
      </button>
    </div>
  );

  function applyFilters() {
    const normalizedMin = toNumberOrNull(minPrice);
    const normalizedMax = toNumberOrNull(maxPrice);
    const safeMin =
      normalizedMin !== null ? Math.max(priceBounds.min, Math.min(normalizedMin, priceBounds.max - 1)) : '';
    const safeMax =
      normalizedMax !== null ? Math.max(safeMin === '' ? priceBounds.min : safeMin + 1, Math.min(normalizedMax, priceBounds.max)) : '';

    const query = buildParams({
      page: 1,
      minPrice: safeMin,
      maxPrice: safeMax,
      categoryIds: selectedCategories,
      skinTypes: selectedSkinTypes,
      extraParams: appliedFilters.extraParams || {},
    });
    router.push(`${basePath}?${query}`);
  }

  function clearFilters() {
    setMinPrice('');
    setMaxPrice('');
    setSelectedCategories([]);
    setSelectedSkinTypes([]);
    const query = buildParams({
      page: 1,
      categoryIds: [],
      skinTypes: [],
      extraParams: appliedFilters.extraParams || {},
    });
    router.push(`${basePath}?${query}`);
  }

  function paginationHref(targetPage) {
    const query = buildParams({
      page: targetPage,
      minPrice: appliedFilters.minPrice,
      maxPrice: appliedFilters.maxPrice,
      categoryIds: appliedFilters.categoryIds || [],
      skinTypes: appliedFilters.skinTypes || [],
      extraParams: appliedFilters.extraParams || {},
    });
    return `${basePath}?${query}`;
  }

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">{heading}</h1>
        {subheading ? <p className="text-gray-600 max-w-2xl mx-auto">{subheading}</p> : null}
      </div>

      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
          className="btn btn-block "
        >
          Filter Options {mobileFiltersOpen ? '▲' : '▼'}
        </button>
        {mobileFiltersOpen ? (
          <div className="mt-4">
            {renderFilterPanel()}
          </div>
        ) : null}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6">
        <aside className="hidden md:block">
          <div className="md:sticky md:top-24">
            {renderFilterPanel()}
          </div>
        </aside>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-sm md:text-base">
              Showing {visibleProducts.length} of {totalProducts} products
            </p>
            {totalPages > 1 ? (
              <p className="text-gray-500 text-sm">
                Page {currentPage} of {totalPages}
              </p>
            ) : null}
          </div>

          {visibleProducts.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-gray-300 rounded-xl">
              <h3 className="text-2xl font-semibold mb-2">No Products Found</h3>
              <p className="text-gray-600">{emptyMessage}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {totalPages > 1 ? (
            <div className="flex justify-center items-center gap-2 pt-2">
              <a
                className={`btn btn-sm ${currentPage === 1 ? 'btn-disabled' : ''}`}
                href={currentPage === 1 ? '#' : paginationHref(currentPage - 1)}
              >
                Prev
              </a>
              <a
                className={`btn btn-sm ${currentPage === totalPages ? 'btn-disabled' : ''}`}
                href={currentPage === totalPages ? '#' : paginationHref(currentPage + 1)}
              >
                Next
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
