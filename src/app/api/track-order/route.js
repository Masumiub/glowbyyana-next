import api from '@/app/lib/api/woocommerce';

function createJsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get('order_id')?.trim();
  const billingEmail = searchParams.get('billing_email')?.trim();

  if (!orderId || !billingEmail) {
    return createJsonResponse(
      {
        success: false,
        error: 'Order ID and billing email are required.',
      },
      400
    );
  }

  try {
    let order = null;

    const numericId = /^\d+$/.test(orderId);

    if (numericId) {
      try {
        const response = await api.get(`orders/${orderId}`, { cache: 'no-store' });
        order = response.data;
      } catch (error) {
        if (error?.status !== 404) {
          throw error;
        }
      }
    }

    if (!order) {
      const listResponse = await api.get('orders', {
        search: orderId,
        per_page: 10,
        cache: 'no-store',
      });
      const orders = Array.isArray(listResponse.data) ? listResponse.data : [];
      order = orders.find(
        (item) =>
          String(item.id) === orderId ||
          String(item.number) === orderId ||
          String(item.number) === `#${orderId}`
      );
    }

    if (!order) {
      return createJsonResponse(
        {
          success: false,
          error: 'Order not found. Please check your Order ID and try again.',
        },
        404
      );
    }

    const orderEmail = order.billing?.email?.trim().toLowerCase();
    if (orderEmail !== billingEmail.toLowerCase()) {
      return createJsonResponse(
        {
          success: false,
          error: 'Billing email does not match this order.',
        },
        403
      );
    }

    return createJsonResponse({ success: true, order });
  } catch (error) {
    const message = error?.response?.data?.message || error?.message || 'Unable to retrieve order details.';
    const status = error?.status || 500;

    return createJsonResponse(
      {
        success: false,
        error: message,
        details: error?.response?.data || null,
      },
      status
    );
  }
}
