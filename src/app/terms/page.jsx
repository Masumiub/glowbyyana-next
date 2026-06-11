import { ArrowRight, ShieldCheck, FileText, Sparkles, UserCheck, CheckCircle, Mail } from 'lucide-react';

const termHighlights = [
  {
    title: 'Order acceptance',
    description: 'All orders are subject to availability and confirmation of the order price.',
    icon: FileText,
  },
  {
    title: 'Shipping details',
    description: 'Delivery timelines are estimates and depend on your selected address and shipping option.',
    icon: CheckCircle,
  },
  {
    title: 'Returns & refunds',
    description: 'We offer returns for eligible items within the stated policy window after delivery.',
    icon: ShieldCheck,
  },
];

export default function TermsPage() {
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
              Terms & conditions
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#1f1a15] leading-tight">
                The rules that guide every Glow by Yana order.
              </h1>
              <p className="max-w-2xl text-base md:text-lg leading-8 text-[#5f5041]">
                These terms explain how you can shop, how orders are processed, and what to expect from our products and support. Please read carefully before placing an order.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {termHighlights.map((item) => {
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
                href="/privacy-policy"
                className="inline-flex items-center gap-2 rounded-full border border-[#d9c3aa] bg-white/90 px-5 py-3 text-sm font-semibold text-[#1f1a15] transition-colors hover:bg-white"
              >
                View privacy policy
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#ead8c1] bg-white/85 p-8 shadow-2xl shadow-[#e8d7bf]/50 backdrop-blur">
            <div className="absolute -inset-8 rounded-[2rem] bg-white/20 blur-3xl" />
            <div className="relative space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a735b]">Usage terms</p>
                <h2 className="text-3xl font-bold text-[#1f1a15]">Trusted shopping on our site</h2>
                <p className="text-sm leading-7 text-[#6b5846]">
                  By using Glow by Yana, you agree to follow these terms. They apply to all purchases and interactions on the website, including order placement and customer service.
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
                    <UserCheck className="h-5 w-5 text-[#8a735b]" />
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
            <h2 className="text-2xl font-semibold text-[#1f1a15]">1. Order acceptance</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              All orders placed through our website are subject to availability and confirmation. We reserve the right to cancel an order if a product is unavailable or if there is an issue with the information provided.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">2. Product information</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              We work to ensure product descriptions, prices, and images are accurate. In some cases, there may be slight differences in color or packaging, and actual products may vary from what is shown.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">3. Pricing and payment</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              Prices are shown in local currency and include applicable taxes where indicated. Payment is processed securely through the selected payment method, and all payments must be completed before shipping.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">4. Shipping and delivery</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              Shipping timelines are estimates and start after your order is confirmed. Delivery time may vary based on your location, chosen shipping option, and courier availability.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">5. Returns and refunds</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              Returns are accepted for eligible products within the stated return window. Damaged or incorrect items may be returned or exchanged in line with our return policy, and refunds will be issued once items are received and inspected.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">6. User responsibility</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              You are responsible for providing accurate shipping and contact details. You must also ensure that all account information is kept secure and report any unauthorized use immediately.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">7. Intellectual property</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              All content on this site, including branding, images, text, and designs, is owned or licensed by Glow by Yana. You may not reuse or reproduce site content without our written permission.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">8. Liability limitation</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              We make efforts to provide accurate product information, but we are not liable for minor discrepancies, delays beyond our control, or issues caused by third-party couriers.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">9. Changes to terms</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              We may update these terms periodically. The latest version will always appear on this page, and continued use of the site indicates acceptance of any changes.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">10. Contact</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              If you have questions about these terms, please contact us at glowbyyana.skincare@gmail.com or call 01723-603322.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
