// components/home/HeroSection.jsx
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="hero relative overflow-hidden py-20 bg-gradient-to-b from-[#fffaf3] via-[#fff8ef] to-[#f6eadc]">
      <div className="absolute inset-0 opacity-70 pointer-events-none">
        <div className="absolute -top-28 left-[-6rem] h-72 w-72 rounded-full bg-[#f6dfc4] blur-3xl" />
        <div className="absolute top-24 right-[-5rem] h-80 w-80 rounded-full bg-[#efd4b2] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-[#f2d7bc] blur-3xl" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <div className="flex-1 text-left w-full md:w-1/2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e8d3ba] bg-white/70 px-4 py-2 text-sm font-medium text-[#6b5846] shadow-sm backdrop-blur mb-6">
              <span className="h-2 w-2 rounded-full bg-[#c89259]" />
              Premium skincare curated for you
            </div>

            <h1 className="text-5xl md:text-6xl font-black mb-6 text-[#1f1a15] leading-tight">
              Glow Confidently, Every Day.
            </h1>
            <p className="mb-8 max-w-xl text-[#5f5041] leading-8 text-base md:text-lg">
              Discover premium beauty products that enhance your natural radiance.
              Shop our curated collection of skincare, haircare, and cosmetics.
            </p>

            <div>

              <Link
                href="categories/best-sellers"
                className=" btn bg-[#1f1a15] text-white border-0 hover:bg-black px-8 py-4 text-lg font-semibold transition-all duration-300 rounded-full shadow-lg shadow-[#d8c2a5]/40"
              >
                Explore Best Sellers Products
              </Link>

              <Link
                href="/product-recommendation"
                className="mt-3 btn bg-transparent text-[#1f1a15] border-2 border-[#1f1a15] hover:bg-[#1f1a15] hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300 rounded-full shadow-lg shadow-[#d8c2a5]/40"
              >
                Get Product Recommendations
              </Link>

            </div>

          </div>

          {/* Right Images Grid */}
          <div className="flex-1  w-full md:w-1/2">
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto lg:max-w-none relative">
              {/* Image 1 */}
              <div className="relative h-64 w-full transform rotate-3 hover:rotate-0 transition-transform duration-500">

                <Link href="/products/some-by-mi-retinol-intense-advanced-triple-action-eye-cream-30ml" className="absolute inset-0 z-10">
                  <Image
                    src="/images/productsImages/SomeBy_MI.png"
                    alt="Skincare products"
                    fill
                    sizes="250px"
                    className="object-cover rounded-lg shadow-2xl"
                    priority
                  />
                </Link>


              </div>

              {/* Image 2 */}
              <div className="relative h-64 w-full transform -rotate-2 hover:rotate-0 transition-transform duration-500 mt-8">

                <Link href="/products/anua-heartleaf-pore-control-cleansing-oil-200ml" className="absolute inset-0 z-10">
                  <Image
                    src="/images/productsImages/Anua_heartleaf.jpeg"
                    alt="Skincare products"
                    fill
                    sizes="250px"
                    className="object-cover rounded-lg shadow-2xl"
                    priority
                  />
                </Link>

              </div>

              {/* Image 3 */}
              <div className="relative h-64 w-full transform rotate-6 hover:rotate-0 transition-transform duration-500 -mt-4">

                <Link href="/products/cerave-resurfacing-retinol-serum-30ml" className="absolute inset-0 z-10">
                  <Image
                    src="/images/productsImages/Cerave_resurfacing.jpeg"
                    alt="Skincare products"
                    fill
                    sizes="250px"
                    className="object-cover rounded-lg shadow-2xl"
                    priority
                  />
                </Link>

              </div>

              <div className="relative h-64 w-full transform rotate-6 hover:rotate-0 transition-transform duration-500 -mt-4">
                {/* Image 4 */}
                <Link href="/products/cerave-hydrating-foaming-oil-cleanser" className="absolute inset-0 z-10">
                  <Image
                    src="/images/productsImages/CeraVe_Hydrating.png"
                    alt="Skincare products"
                    fill
                    sizes="250px"
                    className="object-cover rounded-lg shadow-2xl"
                    priority
                  />
                </Link>
              </div>


            </div>

            {/* Decorative Elements */}

          </div>


        </div>
      </div>
    </section>
  );
}
