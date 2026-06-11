// components/ui/Header.jsx
'use client';
import Link from 'next/link';
import { useCart } from '@/app/lib/context/CartContext';
import { useWishlist } from '@/app/lib/context/WishlistContext';
import SearchBar from './SearchBar';
import { categories } from '@/app/lib/utils/categories';
import { House, Mail, Menu, ShoppingBag } from 'lucide-react';
import { Heart } from 'lucide-react';
import Image from 'next/image';


export default function Header() {
  const { getCartItemsCount } = useCart();
  const cartCount = getCartItemsCount();
  const { wishlist } = useWishlist();
  const wishlistCount = wishlist.length;

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 border-b border-gray-200">
        <div className="w-full md:max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 md:gap-6 py-3">
            <Link href="/" className="group inline-flex items-center gap-3 min-w-max">
              {/* <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#F6DFC4] to-[#e9bf8a] text-black font-bold text-md grid place-items-center shadow-sm">
                G
              </div>
              <div className="hidden sm:block leading-tight">
               
                <p className="text-lg font-bold text-black group-hover:text-gray-700 transition-colors">
                  GLOW BY YANA
                </p>
              </div> */}
              <Image
                src="/images/logos/GlowByYanaLogo.png"
                alt="Glow By Yana"
                width={120}
                height={40}
                className="object-contain"
              />
            </Link>

            <div className="w-full max-w-3xl justify-self-center">
              <SearchBar />
            </div>

            <div className="flex items-center justify-end gap-2 md:gap-3">
              <Link
                href="/contact"
                aria-label="Contact"
                className="hidden md:inline-flex btn btn-ghost btn-circle text-gray-700 hover:text-black"
              >
                <Mail size={20} />
              </Link>

              <Link
                href="/wishlist"
                className="relative inline-flex items-center justify-center rounded-full bg-white p-2 text-gray-700 transition hover:border-[#F6DFC4] hover:text-black"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-semibold text-white">
                    {wishlistCount}
                  </span>
                )}
                <span className="sr-only">Wishlist</span>
              </Link>

              <Link href="/cart" aria-label="Cart" className="btn btn-ghost btn-circle relative text-gray-700 hover:text-black">
                <ShoppingBag size={21} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-black text-white rounded-full min-w-5 h-5 px-1 text-[10px] flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="border-b border-gray-200 bg-white">
        <div className="navbar bg-white w-full md:max-w-7xl mx-auto min-h-0 px-4 py-2">
          <div className="navbar-start gap-1">
            <div className="dropdown lg:hidden">
              <button tabIndex={0} className="btn btn-ghost btn-circle" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </button>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-white rounded-box z-20 mt-3 w-64 p-2 shadow-xl border border-gray-100"
              >
                <li>
                  <Link href="/" className="font-medium">Home</Link>
                </li>
                <li>
                  <Link href="/categories" className="font-medium">All Categories</Link>
                </li>
                <li>
                  <Link href="/brands" className="font-medium">Brands</Link>
                </li>
                {categories.slice(0, 12).map((category) => (
                  <li key={category.id}>
                    <Link href={`/categories/${category.slug}`}>{category.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="menu menu-horizontal px-1 gap-1">
              <li>
                <Link
                  href="/brands"
                  className="text-[13px] font-medium tracking-wide uppercase rounded-full hover:bg-[#F6DFC4]/70 hover:text-black transition-colors"
                >
                  Brands
                </Link>
              </li>
            </ul>

            
          </div>

          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 gap-1">
              <li>
                <Link
                  href="/categories/makeup"
                  className="text-[13px] font-medium tracking-wide uppercase rounded-full hover:bg-[#F6DFC4]/70 hover:text-black transition-colors"
                >
                  Makeup
                </Link>
              </li>
              {categories.slice(0, 10).map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="text-[13px] font-medium tracking-wide uppercase rounded-full hover:bg-[#F6DFC4]/70 hover:text-black transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="navbar-end">
            <Link href="/categories" className="btn btn-ghost btn-sm hidden md:inline-flex rounded-full">
              Explore All
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
