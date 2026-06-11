// app/checkout/page.js
'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useCart } from '../lib/context/CartContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const districtsOfBangladesh = [
  "Bagerhat",
  "Bandarban",
  "Barguna",
  "Barishal",
  "Bhola",
  "Bogura",
  "Brahmanbaria",
  "Chandpur",
  "Chapainawabganj",
  "Chattogram",
  "Chuadanga",
  "Cox's Bazar",
  "Cumilla",
  "Dhaka",
  "Dinajpur",
  "Faridpur",
  "Feni",
  "Gaibandha",
  "Gazipur",
  "Gopalganj",
  "Habiganj",
  "Jamalpur",
  "Jashore",
  "Jhalokati",
  "Jhenaidah",
  "Joypurhat",
  "Khagrachhari",
  "Khulna",
  "Kishoreganj",
  "Kurigram",
  "Kushtia",
  "Lakshmipur",
  "Lalmonirhat",
  "Madaripur",
  "Magura",
  "Manikganj",
  "Meherpur",
  "Moulvibazar",
  "Munshiganj",
  "Mymensingh",
  "Naogaon",
  "Narail",
  "Narayanganj",
  "Narsingdi",
  "Natore",
  "Netrokona",
  "Nilphamari",
  "Noakhali",
  "Pabna",
  "Panchagarh",
  "Patuakhali",
  "Pirojpur",
  "Rajbari",
  "Rajshahi",
  "Rangamati",
  "Rangpur",
  "Satkhira",
  "Shariatpur",
  "Sherpur",
  "Sirajganj",
  "Sunamganj",
  "Sylhet",
  "Tangail",
  "Thakurgaon"
];

const bangladeshPhonePrefixes = ['017', '013', '018', '016', '019', '014', '015'];

function validateName(value) {
  if (!value.trim()) return 'This field is required.';
  if (/\d/.test(value)) return 'Names cannot contain numbers.';
  return '';
}

function validatePhone(value) {
  const digits = value.replace(/\D/g, '');
  if (!digits) return 'Phone number is required.';
  if (digits.length !== 11) return 'Phone number must be 11 digits.';
  if (!bangladeshPhonePrefixes.some((prefix) => digits.startsWith(prefix))) {
    return 'Phone number must start with 017, 013, 018, 016, 019, 014, or 015.';
  }
  return '';
}

function validateZip(value) {
  if (!value) return '';
  if (/[^0-9]/.test(value)) return 'ZIP code can contain numbers only.';
  return '';
}

function validateEmail(value) {
  if (!value.trim()) return '';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(value.trim())) return 'Please enter a valid email address.';
  return '';
}

