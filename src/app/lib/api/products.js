//lib/api/products.js
import api from './woocommerce';
import { withRetry } from './apiWrapper';

// Global products cache
let allProductsCache = null;
let allProductsTimestamp = 0;
let allProductsInFlight = null;
const ALL_PRODUCTS_CACHE_DURATION = 5 * 60 * 1000;

const categoryCache = new Map();
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes
const MAX_FETCH_LIMIT = 300;

function isFresh(timestamp, ttl = CACHE_DURATION) {
  return Date.now() - timestamp < ttl;
}

function serializeParams(params = {}) {
  return JSON.stringify(
    Object.keys(params)
      .sort()
      .reduce((acc, key) => {
        acc[key] = params[key];
        return acc;
      }, {})
  );
}

export async function getProductsByCategory(categoryId, limit = 120) {
  // Check cache first
  const safeLimit = Math.min(Math.max(limit, 1), MAX_FETCH_LIMIT);
  const cacheKey = `category-${categoryId}-${safeLimit}`;
  const cached = categoryCache.get(cacheKey);
  
  if (cached && isFresh(cached.timestamp)) {
    console.log(`📦 Returning cached products for category ${categoryId}`);
    return cached.products;
  }

  try {
    console.log(`🔄 Fetching products for category ${categoryId}`);

    let products = [];
    let page = 1;
    let hasMore = true;
    const perPage = 100;

    while (hasMore && products.length < safeLimit) {
      const response = await withRetry(() => api.get("products", {
        category: categoryId,
        per_page: perPage,
        page,
        status: 'publish'
      }), 2, 900);

      const pageProducts = response.data || [];
      if (!pageProducts.length) break;

      products = [...products, ...pageProducts];
      hasMore = pageProducts.length === perPage;
      page += 1;
    }

    const categoryProducts = products.slice(0, safeLimit);

    console.log(`✅ Found ${categoryProducts.length} products for category ${categoryId}`);

    // Cache the results
    categoryCache.set(cacheKey, {
      products: categoryProducts,
      timestamp: Date.now()
    });

    return categoryProducts;
  } catch (error) {
    console.error(`❌ Error fetching products for category ${categoryId}:`, error);
    return [];
  }
}

export async function getProductsByBrand(brandId, limit = 120) {
  const safeLimit = Math.min(Math.max(limit, 1), MAX_FETCH_LIMIT);
  const cacheKey = `brand-${brandId}-${safeLimit}`;
  const cached = categoryCache.get(cacheKey);

  if (cached && isFresh(cached.timestamp)) {
    console.log(`📦 Returning cached products for brand ${brandId}`);
    return cached.products;
  }

  try {
    console.log(`🔄 Fetching products for brand ${brandId}`);

    let products = [];
    let page = 1;
    let hasMore = true;
    const perPage = 100;

    while (hasMore && products.length < safeLimit) {
      const response = await withRetry(() => api.get('products', {
        brand: brandId,
        per_page: perPage,
        page,
        status: 'publish'
      }), 2, 900);

      const pageProducts = response.data || [];
      if (!pageProducts.length) break;

      products = [...products, ...pageProducts];
      hasMore = pageProducts.length === perPage;
      page += 1;
    }

    const brandProducts = products.slice(0, safeLimit);
    categoryCache.set(cacheKey, {
      products: brandProducts,
      timestamp: Date.now()
    });

    return brandProducts;
  } catch (error) {
    console.error(`❌ Error fetching products for brand ${brandId}:`, error);
    return [];
  }
}


export async function getProductsByCategoryPaginated(categoryId, page = 1, limit = 10) {
  const combinedCacheKey = `category-${categoryId}-page-data-${page}-limit-${limit}`;
  const combinedCached = categoryCache.get(combinedCacheKey);
  if (combinedCached && isFresh(combinedCached.timestamp)) {
    return combinedCached.products;
  }

  const cacheKey = `category-${categoryId}-page-${page}-limit-${limit}`;
  const cached = categoryCache.get(cacheKey);
  
  if (cached && isFresh(cached.timestamp)) return cached.products;

  try {
    const response = await withRetry(() => api.get("products", {
      category: categoryId,
      per_page: limit,
      page: page,
      status: 'publish'
    }), 2, 1000);

    const products = response.data || [];
    
    categoryCache.set(cacheKey, {
      products: products,
      timestamp: Date.now()
    });

    categoryCache.set(`category-${categoryId}-count`, {
      count: parseInt(response.headers['x-wp-total']) || 0,
      timestamp: Date.now()
    });

    categoryCache.set(combinedCacheKey, {
      products,
      timestamp: Date.now()
    });

    return products;
  } catch (error) {
    console.error(`Error fetching paginated products:`, error);
    return [];
  }
}

