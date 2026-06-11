'use client';

import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle,
  Clock3,
  CreditCard,
  Hash,
  Mail,
  Package,
  Search,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

function formatMoney(value) {
  const amount = Number(value);
  if (Number.isNaN(amount)) return value;
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function TrackOrderPage() {
  const [form, setForm] = useState({ orderId: '', billingEmail: '' });
  const [errors, setErrors] = useState({ orderId: '', billingEmail: '' });
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const validateOrderId = (value) => {
    if (!value.trim()) return 'Order ID is required.';
    if (!/^[0-9]+$/.test(value.trim())) {
      return 'Order ID can only contain numbers.';
    }
    return '';
  };

  const validateEmail = (value) => {
    if (!value.trim()) return 'Billing email is required.';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value.trim())) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));

    setErrors((prev) => {
      const next = { ...prev };
      if (field === 'orderId') next.orderId = validateOrderId(value);
      if (field === 'billingEmail') next.billingEmail = validateEmail(value);
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setOrder(null);

    const orderIdError = validateOrderId(form.orderId);
    const billingEmailError = validateEmail(form.billingEmail);
    setErrors({ orderId: orderIdError, billingEmail: billingEmailError });

    if (orderIdError || billingEmailError) {
      setError('Please fix the highlighted fields before continuing.');
      return;
    }

    setLoading(true);

    try {
      const params = new URLSearchParams({
        order_id: form.orderId.trim(),
        billing_email: form.billingEmail.trim(),
      });

      const response = await fetch(`/api/track-order?${params.toString()}`, {
        cache: 'no-store',
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Unable to track order.');
      }

      setOrder(data.order);
      setMessage('Order found successfully.');
    } catch (err) {
      setError(err.message || 'Unable to track order.');
    } finally {
      setLoading(false);
    }
  };

  const orderStatusLabel = order?.status ? String(order.status).replace(/_/g, ' ') : '';
  const shippingLine = order?.shipping_lines?.[0] || {};
  const shippingMethod = shippingLine.method_title || shippingLine.name || 'Shipping';
  const shippingTotal = shippingLine.total || '0.00';
  const orderTotal = order?.total || '0.00';
  const orderSubtotal = order?.line_items
    ? order.line_items.reduce((sum, item) => sum + Number(item.total || 0), 0)
    : 0;
  const isSubmitDisabled =
    loading ||
    Boolean(errors.orderId) ||
    Boolean(errors.billingEmail) ||
    !form.orderId.trim() ||
    !form.billingEmail.trim();

  return (
    <div className="w-full md:max-w-7xl mx-auto px-4 py-16">
      <div className="mb-12 rounded-3xl border border-[#ead9c5] bg-gradient-to-br from-[#fff7ef] to-[#f8ead7] p-8 shadow-xl shadow-slate-200/40">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-slate-900/10">
              <Search className="h-4 w-4" />
              Track your order instantly
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Track Your Order
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
                Enter your order ID and billing email to see the latest status, delivery details, and order summary from your purchase.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-center gap-3 text-slate-900">
                <Clock3 className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="text-sm font-semibold">Live updates</p>
                  <p className="text-sm text-slate-500">Always fresh status from WooCommerce.</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-center gap-3 text-slate-900">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-sm font-semibold">Secure lookup</p>
                  <p className="text-sm text-slate-500">Your billing email validates every request.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] ">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Order tracking</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Quick search</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700">
              <UserCheck className="h-4 w-4" />
              Verified access
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 ">
            <div className="grid gap-6 lg:grid-cols-2">
              <label className="block">
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Hash className="h-4 w-4 text-slate-400" />
                  Order ID
                </div>
                <input
                  type="text"
                  value={form.orderId}
                  onChange={handleChange('orderId')}
                  placeholder="e.g. 6916"
                  className={`mt-2 w-full rounded-3xl border px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 ${errors.orderId ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-100' : 'border-slate-200 bg-slate-50'}`}
                />
                {errors.orderId ? <p className="mt-2 text-sm text-red-600">{errors.orderId}</p> : null}
              </label>

              <label className="block">
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Mail className="h-4 w-4 text-slate-400" />
                  Billing email
                </div>
                <input
                  type="email"
                  value={form.billingEmail}
                  onChange={handleChange('billingEmail')}
                  placeholder="you@example.com"
                  className={`mt-2 w-full rounded-3xl border px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 ${errors.billingEmail ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-100' : 'border-slate-200 bg-slate-50'}`}
                />
                {errors.billingEmail ? <p className="mt-2 text-sm text-red-600">{errors.billingEmail}</p> : null}
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitDisabled}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-8 py-4 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Tracking…' : 'Track order'}
              <ArrowRight className="h-4 w-4" />
            </button>

            {error ? (
              <div className="rounded-3xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
                <div className="flex items-center gap-2 font-semibold">Oops</div>
                <p className="mt-1">{error}</p>
              </div>
            ) : null}

            {message && !order ? (
              <div className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700">
                {message}
              </div>
            ) : null}
          </form>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-3 text-slate-800">
                <Package className="h-5 w-5 text-indigo-500" />
                <div>
                  <p className="text-sm font-semibold">Order summary</p>
                  <p className="text-sm text-slate-500">Check line items and total value.</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-3 text-slate-800">
                <CreditCard className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-sm font-semibold">Payment verified</p>
                  <p className="text-sm text-slate-500">Works with cash or card methods.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className=" rounded-3xl border border-[#ead9c5] bg-gradient-to-br from-[#fff7ef] to-[#f8ead7] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8a735b]">
            Quick Contact
          </p>
          <p className="mt-3 text-2xl font-bold text-[#1f1a15]">
            Email: glowbyyana.skincare@gmail.com
          </p>
          <p className="mt-2 text-xl font-semibold text-[#1f1a15]">
            Phone: 01723-603322
          </p>
          <p className="mt-3 text-sm leading-6 text-[#6b5846]">
            For faster support, include your order number and the product name when you contact us.
          </p>
        </div>
      </div>

      {order ? (
        <div className="mt-10 space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Order status</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">
                  #{order.number || order.id} is {orderStatusLabel}
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                <CheckCircle className="h-5 w-5" />
                Order verified
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Placed on <span className="font-semibold text-slate-900">{formatDate(order.date_created)}</span>. We display your latest order details below.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Order details</h3>
              <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
                <table className="w-full border-collapse text-sm text-slate-700">
                  <thead className="bg-white text-slate-500">
                    <tr>
                      <th className="px-6 py-4 text-left">Product</th>
                      <th className="px-6 py-4 text-left">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.line_items?.map((item) => (
                      <tr key={item.id} className="border-t border-slate-200 bg-white">
                        <td className="px-6 py-4">{item.name} × {item.quantity}</td>
                        <td className="px-6 py-4 font-semibold">৳{formatMoney(item.total)}</td>
                      </tr>
                    ))}
                    <tr className="border-t border-slate-200 bg-slate-50">
                      <td className="px-6 py-4 font-medium">Subtotal</td>
                      <td className="px-6 py-4 font-semibold">৳{formatMoney(orderSubtotal)}</td>
                    </tr>
                    <tr className="border-t border-slate-200 bg-white">
                      <td className="px-6 py-4 font-medium">Shipping</td>
                      <td className="px-6 py-4 font-semibold">৳{formatMoney(shippingTotal)}</td>
                    </tr>
                    <tr className="border-t border-slate-200 bg-slate-50">
                      <td className="px-6 py-4 font-medium">Total</td>
                      <td className="px-6 py-4 text-lg font-bold">৳{formatMoney(orderTotal)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Order summary</h3>
              <div className="mt-6 space-y-4">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Payment method</p>
                  <p className="mt-2 text-base font-semibold text-slate-900">{order.payment_method_title || order.payment_method || 'N/A'}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Shipping method</p>
                  <p className="mt-2 text-base font-semibold text-slate-900">{shippingMethod}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Billing email</p>
                  <p className="mt-2 text-base font-semibold text-slate-900">{order.billing?.email || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
