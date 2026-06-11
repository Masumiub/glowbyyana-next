'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem('wishlist');
    if (!stored) return;

    try {
      setWishlist(JSON.parse(stored) || []);
    } catch (error) {
      console.error('Failed to parse wishlist from localStorage', error);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const isProductWishlisted = (productId) =>
    wishlist.some((item) => item?.id === productId);

  const toggleWishlist = (product) => {
    if (!product?.id) return;

    setWishlist((current) => {
      const alreadyWishlisted = current.some((item) => item?.id === product.id);
      if (alreadyWishlisted) {
        return current.filter((item) => item?.id !== product.id);
      }
      return [...current, product];
    });
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isProductWishlisted,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used inside WishlistProvider');
  }
  return context;
}