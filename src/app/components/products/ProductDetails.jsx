// components/products/ProductDetails.jsx
'use client';
import React, { useState } from 'react';
import { toast, Bounce } from 'react-toastify';
import { useCart } from '../../lib/context/CartContext';
import { useWishlist } from '../../lib/context/WishlistContext';
import { ShoppingCart, Heart, Truck, RotateCcw, Shield, Plus, Minus } from 'lucide-react';
import Image from 'next/image';
import ProductCard from '@/app/components/ui/ProductCard';

export default function ProductDetails({ product, relatedProducts = [], boughtTogetherProducts = [] }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  
  const { addToCart } = useCart();
  const { toggleWishlist, isProductWishlisted } = useWishlist();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${quantity} ${product.name} added to cart!`, {
      position: 'top-right',
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: 'colored',
      transition: Bounce,
    });
  };

  const handleAddBoughtTogetherItem = (item) => {
    addToCart(item, 1);
    toast.success(`1 ${item.name} added to cart!`, {
      position: 'top-right',
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: 'colored',
      transition: Bounce,
    });
  };

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

 
  const isWishlisted = isProductWishlisted(product.id);

  const mainImage = product.images?.[selectedImage]?.src || '/placeholder-image.jpg';
  const galleryImages = product.images || [];

  const isOnSale = product.on_sale && product.regular_price && product.regular_price !== product.price;
  const salePercentage = isOnSale
    ? Math.round((1 - product.price / product.regular_price) * 100)
    : 0;

  const uniqueById = (items = []) => {
    const seen = new Set();
    return items.filter((item) => {
      const id = Number(item?.id);
      if (!Number.isFinite(id) || seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  };

  const peopleBoughtTogetherProducts = uniqueById(boughtTogetherProducts || []);

  const peopleBoughtTogetherIds = new Set(
    peopleBoughtTogetherProducts.map((item) => Number(item.id)).filter((id) => Number.isFinite(id))
  );

  const extraRelatedProducts = uniqueById((relatedProducts || []).filter(
    (item) => !peopleBoughtTogetherIds.has(Number(item.id))
  ));

  // Format description with better styling
  const formatDescription = (html) => {
    if (!html) return '';

    // Add styling to lists and headings
    return html
      .replace(/<ul>/g, '<ul class="space-y-2 my-6">')
      .replace(/<ol>/g, '<ol class="space-y-2 my-6 list-decimal list-inside">')
      .replace(/<li>/g, '<li class="flex items-start"><span class="text-[#F6DFC4] mr-3 mt-1">•</span>')
      .replace(/<h[1-6]>/g, '<h2 class="text-xl font-bold my-6 text-black">')
      .replace(/<\/h[1-6]>/g, '</h2>')
      .replace(/<p>/g, '<p class="mb-6 leading-relaxed">');
  };

  const formatPrice = (value) => {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return `৳${value || 0}`;
    return `৳${parsed.toFixed(2)}`;
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Product Images */}
        <div className="space-y-6">
          {/* Main Image */}
          <div className="aspect-square overflow-hidden rounded-3xl bg-gray-50 shadow-lg relative group">
            <Image height={600} width={600}
              src={mainImage}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Sale Badge */}
            {isOnSale && (
              <div className="absolute top-4 left-4">
                <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  -{salePercentage}% OFF
                </span>
              </div>
            )}
          </div>

          {/* Image Gallery */}
          {galleryImages.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {galleryImages.map((image, index) => (
                <button
                  key={index}
                  className={`aspect-square overflow-hidden rounded-2xl transition-all duration-300 ${selectedImage === index
                    ? 'ring-2 ring-[#F6DFC4] ring-offset-2'
                    : 'opacity-70 hover:opacity-100'
                    }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img
                    src={image.src}
                    alt={`${product.name} - View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          {/* Title and Categories */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-black leading-tight">
              {product.name}
            </h1>
            {/* <div className="flex flex-wrap gap-2">
              {product.categories?.map(category => (
                <span
                  key={category.id}
                  className="bg-[#F6DFC4] text-black px-4 py-2 rounded-full text-sm font-medium"
                >
                  {category.name}
                </span>
              ))}
            </div> */}
          </div>

          {/* Price Section */}
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-black">
                ৳{product.price}
              </span>
              {product.regular_price && product.regular_price !== product.price && (
                <span className="text-xl text-gray-500 line-through">
                  ৳{product.regular_price}
                </span>
              )}
            </div>
            {isOnSale && (
              <span className="text-green-600 font-semibold">
                You save ৳{(product.regular_price - product.price).toFixed(2)}!
              </span>
            )}
          </div>

          {/* Stock Status */}
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
            <div className={`w-3 h-3 rounded-full ${product.stock_status === 'instock' ? 'bg-green-500' : 'bg-red-500'
              }`}></div>
            <span className={`font-semibold ${product.stock_status === 'instock' ? 'text-green-700' : 'text-red-700'
              }`}>
              {product.stock_status === 'instock' ? 'In Stock' : 'Out of Stock'}
            </span>
            {product.stock_quantity && (
              <span className="text-gray-600 text-sm">
                • {product.stock_quantity} units available
              </span>
            )}
          </div>

          {/* Short Description */}
          {product.short_description && (
            <div className="prose prose-lg max-w-none">
              <div
                dangerouslySetInnerHTML={{ __html: formatDescription(product.short_description) }}
                className="text-gray-700 leading-8"
              />
            </div>
          )}

          {/* Quantity and Actions */}
          <div className="space-y-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
            {/* Quantity Selector */}
            <div className="flex items-center justify-between">
              <span className="font-semibold text-lg text-black">Quantity:</span>
              <div className="flex items-center gap-4">
                <button
                  className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-[#F6DFC4] transition-colors duration-300 disabled:opacity-30"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                >
                  <Minus size={20} />
                </button>
                <span className="text-xl font-bold w-12 text-center bg-gray-50 py-2 rounded-lg">
                  {quantity}
                </span>
                <button
                  className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-[#F6DFC4] transition-colors duration-300"
                  onClick={increaseQuantity}
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={handleAddToCart}
                disabled={product.stock_status !== 'instock'}
                className="col-span-2 bg-black text-white hover:bg-red-800 hover:cursor-pointer py-4 px-8 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={24} />
                {product.stock_status === 'instock' ? 'Add to Cart' : 'Out of Stock'}
              </button>

              <button
                onClick={()=>toggleWishlist(product)}
                className={`p-4 rounded-xl border-2 transition-all duration-300 flex items-center justify-center ${isWishlisted
                  ? 'bg-red-50 border-red-200 text-red-500'
                  : 'border-gray-200 hover:border-[#F6DFC4] text-gray-600'
                  }`}
              >
                <Heart size={24} className={isWishlisted ? 'fill-current' : ''} />
              </button>
            </div>
          </div>



          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
            <div className="group bg-gradient-to-br from-[#fffaf4] to-white border border-[#f2e5d4] rounded-2xl p-4 flex items-center gap-3 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
              <div className="w-10 h-10 rounded-xl bg-[#F6DFC4]/35 flex items-center justify-center shrink-0">
                <Truck size={18} className="text-[#C79A66]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-black">Fast Delivery</p>
                <p className="text-xs text-gray-500">Quick shipping across Bangladesh</p>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-[#fffaf4] to-white border border-[#f2e5d4] rounded-2xl p-4 flex items-center gap-3 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
              <div className="w-10 h-10 rounded-xl bg-[#F6DFC4]/35 flex items-center justify-center shrink-0">
                <RotateCcw size={18} className="text-[#C79A66]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-black">Authentic Product</p>
                <p className="text-xs text-gray-500">100% original and quality checked</p>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-[#fffaf4] to-white border border-[#f2e5d4] rounded-2xl p-4 flex items-center gap-3 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
              <div className="w-10 h-10 rounded-xl bg-[#F6DFC4]/35 flex items-center justify-center shrink-0">
                <Shield size={18} className="text-[#C79A66]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-black">Cash on Delivery</p>
                <p className="text-xs text-gray-500">Pay safely when your order arrives</p>
              </div>
            </div>
          </div>


        </div>
      </div>

      {/* Full Description */}
      {product.description && (
        <div className="mt-16 border-t border-gray-100 pt-12">
          <h2 className="text-3xl font-bold text-black mb-8 ">Product Description</h2>
          <div
            className="prose prose-lg max-w-none mx-auto"
            dangerouslySetInnerHTML={{ __html: formatDescription(product.description) }}
          />
        </div>
      )}

      {/* Additional Information */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Attributes */}
        {product.attributes && product.attributes.length > 0 && (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-black mb-6">Product Details</h3>
            <div className="space-y-4">
              {product.attributes.map((attr, index) => (
                <div key={index} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0">
                  <span className="font-semibold text-black">{attr.name}:</span>
                  <span className="text-gray-700 text-right">{attr.options.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        )}




        {/* Shipping Info */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-2xl font-bold text-black mb-6">Shipping & Returns</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#F6DFC4] rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                <Truck size={12} className="text-black" />
              </div>
              <span className="text-gray-700 leading-relaxed">Fast Delivery</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#F6DFC4] rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                <RotateCcw size={12} className="text-black" />
              </div>
              <span className="text-gray-700 leading-relaxed">30-day hassle-free return policy</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#F6DFC4] rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                <ShoppingCart size={12} className="text-black" />
              </div>
              <span className="text-gray-700 leading-relaxed">Cash on delivery available</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#F6DFC4] rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                <Shield size={12} className="text-black" />
              </div>
              <span className="text-gray-700 leading-relaxed">Track Delivery</span>
            </li>
          </ul>
        </div>
      </div>

      {/* People Bought Together */}
      {peopleBoughtTogetherProducts.length > 0 && (
        <div className="mt-16 border-t border-gray-100 pt-12">
          <div className="mb-6">
            <div>
              <h2 className="text-3xl font-bold text-black">People Bought Together</h2>
              <p className="text-gray-600 mt-1">Customers who bought this item also selected these products.</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            {peopleBoughtTogetherProducts.map((item, index) => {
              const thumb = item.images?.[0]?.src || '/placeholder-image.jpg';
              const hasDiscount = item.regular_price && Number(item.regular_price) > Number(item.price);

              return (
                <div
                  key={`${item.id}-${index}`}
                  className="flex items-center gap-3 sm:gap-4 px-3 sm:px-5 py-4 border-b border-gray-100 last:border-b-0"
                >
                  <input type="checkbox" className="checkbox checkbox-sm rounded-md" defaultChecked />

                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden bg-gray-50 shrink-0">
                    <Image
                      src={thumb}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-base sm:text-xl text-black leading-snug line-clamp-2">
                      1 x {item.name}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    {hasDiscount ? (
                      <p className="text-xl text-gray-400 line-through">{formatPrice(item.regular_price)}</p>
                    ) : null}
                    <p className="text-2xl font-semibold text-gray-800">{formatPrice(item.price)}</p>
                    <button
                      type="button"
                      onClick={() => handleAddBoughtTogetherItem(item)}
                      disabled={item.stock_status !== 'instock'}
                      className="mt-2 inline-flex items-center justify-center rounded-lg bg-black px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-300 hover:bg-red-800 hover:cursor-pointer disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
                    >
                      {item.stock_status === 'instock' ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Related Products */}
      {extraRelatedProducts.length > 0 && (
        <div className="mt-16 border-t border-gray-100 pt-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-black">Related Products</h2>
              <p className="text-gray-600 mt-1">Explore more products that go well with this item.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {extraRelatedProducts.map((item, index) => (
              <ProductCard key={`${item.id}-${index}`} product={item} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-16 ">
      {/* Tags */}
      {product.tags && product.tags.length > 0 && (
        <div className="border-t border-gray-100 pt-6">
          <h3 className="font-semibold text-lg text-black mb-4">Product Tags:</h3>
          <div className="flex flex-wrap gap-2">
            {product.tags.map(tag => (
              <span
                key={tag.id}
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm hover:bg-[#F6DFC4] transition-colors duration-300"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>
      )}
</div>
    </div>
  );
}
