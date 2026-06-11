'use client';

import ProductsGrid from '@/app/components/products/ProductsGrid';
import { useWishlist } from '@/app/lib/context/WishlistContext';

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-black">My Wishlist</h1>
        <p className="mt-2 text-gray-600">
          {wishlist.length === 0
            ? 'No items in your wishlist yet.'
            : `You have ${wishlist.length} saved item${wishlist.length === 1 ? '' : 's'}.`}
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gray-300 p-14 text-center text-gray-500">
          Your wishlist is empty. Add products to your wishlist to see them here.
        </div>
      ) : (
        <ProductsGrid products={wishlist} showRemoveFromWishlist />
      )}
    </div>
  );
}