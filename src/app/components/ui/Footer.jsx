import Image from 'next/image';
import Link from 'next/link';

const footerSections = [
  {
    title: 'Shop',
    links: [
      { label: 'All Categories', href: '/categories' },
      { label: 'Brands', href: '/brands' },
      { label: 'Product Recommendation', href: '/product-recommendation' },
      { label: 'Skin Type Guide', href: '/#skin-type' },
      { label: 'Best Sellers', href: '/categories/best-sellers' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'Order Tracking', href: '/track-order' },
      { label: 'Shipping Policy', href: '/shipping-policy' },
      { label: 'Returns & Refunds', href: '/returns' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Glow By Yana', href: '/about' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'FAQs', href: '/#faqs' },
    ],
  },
];

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/glowbyyana' },
  { label: 'Youtube', href: 'https://www.youtube.com/@glowbyyana' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@glowbyyana' },
];

export default function Footer() {
  return (
    <footer className=" border-t border-[#eadfcd] bg-gradient-to-b from-[#fff8f0] via-[#fff6ec] to-[#f3dfc8] text-[#2b241b]">
      <div className="w-full md:max-w-7xl mx-auto px-4 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-block">
              {/* <h2 className="text-2xl tracking-[0.25em] font-semibold">GLOW BY YANA</h2> */}
              <Image
                src="/images/logos/GlowByYanaLogo.png"
                alt="Glow By Yana"
                width={120}
                height={40}
                className="object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#5d5040]">
              Budget Friendly Trusted Skincare & Beyond. Get your desired Skincare | Makeup | Haircare products in one place!
            </p>

            <p className="mt-5 text-sm text-[#5d5040]">Email: glowbyyana.skincare@gmail.com</p>
            <p className="mt-2 text-sm text-[#5d5040]">Phone: 01723-603322</p>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {footerSections.map((section) => (
              <nav key={section.title}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6f5f4c]">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#3f3528] hover:text-black transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-[#e6d8c1] pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#6f5f4c]">
            © {new Date().getFullYear()} Glow By Yana. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium uppercase tracking-wider text-[#5d5040] hover:text-black transition-colors"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
