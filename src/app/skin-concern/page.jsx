import SkinConcernGrid from '@/app/components/home/SkinConcernGrid';

export const revalidate = 300;

export const metadata = {
  title: 'Skin Concerns - Glow by Yana',
  description: 'Browse skincare products by skin concern at Glow by Yana.',
};

export default function SkinConcernListPage() {
  return (
    <div className="w-full md:max-w-7xl mx-auto px-4 py-12">
      <SkinConcernGrid />
    </div>
  );
}
