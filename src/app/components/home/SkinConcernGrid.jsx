import Link from 'next/link';
import { skinConcerns } from '@/app/lib/utils/skinConcerns';

export default function SkinConcernGrid() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Shop by Skin Concern
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Pick your concern and discover products curated to target it effectively.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {skinConcerns.map((concern) => {
            const IconComponent = concern.component;

            return (
              <Link
                key={concern.id}
                href={`/skin-concern/${concern.slug}`}
                className="group block"
              >
                <div className="relative bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-[#F6DFC4] transition-all duration-500 group-hover:shadow-2xl group-hover:scale-105 h-full flex flex-col items-center text-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative mb-4 p-4 bg-gradient-to-br from-[#F6DFC4] to-[#f0d2b0] rounded-2xl group-hover:from-black group-hover:to-gray-800 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    {IconComponent ? (
                      <IconComponent
                        size={30}
                        className="text-black group-hover:text-[#F6DFC4] transition-colors duration-500"
                      />
                    ) : (
                      <span className="text-2xl">{concern.icon}</span>
                    )}
                  </div>

                  <div className="relative flex-1 flex flex-col justify-center">
                    <h3 className="font-bold text-black text-sm mb-2 transition-colors duration-300 leading-tight">
                      {concern.name}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {concern.description}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
