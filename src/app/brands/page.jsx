import { getAllBrands } from '@/app/lib/api/brands';
import BrandGrid from '@/app/components/home/BrandGrid';

export const revalidate = 300;

export const metadata = {
  title: 'Brands - Glow by Yana',
  description: 'Browse premium skincare and beauty brands at Glow by Yana.',
};

export default async function BrandsPage() {
  const brands = await getAllBrands();

  return (
    <div className="w-full md:max-w-7xl mx-auto px-4 py-12">
      <BrandGrid brands={brands} />
    </div>
  );
}
