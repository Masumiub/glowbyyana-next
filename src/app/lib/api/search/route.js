// app/api/search/route.js
import api from '@/app/lib/api/woocommerce';
import { withRetry } from '@/app/lib/api/apiWrapper';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawQuery = searchParams.get('q')?.trim();
    const query = rawQuery?.toLowerCase();
    const page = parseInt(searchParams.get('page') || '1', 10) || 1;
    const limit = parseInt(searchParams.get('limit') || '8', 10) || 8;
    
    if (!query || query.length < 2) {
      return new Response(
        JSON.stringify({ error: 'Query must be at least 2 characters' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    // Direct WooCommerce search (fast): avoid fetching all products/categories first.
    const [productsResponse, categoriesResponse] = await Promise.all([
      withRetry(() => api.get("products", {
        search: rawQuery,
        per_page: limit,
        page,
        status: 'publish',
        _fields: 'id,slug,name,price,images,status',
        revalidate: 120
      }), 2, 700),
      withRetry(() => api.get("products/categories", {
        search: rawQuery,
        per_page: 5,
        hide_empty: true,
        _fields: 'id,name,slug',
        revalidate: 300
      }), 2, 700)
    ]);

    const products = productsResponse.data || [];
    const categories = categoriesResponse.data || [];
    const publishedProducts = products.filter((product) => product?.status === 'publish');
    const totalProducts = parseInt(productsResponse.headers['x-wp-total'] || '0', 10) || products.length;
    const totalPages = parseInt(productsResponse.headers['x-wp-totalpages'] || '1', 10) || 1;

    return new Response(JSON.stringify({
      products: publishedProducts,
      categories,
      pagination: {
        currentPage: page,
        totalPages,
        totalProducts,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('❌ Search API Error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to search: ' + error.message }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
