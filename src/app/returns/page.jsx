import { RefreshCcw, ShieldCheck, Package, Sparkles, ArrowRight, Mail, PhoneCall } from 'lucide-react';

const returnHighlights = [
  {
    title: 'Easy returns',
    description: 'Eligible products can be returned within the stated window after delivery.',
    icon: RefreshCcw,
  },
  {
    title: 'Fast refunds',
    description: 'Refunds are processed quickly once your return is inspected and approved.',
    icon: ShieldCheck,
  },
  {
    title: 'Clear instructions',
    description: 'We guide you through packaging, returns, and next steps every step of the way.',
    icon: Package,
  },
];

export default function ReturnsPage() {
  return (
    <main className="relative overflow-hidden bg-gradient-to-b from-[#fffaf3] via-[#fff4e8] to-[#f6eadc]">
      <div className="absolute inset-0 opacity-60">
        <div className="absolute -top-20 left-[-6rem] h-72 w-72 rounded-full bg-[#f6dfc4] blur-3xl" />
        <div className="absolute top-32 right-[-5rem] h-80 w-80 rounded-full bg-[#efd4b2] blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-[#f2d7bc] blur-3xl" />
      </div>

      <section className="relative w-full md:max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-start">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e8d3ba] bg-white/80 px-4 py-2 text-sm font-medium text-[#6b5846] shadow-sm backdrop-blur">
              <Sparkles size={16} className="text-[#c89259]" />
              Returns & refunds
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#1f1a15] leading-tight">
                Simple returns and trustable refunds.
              </h1>
              <p className="max-w-2xl text-base md:text-lg leading-8 text-[#5f5041]">
                We want you to feel confident with every Glow by Yana purchase. If you need a return or refund, here’s how it works and what to expect.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {returnHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-3xl border border-[#e8d7c0] bg-white/80 p-5 shadow-lg shadow-[#eddcc3]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f3e1c7] text-[#8a735b]">
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#1f1a15]">{item.title}</p>
                        <p className="mt-2 text-sm text-[#6b5846]">{item.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#1f1a15] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-black"
              >
                Contact support
                <ArrowRight size={16} />
              </a>
              <a
                href="/shipping-policy"
                className="inline-flex items-center gap-2 rounded-full border border-[#d9c3aa] bg-white/90 px-5 py-3 text-sm font-semibold text-[#1f1a15] transition-colors hover:bg-white"
              >
                See shipping policy
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#ead8c1] bg-white/85 p-8 shadow-2xl shadow-[#e8d7bf]/50 backdrop-blur">
            <div className="absolute -inset-8 rounded-[2rem] bg-white/20 blur-3xl" />
            <div className="relative space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a735b]">How returns work</p>
                <h2 className="text-3xl font-bold text-[#1f1a15]">Return items with confidence.</h2>
                <p className="text-sm leading-7 text-[#6b5846]">
                  If a product does not meet your expectations, follow our return guidelines and we will help you through the process quickly and fairly.
                </p>
              </div>

              <div className="rounded-[2rem] border border-[#ead9c5] bg-gradient-to-br from-[#fff7ef] to-[#f8ead7] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8a735b]">Need help?</p>
                <div className="mt-4 space-y-4 text-[#1f1a15]">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#8a735b]" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-sm text-[#6b5846]">glowbyyana.skincare@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <PhoneCall className="h-5 w-5 text-[#8a735b]" />
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className="text-sm text-[#6b5846]">01723-603322</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6">
          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Return eligibility</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              Products are eligible for return if they are unused, unopened, and returned within the specified return window after delivery. Some items may not qualify due to hygiene or safety reasons, and we will notify you if a return is not accepted.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">How to request a return</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              Contact our support team with your order ID and reason for return. We will provide the return address and instructions, including how to package your item safely for the courier.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Refund process</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              Once we receive and inspect the returned item, we will issue your refund to the original payment method. Refund timing may vary depending on your bank or payment provider.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Damaged or incorrect items</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              If your order arrives damaged or incorrect, contact us immediately. We will work with you to replace the item or issue a full refund where applicable.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Exceptions and final sale</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              Some products may be final sale and cannot be returned. These exceptions will be clearly stated on the product page at the time of purchase.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Contact for returns</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              For return support, email glowbyyana.skincare@gmail.com or call 01723-603322. Please keep your order number ready for faster assistance.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
