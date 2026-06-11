import { getBrandBySlug } from '@/app/lib/api/brands';
import { getProductsByBrand } from '@/app/lib/api/products';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (!slug) {
      return new Response(
        JSON.stringify({ error: 'Brand slug is required' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const brand = await getBrandBySlug(slug);
    if (!brand) {
      return new Response(
        JSON.stringify({ error: `Brand "${slug}" not found` }),
        {
          status: 404,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const products = await getProductsByBrand(brand.id);
    return new Response(JSON.stringify(products), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: `Failed to fetch brand products: ${error.message}` }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
