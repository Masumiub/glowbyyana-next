import Link from 'next/link';
import { Facebook, Youtube, Music2, Mail, PhoneCall, Sparkles, ArrowRight } from 'lucide-react';

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/glowbyyana', icon: Facebook },
  { label: 'Youtube', href: 'https://www.youtube.com/@glowbyyana', icon: Youtube },
  { label: 'TikTok', href: 'https://www.tiktok.com/@glowbyyana', icon: Music2 },
];

const contactMethods = [
  {
    label: 'Email',
    value: 'glowbyyana.skincare@gmail.com',
    href: 'mailto:glowbyyana.skincare@gmail.com',
    icon: Mail,
    description: 'Send us product, order, or support questions anytime.',
  },
  {
    label: 'Phone',
    value: '01723-603322',
    href: 'tel:+8801723603322',
    icon: PhoneCall,
    description: 'Call for quick help with orders and product guidance.',
  },
];

export default function ContactPage() {
  return (
    <main className="relative overflow-hidden bg-gradient-to-b from-[#fffaf3] via-[#fff8ef] to-[#f6eadc]">
      <div className="absolute inset-0 opacity-60">
        <div className="absolute -top-28 left-[-6rem] h-72 w-72 rounded-full bg-[#f6dfc4] blur-3xl" />
        <div className="absolute top-40 right-[-5rem] h-80 w-80 rounded-full bg-[#efd4b2] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-[#f2d7bc] blur-3xl" />
      </div>

      <section className="relative w-full md:max-w-7xl mx-auto px-4 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e8d3ba] bg-white/70 px-4 py-2 text-sm font-medium text-[#6b5846] shadow-sm backdrop-blur">
              <Sparkles size={16} className="text-[#c89259]" />
              We reply with care
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#1f1a15] leading-tight">
                Let's talk skincare, orders, and everything in between.
              </h1>
              <p className="max-w-2xl text-base md:text-lg leading-8 text-[#5f5041]">
                Whether you need product guidance, help with an order, or want to learn more about
                Glow by Yana, reach us through the details below. We're here to make your skincare
                experience easier and more personal.
              </p>
            </div>

            {/* <div className="grid gap-4 sm:grid-cols-2">
              {contactMethods.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group rounded-3xl border border-[#e8d7c0] bg-white/80 p-5 shadow-lg shadow-[#eddcc3]/40 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f6dfc4] text-black">
                        <Icon size={20} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8a735b]">
                          {item.label}
                        </p>
                        <p className="mt-1 break-words text-lg font-semibold text-[#1f1a15]">
                          {item.value}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-[#6b5846]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div> */}

            <div className="flex flex-wrap gap-3">
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 rounded-full bg-[#1f1a15] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-black"
              >
                Browse products
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/search"
                className="inline-flex items-center gap-2 rounded-full border border-[#d9c3aa] bg-white/80 px-5 py-3 text-sm font-semibold text-[#1f1a15] transition-colors hover:bg-white"
              >
                Search products
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-white/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-[#ead8c1] bg-white/85 p-8 shadow-2xl shadow-[#e8d7bf]/50 backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a735b]">
                    Connect
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[#1f1a15]">
                    Follow Glow by Yana
                  </h2>
                </div>
                <div className="rounded-2xl bg-[#f6dfc4] p-4 text-black shadow-sm">
                  <Sparkles size={24} />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-[#eee0cc] bg-[#fffaf4] px-5 py-4 transition-all duration-300 hover:border-[#d9bf9b] hover:bg-white"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f6dfc4] text-black">
                          <Icon size={20} />
                        </div>
                        <div>
                          <p className="font-semibold text-[#1f1a15]">{social.label}</p>
                          <p className="text-sm text-[#6b5846]">Open our social channel</p>
                        </div>
                      </div>
                      <ArrowRight
                        size={18}
                        className="text-[#9a8369] transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </a>
                  );
                })}
              </div>

              <div className="mt-8 rounded-3xl border border-[#ead9c5] bg-gradient-to-br from-[#fff7ef] to-[#f8ead7] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8a735b]">
                  Quick Contact
                </p>
                <p className="mt-3 text-2xl font-bold text-[#1f1a15]">
                  Email: glowbyyana.skincare@gmail.com
                </p>
                <p className="mt-2 text-xl font-semibold text-[#1f1a15]">
                  Phone: 01723-603322
                </p>
                <p className="mt-3 text-sm leading-6 text-[#6b5846]">
                  For faster support, include your order number and the product name when you contact us.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
