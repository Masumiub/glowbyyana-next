
// app/page.js
import { getLatestProducts } from '@/app/lib/api/products';
import { getAllCategories } from '@/app/lib/api/categories';
import LatestProducts from '@/app/components/home/LatestProducts';
import HeroSection from '@/app/components/home/HeroSection';
import CategoryGrid from '@/app/components/home/CategoryGrid';
import SkinTypeGrid from '@/app/components/home/SkinTypeGrid';
import SkinConcernGrid from '@/app/components/home/SkinConcernGrid';
import Testimonials from '@/app/components/home/Testimonials';
import FAQs from '@/app/components/home/FAQs';
import ProductCarousel from './components/home/ProductCarousel';
import BrandGrid from './components/home/BrandGrid';

export const revalidate = 300;

export default async function HomePage() {
  try {
    // Fetch all data in parallel with proper error handling
    const results = await Promise.allSettled([
      getLatestProducts(8),
      getAllCategories()
    ]);

    // Safely extract values with defaults
    const [latestProductsResult, categoriesResult] = results;

    const products = latestProductsResult?.status === 'fulfilled' ? latestProductsResult.value : [];
    const allCategories = categoriesResult?.status === 'fulfilled' ? categoriesResult.value : [];

    console.log('Homepage data loaded:', {
      products: products.length,
      categories: allCategories.length
    });

    return (
      <div>
        <HeroSection />
        <ProductCarousel></ProductCarousel>
        <CategoryGrid categories={allCategories} />

        <SkinTypeGrid />
        <SkinConcernGrid />
        <LatestProducts products={products} />
        <BrandGrid />
        <Testimonials />
        <FAQs />
      </div>
    );
  } catch (error) {
    console.error('Home page error:', error);

    // Fallback UI if everything fails
    return (
      <div>
        <HeroSection />
        <CategoryGrid categories={[]} />
        <SkinTypeGrid />
        <SkinConcernGrid />
        <LatestProducts products={[]} />
        <Testimonials />
        <FAQs />
      </div>
    );
  }
}
