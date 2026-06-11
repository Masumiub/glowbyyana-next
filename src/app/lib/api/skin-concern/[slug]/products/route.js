import { getProductsBySkinConcern } from '@/app/lib/api/skinConcernProducts';

export async function GET(_request, { params }) {
  try {
    const { slug } = params;

    if (!slug) {
      return new Response(
        JSON.stringify({ error: 'Skin concern slug is required' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const products = await getProductsBySkinConcern(slug, 500);
    return new Response(JSON.stringify(products), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Skin concern products API error:', error);
    return new Response(
      JSON.stringify({ error: `Failed to fetch skin concern products: ${error.message}` }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
