import ProductRecommendation from '@/app/components/home/ProductRecommendation';

export const metadata = {
  title: 'Product Recommendation - Glow by Yana',
  description: 'Get recommended skincare categories based on your skin type and concern.',
};

export default function ProductRecommendationPage() {
  return (
    <main className="min-h-screen bg-[#fffaf3] text-[#2b241b]">
      <ProductRecommendation />
    </main>
  );
}