export default function CheckoutPage() {
  const { items, getCartTotal, clearCart, getCartItemsCount } = useCart();
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [pdfDownloaded, setPdfDownloaded] = useState(false);
  const [cityQuery, setCityQuery] = useState('');
  const [showCitySuggestions, setShowCitySuggestions] = useState(false);
  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    zipCode: '',
  });
  const router = useRouter();
  const cityPickerRef = useRef(null);

  const [customerInfo, setCustomerInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: 'Bangladesh', // Default country
    zipCode: ''
  });

  useEffect(() => {
    function handleClickOutside(event) {
      if (cityPickerRef.current && !cityPickerRef.current.contains(event.target)) {
        setShowCitySuggestions(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const createOrderPdfBlob = (order) => {
    const escapeText = (value) =>
      String(value)
        .replace(/\\/g, '\\\\')
        .replace(/\(/g, '\\(')
        .replace(/\)/g, '\\)');

    const lines = [
      'Glow by Yana Order Receipt',
      `Order ID: #${order.id}`,
      `Total: ${order.total} TK`,
      `Payment Method: ${order.payment_method_title || order.payment_method || 'Cash on Delivery'}`,
      '',
      'Thank you for shopping with Glow by Yana!',
    ];

    let yPosition = 750;
    const contentLines = lines.map((line, index) => {
      const size = index === 0 ? 18 : 12;
      const text = escapeText(line);
      const lineCommand = `BT /F1 ${size} Tf 50 ${yPosition} Td (${text}) Tj ET`;
      yPosition -= index === 0 ? 30 : 22;
      return lineCommand;
    });

    const content = contentLines.join('\n');
    const encoder = new TextEncoder();
    const contentLength = encoder.encode(content).length;

    const objects = [
      '%PDF-1.1\n',
      `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`,
      `2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n`,
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n`,
      `4 0 obj\n<< /Length ${contentLength} >>\nstream\n${content}\nendstream\nendobj\n`,
      `5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`,
    ];

    let currentOffset = 0;
    const offsets = objects.map((section) => {
      const offset = currentOffset;
      currentOffset += encoder.encode(section).length;
      return offset;
    });

    const xref = [
      'xref\n0 6\n',
      '0000000000 65535 f \n',
      offsets.slice(1).map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join(''),
    ].join('');

    const trailer = `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${currentOffset}\n%%EOF`;
    const pdfContent = objects.join('') + xref + trailer;
    return new Blob([pdfContent], { type: 'application/pdf' });
  };

  const downloadOrderPdf = (order) => {
    const blob = createOrderPdfBlob(order);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `GlowByYana-order-${order.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setPdfDownloaded(true);
  };

  useEffect(() => {
    if (orderPlaced && orderDetails && !pdfDownloaded) {
      downloadOrderPdf(orderDetails);
    }
  }, [orderPlaced, orderDetails, pdfDownloaded]);

  const filteredDistricts = cityQuery.trim()
    ? districtsOfBangladesh.filter((district) =>
        district.toLowerCase().includes(cityQuery.toLowerCase().trim())
      )
    : districtsOfBangladesh;

  const selectedCity = customerInfo.city.trim();
  const shippingCost = selectedCity.toLowerCase() === 'dhaka' ? 70 : 150;
  const totalPayable = getCartTotal() + shippingCost;

  const updateField = (field, value, transform = (nextValue) => nextValue, validator = () => '') => {
    const nextValue = transform(value);
    const nextError = validator(nextValue);

    setCustomerInfo((prev) => ({ ...prev, [field]: nextValue }));
    setErrors((prev) => ({ ...prev, [field]: nextError }));
  };

  // Method 1: Redirect to WordPress Checkout
  // In your checkout page, update the redirectToWordPressCheckout function:
  const redirectToWordPressCheckout = async () => {
    setLoading(true);
    try {
      // Validate cart has items
      if (items.length === 0) {
        alert('Your cart is empty');
        setLoading(false);
        return;
      }

      const buildAddress = (info) => {
        const address = {};
        const fieldMap = {
          first_name: 'firstName',
          last_name: 'lastName',
          email: 'email',
          phone: 'phone',
          address_1: 'address',
          city: 'city',
          country: 'country',
          postcode: 'zipCode',
          state: 'state'
        };

        Object.entries(fieldMap).forEach(([key, valueKey]) => {
          const value = info[valueKey];
          if (value !== undefined && value !== null && value !== '') {
            address[key] = value;
          }
        });

        return address;
      };

      const billing = buildAddress(customerInfo);
      const shipping = buildAddress(customerInfo);

      const orderData = {
        payment_method: "cod",
        payment_method_title: "Cash on Delivery",
        set_paid: false,
        status: "pending",
        billing,
        shipping,
        line_items: items.map(item => ({
          product_id: item.id,
          quantity: item.quantity
          // Don't include price - WooCommerce will get it from the product
        })),
        shipping_lines: [
          {
            method_id: "flat_rate",
            method_title: selectedCity.toLowerCase() === 'dhaka' ? "Inside Dhaka Shipping" : "Outside Dhaka Shipping",
            total: String(shippingCost.toFixed(2))
          }
        ]
      };

      console.log('🔄 Sending order to API...');

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });

      const result = await response.json();

      if (response.ok) {
        // Success!
        setOrderDetails(result);
        setOrderPlaced(true);
        clearCart();
        console.log('🎉 Order placed successfully!', result);
      } else {
        // API returned error
        console.error('❌ API Error Response:', result);
        alert(`Order failed: ${result.error}\n${result.details || ''}`);
      }

    } catch (error) {
      // Network error (fetch failed)
      console.error('❌ Network Error:', error);
      alert('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const firstNameError = validateName(customerInfo.firstName);
    const lastNameError = validateName(customerInfo.lastName);
    const emailError = validateEmail(customerInfo.email);
    const phoneError = validatePhone(customerInfo.phone);
    const zipError = validateZip(customerInfo.zipCode);

    setErrors({
      firstName: firstNameError,
      lastName: lastNameError,
      email: emailError,
      phone: phoneError,
      zipCode: zipError,
    });

    if (
      firstNameError ||
      lastNameError ||
      emailError ||
      phoneError ||
      zipError ||
      !customerInfo.phone ||
      !customerInfo.address ||
      !customerInfo.city
    ) {
      alert('Please fill in all required fields.');
      return;
    }

    await redirectToWordPressCheckout();
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Add some products to checkout</p>
        <Link href="/" className="btn btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (orderPlaced) {
    const paymentMethod = orderDetails?.payment_method_title || orderDetails?.payment_method || 'Cash on Delivery';

    return (
      <div className="w-full md:max-w-7xl mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-[#f4e7db] bg-white shadow-[0_40px_80px_rgba(0,0,0,0.06)]">
          <div className="bg-gradient-to-r from-[#fce8d5] via-[#fff4ea] to-[#fdf8f2] px-10 py-12 text-center">
            <div className="mx-auto mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full bg-[#fde1ba] text-5xl shadow-inner shadow-[#efd4bc]/80">
              🎉
            </div>
            <h1 className="text-4xl font-bold text-[#2b2119]">Order Placed Successfully!</h1>
            <p className="mt-4 text-base leading-7 text-[#6d5b4f]">
              Thank you for your purchase. Your order has been received and is now being processed.
            </p>
          </div>

          <div className="space-y-6 px-8 py-10 sm:px-12">
            {orderDetails && (
              <div className="rounded-[1.5rem] border border-[#f4e7db] bg-[#fff8f1] p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-[#3f342a] mb-4">Order summary</h2>
                <div className="grid gap-3 text-sm text-[#5f5041] sm:grid-cols-2">
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#a18f82]">Order ID</p>
                    <p className="mt-2 text-lg font-semibold text-[#2b2119]">#{orderDetails.id}</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#a18f82]">Total Paid</p>
                    <p className="mt-2 text-lg font-semibold text-[#2b2119]">৳{orderDetails.total}</p>
                  </div>
                  <div className="sm:col-span-2 rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#a18f82]">Payment Method</p>
                    <p className="mt-2 text-lg font-semibold text-[#2b2119]">{paymentMethod}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-[1.5rem] border border-[#f4e7db] bg-white p-6">
              <h3 className="text-lg font-semibold text-[#3f342a]">Confirmation</h3>
              <p className="mt-3 text-base leading-7 text-[#5f5041]">
                We will call you on your provided phone number to confirm the order. Your receipt has been downloaded automatically for your convenience.
              </p>
              {pdfDownloaded ? (
                <p className="mt-4 rounded-2xl bg-[#eef7ff] px-4 py-3 text-sm text-[#1c4b8b]">
                  PDF receipt downloaded to your device.
                </p>
              ) : (
                <p className="mt-4 rounded-2xl bg-[#fff4e6] px-4 py-3 text-sm text-[#7a5a36]">
                  Preparing your receipt... please wait.
                </p>
              )}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/" className="btn btn-primary px-8 py-3">
                Continue Shopping
              </Link>
              <Link href="/track-order" className="btn btn-outline px-8 py-3">
                Track Your Order
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full md:max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Checkout Form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="card bg-base-100 shadow-sm border border-base-200">
              <div className="card-body">
                <h2 className="card-title text-xl mb-4">Customer Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">
                      <span className="label-text">First Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      className="input input-bordered w-full"
                      value={customerInfo.firstName}
                      onChange={(e) =>
                        updateField(
                          'firstName',
                          e.target.value,
                          (value) => value.replace(/\d/g, ''),
                          validateName
                        )
                      }
                    />
                    {errors.firstName && <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="label">
                      <span className="label-text">Last Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      className="input input-bordered w-full"
                      value={customerInfo.lastName}
                      onChange={(e) =>
                        updateField(
                          'lastName',
                          e.target.value,
                          (value) => value.replace(/\d/g, ''),
                          validateName
                        )
                      }
                    />
                    {errors.lastName && <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>}
                  </div>
                </div>

                <div>
                  <label className="label">
                    <span className="label-text">Email Address <span className='text-xs text-gray-400'>(To track order, provide valid email)</span></span>
                  </label>
                  <input
                    type="email"
                    className="input input-bordered w-full"
                    value={customerInfo.email}
                    onChange={(e) =>
                      updateField('email', e.target.value, (value) => value, validateEmail)
                    }
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                </div>

                <div>
                  <label className="label">
                    <span className="label-text">Phone Number *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    className="input input-bordered w-full"
                    value={customerInfo.phone}
                    onChange={(e) =>
                      updateField(
                        'phone',
                        e.target.value,
                        (value) => value.replace(/\D/g, '').slice(0, 11),
                        validatePhone
                      )
                    }
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-sm border border-base-200">
              <div className="card-body">
                <h2 className="card-title text-xl mb-4">Shipping Address</h2>

                <div>
                  <label className="label">
                    <span className="label-text">Address *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Street address"
                    className="input input-bordered w-full"
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative" ref={cityPickerRef}>
                    <label className="label">
                      <span className="label-text">City / District *</span>
                    </label>
                    <input
                      type="text"
                      required
                      className="input input-bordered w-full"
                      placeholder="Search district name"
                      value={cityQuery}
                      onChange={(e) => {
                        const value = e.target.value;
                        setCityQuery(value);
                        setCustomerInfo({ ...customerInfo, city: value });
                        setShowCitySuggestions(true);
                      }}
                      onFocus={() => setShowCitySuggestions(true)}
                      autoComplete="off"
                    />

                    {showCitySuggestions && (
                      <div className="absolute z-20 mt-2 w-full max-h-64 overflow-auto rounded-xl border border-gray-200 bg-white shadow-xl">
                        {filteredDistricts.length > 0 ? (
                          filteredDistricts.map((district) => (
                            <button
                              key={district}
                              type="button"
                              className="w-full px-4 py-3 text-left hover:bg-gray-100 transition-colors"
                              onClick={() => {
                                setCityQuery(district);
                                setCustomerInfo({ ...customerInfo, city: district });
                                setShowCitySuggestions(false);
                              }}
                            >
                              {district}
                            </button>
                          ))
                        ) : (
                          <div className="px-4 py-3 text-sm text-gray-500">
                            No district found
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="label">
                      <span className="label-text">ZIP Code</span>
                    </label>
                    <input
                      type="text"
                      className="input input-bordered w-full"
                      value={customerInfo.zipCode}
                      onChange={(e) =>
                        updateField(
                          'zipCode',
                          e.target.value,
                          (value) => value.replace(/\D/g, ''),
                          validateZip
                        )
                      }
                    />
                    {errors.zipCode && <p className="mt-1 text-xs text-red-500">{errors.zipCode}</p>}
                  </div>
                </div>

                <div>
                  <label className="label">
                    <span className="label-text">Country</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full bg-gray-100 text-gray-700 cursor-not-allowed"
                    value="Bangladesh"
                    readOnly
                    disabled
                  />
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-sm border border-base-200">
              <div className="card-body">
                <h2 className="card-title text-xl mb-4">Payment Method</h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      defaultChecked
                      className="radio radio-primary"
                    />
                    <div>
                      <span className="font-medium">Cash on Delivery</span>
                      <div className="text-sm text-gray-500">Pay when you receive your order</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Processing Order...
                </>
              ) : (
                `Place Order - ৳${totalPayable.toFixed(2)}`
              )}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div className="card bg-base-100 shadow-sm border border-base-200 sticky top-4">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-base-200 rounded overflow-hidden">
                        {item.image && (
                          <Image
                            src={item.image} width={100} height={100}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-medium">৳{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-gray-300 pt-4">
                <div className="flex justify-between">
                  <span>Subtotal ({getCartItemsCount()} items)</span>
                  <span>৳{getCartTotal().toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping Charge</span>
                  <span>৳ {shippingCost.toFixed(2)}</span>
                </div>

                <div className="flex justify-between font-bold text-lg border-t border-gray-300 pt-2">
                  <span>Total</span>
                  <span className="text-primary">
                    ৳{totalPayable.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
