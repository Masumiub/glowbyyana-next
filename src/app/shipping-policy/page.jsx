import { Truck, Clock3, MapPin, ShieldCheck, Sparkles, ArrowRight, PhoneCall, Mail } from 'lucide-react';

const shippingHighlights = [
  {
    title: 'Fast local delivery',
    description: 'Inside Dhaka orders are delivered quickly with priority handling and clear tracking updates.',
    icon: Truck,
  },
  {
    title: 'Nationwide coverage',
    description: 'We ship across Bangladesh with safe packaging and reliable courier partners.',
    icon: MapPin,
  },
  {
    title: 'Trusted service',
    description: 'Your order is packed carefully and shipped with standard quality checks before dispatch.',
    icon: ShieldCheck,
  },
];

export default function ShippingPolicyPage() {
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
              Shipping policy
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#1f1a15] leading-tight">
                Clear, reliable shipping for every Glow by Yana order.
              </h1>
              <p className="max-w-2xl text-base md:text-lg leading-8 text-[#5f5041]">
                We make shipping simple and transparent so you know when your skincare will arrive, how much it will cost, and what to expect at every step.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {shippingHighlights.map((item) => {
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
                href="/terms"
                className="inline-flex items-center gap-2 rounded-full border border-[#d9c3aa] bg-white/90 px-5 py-3 text-sm font-semibold text-[#1f1a15] transition-colors hover:bg-white"
              >
                View terms
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#ead8c1] bg-white/85 p-8 shadow-2xl shadow-[#e8d7bf]/50 backdrop-blur">
            <div className="absolute -inset-8 rounded-[2rem] bg-white/20 blur-3xl" />
            <div className="relative space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a735b]">Delivery details</p>
                <h2 className="text-3xl font-bold text-[#1f1a15]">Shipping you can depend on.</h2>
                <p className="text-sm leading-7 text-[#6b5846]">
                  We ship with trusted local couriers and provide transparent delivery timelines for every order.
                </p>
              </div>

              <div className="rounded-[2rem] border border-[#ead9c5] bg-gradient-to-br from-[#fff7ef] to-[#f8ead7] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8a735b]">
                  Quick contact
                </p>
                <div className="mt-4 space-y-4 text-[#1f1a15]">
                  <div className="flex items-center gap-3">
                    <PhoneCall className="h-5 w-5 text-[#8a735b]" />
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className="text-sm text-[#6b5846]">01723-603322</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#8a735b]" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-sm text-[#6b5846]">glowbyyana.skincare@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6">
          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Shipping options</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              We offer two shipping options: Inside Dhaka shipping and Outside Dhaka shipping. Inside Dhaka deliveries are handled quickly, while outside Dhaka orders may take a little longer depending on courier routes.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Delivery time</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              Orders are processed within 1-2 business days after confirmation. Delivery usually takes 1-3 business days inside Dhaka and 3-5 business days across Bangladesh.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Shipping costs</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              Shipping fees are calculated at checkout based on your location. Inside Dhaka orders enjoy lower delivery fees, while outside Dhaka shipments are priced to cover safe, reliable transport.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Order tracking</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              After your order ships, we will send you confirmation details and tracking information where available. Please keep your order ID and billing email handy for status checks.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Packaging & handling</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              Each item is packaged carefully to protect it during transit. We inspect every order before dispatch to ensure it arrives in excellent condition.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Delivery issues</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              If your delivery is delayed or damaged, contact us right away at glowbyyana.skincare@gmail.com or 01723-603322. We are happy to help resolve any shipping concerns.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
