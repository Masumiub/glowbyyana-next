import { getAllCategories } from './categories';
import { getAllProducts, getProductsByCategory } from './products';
import { skinConcerns } from '../utils/skinConcerns';

const skinConcernCache = new Map();
const CACHE_DURATION = 10 * 60 * 1000;

const skinConcernSearchTerms = {
  'acne-pimples-treatment': ['acne', 'pimple', 'breakout', 'blemish'],
  'large-pores-scars-solution': ['pores', 'scar', 'texture'],
  'brightening-lightening-whitening': ['brightening', 'lightening', 'whitening', 'glow'],
  'anti-aging-wrinkle-care': ['anti aging', 'wrinkle', 'fine line', 'aging'],
  'dark-spot-pigmentation-melasma': ['dark spot', 'pigmentation', 'melasma'],
  'oil-sebum-control': ['oil', 'sebum', 'shine control'],
  'spot-blemish-treatment': ['spot', 'blemish'],
  'sun-burn-damage-control': ['sun burn', 'sun damage', 'after sun'],
  'dark-circles-treatment': ['dark circle', 'under eye'],
  'dryness-dehydration-solution': ['dry', 'dehydration', 'dehydrated', 'hydration'],
  'blackheads-whiteheads-care': ['blackhead', 'whitehead'],
  'redness-rashes-solution': ['redness', 'rash', 'irritation', 'sensitive'],
};

function isFresh(entry) {
  return entry && Date.now() - entry.timestamp < CACHE_DURATION;
}

function getConcernConfig(slug) {
  return skinConcerns.find((concern) => concern.slug === slug);
}

function resolveConcernCategorySlug(concernConfig) {
  if (!concernConfig) return null;
  if (concernConfig.categorySlug) return concernConfig.categorySlug;

  const path = concernConfig.wordpressCategoryPath || '';
  const segments = path.split('/').filter(Boolean);
  return segments[segments.length - 1] || null;
}

async function fallbackTextSearch(skinConcernSlug, limit = 100) {
  const terms = skinConcernSearchTerms[skinConcernSlug] || [];
  if (!terms.length) return [];

  const allProducts = await getAllProducts();
  const regex = new RegExp(terms.join('|'), 'i');

  return allProducts.filter((product) => {
    if (!product) return false;
    const searchableText = `
      ${product.name || ''}
      ${product.short_description || ''}
      ${product.description || ''}
      ${product.tags?.map((tag) => tag?.name || '').join(' ') || ''}
      ${product.categories?.map((cat) => cat?.name || '').join(' ') || ''}
      ${product.attributes?.map((attr) => attr?.options?.join(' ') || '').join(' ') || ''}
    `.toLowerCase();

    return regex.test(searchableText);
  }).slice(0, limit);
}

async function getResolvedProductsForSkinConcern(skinConcernSlug) {
  const cacheKey = `skin-concern-${skinConcernSlug}-resolved`;
  const cached = skinConcernCache.get(cacheKey);
  if (isFresh(cached)) {
    return cached.products;
  }

  const concernConfig = getConcernConfig(skinConcernSlug);
  const categorySlug = resolveConcernCategorySlug(concernConfig);

  if (categorySlug) {
    const categories = await getAllCategories();
    const category = categories.find((item) => item.slug === categorySlug);
    if (category) {
      const products = await getProductsByCategory(category.id, 300);
      skinConcernCache.set(cacheKey, { products, timestamp: Date.now() });
      return products;
    }
  }

  const fallbackProducts = await fallbackTextSearch(skinConcernSlug, 10000);
  skinConcernCache.set(cacheKey, { products: fallbackProducts, timestamp: Date.now() });
  return fallbackProducts;
}

export async function getProductsBySkinConcern(skinConcernSlug, limit = 100) {
  const cacheKey = `skin-concern-${skinConcernSlug}`;
  const cached = skinConcernCache.get(cacheKey);
  if (isFresh(cached)) {
    return cached.products;
  }

  try {
    const products = (await getResolvedProductsForSkinConcern(skinConcernSlug)).slice(0, limit);
    skinConcernCache.set(cacheKey, { products, timestamp: Date.now() });
    return products;
  } catch (error) {
    console.error(`Error fetching products for skin concern ${skinConcernSlug}:`, error);
    return fallbackTextSearch(skinConcernSlug, limit);
  }
}

export async function getProductsBySkinConcernPaginated(skinConcernSlug, page = 1, limit = 10) {
  const cacheKey = `skin-concern-${skinConcernSlug}-page-${page}-limit-${limit}`;
  const cached = skinConcernCache.get(cacheKey);
  if (isFresh(cached)) {
    return cached.products;
  }

  try {
    const products = await getResolvedProductsForSkinConcern(skinConcernSlug);
    const skip = (page - 1) * limit;
    const paginated = products.slice(skip, skip + limit);
    skinConcernCache.set(cacheKey, { products: paginated, timestamp: Date.now() });
    return paginated;
  } catch (error) {
    console.error(`Error fetching paginated products for skin concern ${skinConcernSlug}:`, error);
    return [];
  }
}

export async function getSkinConcernProductsCount(skinConcernSlug) {
  const cacheKey = `skin-concern-${skinConcernSlug}-count`;
  const cached = skinConcernCache.get(cacheKey);
  if (isFresh(cached)) {
    return cached.count;
  }

  try {
    const count = (await getResolvedProductsForSkinConcern(skinConcernSlug)).length;
    skinConcernCache.set(cacheKey, { count, timestamp: Date.now() });
    return count;
  } catch (error) {
    console.error(`Error counting products for skin concern ${skinConcernSlug}:`, error);
    return 0;
  }
}

export function clearSkinConcernCache() {
  skinConcernCache.clear();
}
