import Link from 'next/link';
import { Tags } from 'lucide-react';
import { brands as fallbackBrands } from '@/app/lib/utils/brands';

export default function BrandGrid({ brands = [] }) {
  const visibleBrands = brands.length ? brands : fallbackBrands;

  return (
    <section className="py-16 bg-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">Shop by Brand</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Explore trusted skincare and beauty brands available at Glow by Yana.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mx-auto">
          {visibleBrands.map((brand) => (
            <Link
              key={brand.id || brand.slug}
              href={`/brands/${brand.slug}`}
              className="group block"
            >
              <div className="relative bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-[#F6DFC4] transition-all duration-500 group-hover:shadow-2xl group-hover:scale-105 h-full flex flex-col items-center text-center">
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative mb-4 p-4 bg-[#F6DFC4] rounded-2xl group-hover:bg-black group-hover:scale-110 transition-all duration-500">
                  <Tags
                    size={30}
                    className="text-black group-hover:text-[#F6DFC4] transition-colors duration-500"
                  />
                </div>

                <div className="relative flex-1 flex flex-col justify-center">
                  <h3 className="font-bold text-black text-sm mb-2 transition-colors duration-300 leading-tight">
                    {brand.name}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">Browse {brand.name} products</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
