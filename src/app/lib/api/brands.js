import api from './woocommerce';
import { withRetry } from './apiWrapper';

let brandsCache = null;
let brandsTimestamp = 0;
let brandsInFlight = null;
const BRANDS_CACHE_DURATION = 10 * 60 * 1000;
const brandBySlugCache = new Map();

function isFresh(timestamp, ttl = BRANDS_CACHE_DURATION) {
  return Date.now() - timestamp < ttl;
}

export async function getAllBrands() {
  if (brandsCache && isFresh(brandsTimestamp)) {
    return brandsCache;
  }

  if (brandsInFlight) {
    return brandsInFlight;
  }

  brandsInFlight = (async () => {
    try {
      let allBrands = [];
      let page = 1;
      let hasMore = true;
      const maxPages = 20;

      while (hasMore && page <= maxPages) {
        const response = await withRetry(() => api.get('products/brands', {
          per_page: 100,
          page,
          hide_empty: true,
          orderby: 'name',
          order: 'asc'
        }), 2, 1200);

        const pageBrands = response.data || [];
        if (!pageBrands.length) {
          hasMore = false;
          break;
        }

        allBrands = [...allBrands, ...pageBrands];
        hasMore = pageBrands.length === 100;
        page += 1;
      }

      brandsCache = allBrands;
      brandsTimestamp = Date.now();
      allBrands.forEach((brand) => {
        if (brand?.slug) {
          brandBySlugCache.set(brand.slug, { brand, timestamp: Date.now() });
        }
      });

      return allBrands;
    } catch (error) {
      console.error('Error fetching brands:', error);
      if (brandsCache?.length) {
        console.warn('Serving stale brands cache due to upstream failure');
        return brandsCache;
      }
      return [];
    } finally {
      brandsInFlight = null;
    }
  })();

  return brandsInFlight;
}

export async function getBrandBySlug(slug) {
  const normalizedSlug = String(slug || '').trim().toLowerCase();

  const cached = brandBySlugCache.get(normalizedSlug);
  if (cached && isFresh(cached.timestamp)) {
    return cached.brand;
  }

  if (brandsCache?.length) {
    const fromAllCache = brandsCache.find((brand) => brand.slug === normalizedSlug) || null;
    if (fromAllCache) {
      brandBySlugCache.set(normalizedSlug, { brand: fromAllCache, timestamp: Date.now() });
      return fromAllCache;
    }
  }

  try {
    const response = await withRetry(() => api.get('products/brands', {
      slug: normalizedSlug,
      hide_empty: true
    }), 2, 1200);

    const brand = response.data?.[0] || null;
    if (brand?.slug) {
      brandBySlugCache.set(brand.slug, { brand, timestamp: Date.now() });
      brandBySlugCache.set(normalizedSlug, { brand, timestamp: Date.now() });
    }

    return brand;
  } catch (error) {
    console.error('Error fetching brand:', error);
    if (brandsCache?.length) {
      const staleBrand = brandsCache.find((item) => item.slug === normalizedSlug) || null;
      if (staleBrand) {
        console.warn(`Serving stale brand "${normalizedSlug}" due to upstream failure`);
        return staleBrand;
      }
    }
    return null;
  }
}