export async function getProductsByCategoryPageData(categoryId, page = 1, limit = 10) {
  const cacheKey = `category-${categoryId}-page-data-${page}-limit-${limit}`;
  const cached = categoryCache.get(cacheKey);
  if (cached && isFresh(cached.timestamp)) {
    return { products: cached.products, total: cached.total };
  }

  try {
    const response = await withRetry(() => api.get("products", {
      category: categoryId,
      per_page: limit,
      page: page,
      status: 'publish'
    }), 2, 1000);

    const products = response.data || [];
    const total = parseInt(response.headers['x-wp-total']) || 0;
    const now = Date.now();

    categoryCache.set(cacheKey, {
      products,
      total,
      timestamp: now
    });

    categoryCache.set(`category-${categoryId}-page-${page}-limit-${limit}`, {
      products,
      timestamp: now
    });

    categoryCache.set(`category-${categoryId}-count`, {
      count: total,
      timestamp: now
    });

    return { products, total };
  } catch (error) {
    console.error(`Error fetching category page data:`, error);
    return { products: [], total: 0 };
  }
}

export async function getFilteredProductsPage({
  page = 1,
  limit = 12,
  search = '',
  minPrice,
  maxPrice,
  categoryIds = [],
  brandIds = []
} = {}) {
  const normalizedPage = Math.max(1, Number(page) || 1);
  const normalizedLimit = Math.min(50, Math.max(1, Number(limit) || 12));
  const normalizedCategoryIds = Array.from(
    new Set((categoryIds || []).map((id) => Number(id)).filter((id) => Number.isFinite(id) && id > 0))
  );
  const normalizedBrandIds = Array.from(
    new Set((brandIds || []).map((id) => Number(id)).filter((id) => Number.isFinite(id) && id > 0))
  );

  const cacheKey = `filtered-products-${JSON.stringify({
    p: normalizedPage,
    l: normalizedLimit,
    s: search || '',
    min: minPrice ?? null,
    max: maxPrice ?? null,
    c: normalizedCategoryIds,
    b: normalizedBrandIds
  })}`;
  const cached = categoryCache.get(cacheKey);
  if (cached && isFresh(cached.timestamp, 2 * 60 * 1000)) {
    return cached.data;
  }

  try {
    const response = await withRetry(() => api.get('products', {
      per_page: normalizedLimit,
      page: normalizedPage,
      status: 'publish',
      ...(search ? { search } : {}),
      ...(minPrice !== undefined && minPrice !== null && minPrice !== '' ? { min_price: minPrice } : {}),
      ...(maxPrice !== undefined && maxPrice !== null && maxPrice !== '' ? { max_price: maxPrice } : {}),
      ...(normalizedCategoryIds.length ? { category: normalizedCategoryIds.join(',') } : {}),
      ...(normalizedBrandIds.length ? { brand: normalizedBrandIds.join(',') } : {}),
      _fields: 'id,name,slug,price,images,categories,attributes'
    }), 2, 1000);

    const products = response.data || [];
    const total = parseInt(response.headers['x-wp-total'] || '0', 10) || products.length;
    const totalPages = parseInt(response.headers['x-wp-totalpages'] || '1', 10) || 1;
    const data = { products, total, totalPages };

    categoryCache.set(cacheKey, {
      data,
      timestamp: Date.now()
    });

    return data;
  } catch (error) {
    console.error('Error fetching filtered products page:', error);
    return { products: [], total: 0, totalPages: 1 };
  }
}


export async function getProductsCountByCategory(categoryId) {
  const cacheKey = `category-${categoryId}-count`;
  const cached = categoryCache.get(cacheKey);
  
  if (cached && isFresh(cached.timestamp)) return cached.count;

  try {
    const response = await withRetry(() => api.get("products", {
      category: categoryId,
      per_page: 1, // Minimal data
      page: 1
    }), 2, 1000);

    const total = parseInt(response.headers['x-wp-total']) || 0;
    
    categoryCache.set(cacheKey, {
      count: total,
      timestamp: Date.now()
    });

    return total;
  } catch (error) {
    console.error(`Error fetching products count:`, error);
    return 0;
  }
}


export async function getLatestProducts(limit = 8) {
  const cacheKey = `latest-${limit}`;
  const cached = categoryCache.get(cacheKey);

  if (cached && isFresh(cached.timestamp, 2 * 60 * 1000)) {
    return cached.products;
  }

  try {
    const response = await withRetry(() => api.get("products", {
      per_page: limit,
      orderby: 'date',
      order: 'desc',
      status: 'publish'
    }), 2, 1200);
    
    const products = response.data || [];
    categoryCache.set(cacheKey, {
      products,
      timestamp: Date.now()
    });

    console.log('Products fetched successfully:', products.length);
    return products;
  } catch (error) {
    console.error('Error fetching latest products:', error);
    
    // More detailed error logging
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
      console.error('Response headers:', error.response.headers);
    } else if (error.request) {
      console.error('No response received:', error.request);
    } else {
      console.error('Error message:', error.message);
    }
    
    if (cached?.products?.length) {
      console.warn('Serving stale latest products cache due to upstream failure');
      return cached.products;
    }
    return [];
  }
}


