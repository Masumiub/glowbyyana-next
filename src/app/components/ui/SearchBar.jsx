

// components/ui/SearchBar.jsx
'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const abortRef = useRef(null);
  const requestIdRef = useRef(0);
  const router = useRouter();

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced search
  useEffect(() => {
    if (query.length < 2) {
      abortRef.current?.abort();
      setResults(null);
      setLoading(false);
      setShowSuggestions(false);
      return;
    }

    let active = true;
    const timer = setTimeout(async () => {
      const requestId = ++requestIdRef.current;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setShowSuggestions(true);
      setLoading(true);
      try {
        const response = await fetch(
          `/lib/api/search?q=${encodeURIComponent(query)}&limit=8`,
          { signal: controller.signal }
        );

        const data = await response.json();
        if (!active || requestId !== requestIdRef.current) return;

        if (response.ok) {
          setResults(data);
          setShowSuggestions(true);
        } else {
          setResults(null);
          setShowSuggestions(true);
        }
      } catch (error) {
        if (error.name === 'AbortError') return;
        if (!active || requestId !== requestIdRef.current) return;
        console.error('Search fetch error:', error);
        setResults(null);
        setShowSuggestions(true);
      } finally {
        if (active && requestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    }, 600);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      setShowSuggestions(false);
      setQuery('');
    }
  };

  const handleSuggestionClick = () => {
    setShowSuggestions(false);
    setQuery('');
  };

  const totalResults = (results?.products?.length || 0) + 
                      (results?.categories?.length || 0);

  return (
    <div className="relative w-full" ref={searchRef}>
      <form onSubmit={handleSearch} className="join w-full">
        <input
          type="text"
          placeholder="Search products, categories..."
          className="input input-bordered join-item flex-1 w-full min-w-0 text-black bg-white"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length >= 2 && setShowSuggestions(true)}
        />
        <button 
          type="submit" 
          className="btn bg-[#F6DFC4] join-item border-0 shadow-none text-black hover:bg-[#e8d0b0] shrink-0"
        >
          {loading ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : (
            'Search'
          )}
        </button>
      </form>

      {/* Search Suggestions */}
      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg shadow-xl mt-1 z-50 max-h-96 overflow-y-auto">
          


          {/* Loading State */}
          {loading && (
            <div className="p-4 text-center">
              <span className="loading loading-spinner loading-sm"></span>
              <span className="ml-2 text-sm">Searching...</span>
            </div>
          )}

          {/* Results */}
          {!loading && results && (
            <>
              {/* Products */}
              {results.products && results.products.length > 0 && (
                <div className="p-2">
                  <h3 className="font-semibold text-sm text-gray-500 mb-2">Products</h3>
                  {results.products.map(product => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={handleSuggestionClick}
                      className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-lg transition-colors group"
                    >
                      <div className="w-10 h-10 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                        <Image width={30} height={30}
                          src={product.images?.[0]?.src || '/placeholder-image.jpg'}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-gray-900 truncate">{product.name}</p>
                        <p className="text-xs text-gray-500"> ৳{product.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Categories */}
              {results.categories && results.categories.length > 0 && (
                <div className="p-2 border-t border-gray-200">
                  <h3 className="font-semibold text-sm text-gray-500 mb-2">Categories</h3>
                  {results.categories.map(category => (
                    <Link
                      key={category.id}
                      href={`/categories/${category.slug}`}
                      onClick={handleSuggestionClick}
                      className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-lg transition-colors group"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                        <span className="text-lg">📁</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-gray-900">{category.name}</p>
                        <p className="text-xs text-gray-500">Category</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* No Results */}
              {totalResults === 0 && (
                <div className="p-4 text-center text-gray-500">
                  <div className="text-lg mb-1">🔍</div>
                  <p>No results found for "{query}"</p>
                  <p className="text-xs mt-1">Try different keywords</p>
                </div>
              )}

              {/* View All Results */}
              {totalResults > 0 && (
                <div className="p-2 border-t border-gray-200">
                  <button
                    onClick={handleSearch}
                    className="w-full text-center text-blue-600 hover:bg-blue-50 py-2 rounded-lg font-medium text-sm transition-colors"
                  >
                    View all results ({totalResults})
                  </button>
                </div>
              )}
            </>
          )}

          {/* Error State */}
          {!loading && !results && query.length >= 2 && (
            <div className="p-4 text-center text-red-500">
              <p>Search unavailable</p>
              <p className="text-xs">Please try again later</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
