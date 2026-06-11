import api from './woocommerce';
import { withRetry } from './apiWrapper';


// Cache for categories
let categoriesCache = null;
let categoriesTimestamp = 0;
let categoriesInFlight = null;
const CATEGORIES_CACHE_DURATION = 10 * 60 * 1000;
const categoryBySlugCache = new Map();
const slugAliases = {
  moisturizer: 'moisturiser',
  moisturiser: 'moisturizer',
};

function isFresh(timestamp, ttl = CATEGORIES_CACHE_DURATION) {
  return Date.now() - timestamp < ttl;
}

export async function getAllCategories() {

  // Return cached categories if available
  if (categoriesCache && isFresh(categoriesTimestamp)) {
    console.log('📦 Returning cached categories');
    return categoriesCache;
  }

  if (categoriesInFlight) {
    return categoriesInFlight;
  }

  categoriesInFlight = (async () => {
    try {
      let allCategories = [];
      let page = 1;
      let hasMore = true;
      const maxPages = 20;

      // Fetch all pages of categories
      while (hasMore && page <= maxPages) {
        const response = await withRetry(() => api.get("products/categories", {
          per_page: 100,
          page: page,
          hide_empty: true,
          orderby: 'name',
          order: 'asc'
        }), 2, 1200);

        if (response.data && response.data.length > 0) {
          allCategories = [...allCategories, ...response.data];
          page++;
          
          if (response.data.length < 100) {
            hasMore = false;
          }
        } else {
          hasMore = false;
        }
      }

      categoriesCache = allCategories;
      categoriesTimestamp = Date.now();
      allCategories.forEach((cat) => {
        if (cat?.slug) {
          categoryBySlugCache.set(cat.slug, { category: cat, timestamp: Date.now() });
        }
      });

      console.log(`📦 Fetched ${allCategories.length} categories total`);
      return allCategories;
    } catch (error) {
      console.error('Error fetching categories:', error);
      if (categoriesCache?.length) {
        console.warn('Serving stale categories cache due to upstream failure');
        return categoriesCache;
      }
      return [];
    } finally {
      categoriesInFlight = null;
    }
  })();

  return categoriesInFlight;
}

export async function getCategoryBySlug(slug) {
  const normalizedSlug = String(slug || '').trim().toLowerCase();
  const aliasSlug = slugAliases[normalizedSlug];

  const cached = categoryBySlugCache.get(slug);
  if (cached && isFresh(cached.timestamp)) {
    return cached.category;
  }

  if (categoriesCache?.length) {
    const fromAllCache =
      categoriesCache.find((cat) => cat.slug === normalizedSlug) ||
      (aliasSlug ? categoriesCache.find((cat) => cat.slug === aliasSlug) : null) ||
      null;
    if (fromAllCache) {
      categoryBySlugCache.set(normalizedSlug, { category: fromAllCache, timestamp: Date.now() });
      if (aliasSlug) {
        categoryBySlugCache.set(aliasSlug, { category: fromAllCache, timestamp: Date.now() });
      }
      return fromAllCache;
    }
  }

  try {
    const response = await withRetry(() => api.get("products/categories", {
      slug: normalizedSlug,
      hide_empty: true
    }), 2, 1200);
    let category = response.data[0] || null;

    if (!category && aliasSlug) {
      const aliasResponse = await withRetry(() => api.get("products/categories", {
        slug: aliasSlug,
        hide_empty: true
      }), 2, 1200);
      category = aliasResponse.data[0] || null;
    }

    if (category?.slug) {
      categoryBySlugCache.set(category.slug, { category, timestamp: Date.now() });
      categoryBySlugCache.set(normalizedSlug, { category, timestamp: Date.now() });
      if (aliasSlug) {
        categoryBySlugCache.set(aliasSlug, { category, timestamp: Date.now() });
      }
    }
    return category;
  } catch (error) {
    console.error('Error fetching category:', error);
    if (categoriesCache?.length) {
      const staleCategory =
        categoriesCache.find((cat) => cat.slug === normalizedSlug) ||
        (aliasSlug ? categoriesCache.find((cat) => cat.slug === aliasSlug) : null) ||
        null;
      if (staleCategory) {
        console.warn(`Serving stale category "${normalizedSlug}" due to upstream failure`);
        return staleCategory;
      }
    }
    return null;
  }
}
