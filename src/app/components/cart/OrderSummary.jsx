// components/cart/OrderSummary.jsx
'use client';
import React, { useState } from 'react';
import { useCart } from '../../lib/context/CartContext';

export default function OrderSummary() {
  const { items, getCartTotal, getCartItemsCount } = useCart();
  const [shippingZone, setShippingZone] = useState('inside-dhaka');

  // Calculate costs
  const subtotal = getCartTotal();
  const shippingCost = shippingZone === 'inside-dhaka' ? 70 : 150;
  const total = subtotal + shippingCost;

  return (
    <div className="card bg-base-100 shadow-sm border border-base-200">
      <div className="card-body">
        <h2 className="card-title text-2xl mb-4">Order Summary</h2>
        
        {/* Items Count */}
        <div className="flex justify-between text-sm mb-2">
          <span>Items ({getCartItemsCount()})</span>
          <span>৳{subtotal.toFixed(2)}</span>
        </div>

        {/* Shipping Charge */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Shipping Area</label>
          <select
            className="select select-bordered w-full"
            value={shippingZone}
            onChange={(e) => setShippingZone(e.target.value)}
          >
            <option value="inside-dhaka">Inside Dhaka - 70 Taka</option>
            <option value="outside-dhaka">Outside Dhaka - 150 Taka</option>
          </select>
        </div>

        {/* Cost Breakdown */}
        <div className="space-y-2  border-t border-gray-300 pt-4">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>৳{subtotal.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between">
            <span>Shipping Charge</span>
            <span>৳ {shippingCost.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between font-bold text-lg border-t border-gray-300 pt-2">
            <span>Total</span>
            <span className="text-primary">৳ {total.toFixed(2)}</span>
          </div>
        </div>

        {/* Promo Code (Optional) */}
        <div className="mt-4">
          <details className="collapse collapse-arrow border border-base-300">
            <summary className="collapse-title text-sm font-medium">Have a promo code?</summary>
            <div className="collapse-content">
              <div className="join w-full">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  className="input input-bordered join-item flex-1"
                />
                <button className="btn btn-outline join-item">Apply</button>
              </div>
            </div>
          </details>
        </div>

        {/* Security Badge */}
        <div className="mt-4 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span>Cash on Delivery</span>
          </div>
        </div>
      </div>
    </div>
  );
}