export async function getAllProducts(params = {}) { //params = {}
  const hasParams = Object.keys(params).length > 0;
  const normalizedParams = hasParams ? params : { status: 'publish' };
  const paramsKey = serializeParams(normalizedParams);

  if (!hasParams && allProductsCache && isFresh(allProductsTimestamp, ALL_PRODUCTS_CACHE_DURATION)) {
    console.log('📦 Returning cached all products');
    return allProductsCache;
  }

  if (!hasParams && allProductsInFlight) {
    return allProductsInFlight;
  }

  const executeFetch = async () => {
    try {
      let allProducts = [];
      let page = 1;
      let hasMore = true;

      // Fetch all pages of products
      while (hasMore) {
        const response = await withRetry(() => api.get("products", {
          per_page: 50, // WooCommerce max per page is 100
          page: page,
          ...normalizedParams
        }), 3, 1000);

        if (response.data && response.data.length > 0) {
          allProducts = [...allProducts, ...response.data];
          page++;
          
          if (response.data.length < 50) {
            hasMore = false;
          }
        } else {
          hasMore = false;
        }
      }

      if (!hasParams) {
        allProductsCache = allProducts;
        allProductsTimestamp = Date.now();
      } else {
        categoryCache.set(`all-products-${paramsKey}`, {
          products: allProducts,
          timestamp: Date.now()
        });
      }

      console.log(`📦 Fetched ${allProducts.length} products total`);
      return allProducts;
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  };

  if (hasParams) {
    const cached = categoryCache.get(`all-products-${paramsKey}`);
    if (cached && isFresh(cached.timestamp)) {
      return cached.products;
    }
    return executeFetch();
  }

  allProductsInFlight = executeFetch();

  try {
    return await allProductsInFlight;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  } finally {
    allProductsInFlight = null;
  }
}


export async function getProductBySlug(slug) {
  try {
    const response = await withRetry(() => api.get("products", {
      slug: slug,
      status: 'publish'
    }), 3, 1200);
    return response.data[0] || null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function getProductsByIds(ids = []) {
  const normalizedIds = Array.from(
    new Set((ids || []).map((id) => Number(id)).filter((id) => Number.isFinite(id) && id > 0))
  );

  if (!normalizedIds.length) return [];

  try {
    const response = await withRetry(() => api.get('products', {
      include: normalizedIds.join(','),
      per_page: normalizedIds.length,
      page: 1,
      status: 'publish'
    }), 2, 1000);

    return response.data || [];
  } catch (error) {
    console.error('Error fetching products by ids:', error);
    return [];
  }
}

export async function getRelatedProducts({
  productId,
  relatedIds = [],
  categoryIds = [],
  limit = 8
} = {}) {
  const normalizedLimit = Math.min(8, Math.max(4, Number(limit) || 4));
  const normalizedProductId = Number(productId);
  const normalizedRelatedIds = Array.from(
    new Set((relatedIds || []).map((id) => Number(id)).filter((id) => Number.isFinite(id) && id > 0))
  ).filter((id) => id !== normalizedProductId);
  const normalizedCategoryIds = Array.from(
    new Set((categoryIds || []).map((id) => Number(id)).filter((id) => Number.isFinite(id) && id > 0))
  );

  if (!Number.isFinite(normalizedProductId)) return [];

  const cacheKey = `related-${normalizedProductId}-${normalizedRelatedIds.join(',')}-${normalizedCategoryIds.join(',')}-${normalizedLimit}`;
  const cached = categoryCache.get(cacheKey);
  if (cached && isFresh(cached.timestamp, 5 * 60 * 1000)) {
    return cached.products;
  }

  try {
    let related = [];

    if (normalizedRelatedIds.length > 0) {
      const response = await withRetry(() => api.get('products', {
        include: normalizedRelatedIds.join(','),
        per_page: normalizedRelatedIds.length,
        page: 1,
        status: 'publish'
      }), 2, 1000);

      related = (response.data || []).slice(0, normalizedLimit);
    }

    if (related.length < normalizedLimit && normalizedCategoryIds.length > 0) {
      const response = await withRetry(() => api.get('products', {
        category: normalizedCategoryIds.join(','),
        per_page: 20,
        page: 1,
        status: 'publish',
        orderby: 'date',
        order: 'desc'
      }), 2, 1000);

      related = [
        ...related,
        ...(response.data || []).filter((item) => Number(item.id) !== normalizedProductId)
      ].slice(0, normalizedLimit);
    }

    if (related.length < normalizedLimit) {
      const fallback = await withRetry(() => api.get('products', {
        per_page: 20,
        page: 1,
        status: 'publish',
        orderby: 'date',
        order: 'desc'
      }), 2, 1000);

      const fallbackProducts = (fallback.data || []).filter((item) => Number(item.id) !== normalizedProductId);
      const existingIds = new Set(related.map((item) => item.id));
      for (const item of fallbackProducts) {
        if (existingIds.has(item.id)) continue;
        related.push(item);
        existingIds.add(item.id);
        if (related.length >= normalizedLimit) break;
      }
    }

    const products = related.slice(0, normalizedLimit);
    categoryCache.set(cacheKey, {
      products,
      timestamp: Date.now()
    });

    return products;
  } catch (error) {
    console.error('Error fetching related products:', error);
    return [];
  }
}
