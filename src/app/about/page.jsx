import Link from 'next/link';
import { ArrowRight, Heart, Leaf, Sparkles, Mail, PhoneCall } from 'lucide-react';

const values = [
  {
    title: 'Clean confidence',
    description:
      'Curated skincare solutions that nourish your skin with gentle, effective ingredients for a glowing everyday routine.',
    icon: Leaf,
  },
  {
    title: 'Personal care',
    description:
      'Every recommendation is chosen with your unique skin journey in mind — from hydration to glow support.',
    icon: Heart,
  },
  {
    title: 'Trusted support',
    description:
      'Fast help and order guidance through email, phone, or social support so you feel cared for after every purchase.',
    icon: Sparkles,
  },
];

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden bg-gradient-to-b from-[#fffaf3] via-[#fff4e8] to-[#f6eadc]">
      <div className="absolute inset-0 opacity-60">
        <div className="absolute -top-20 left-[-6rem] h-72 w-72 rounded-full bg-[#f6dfc4] blur-3xl" />
        <div className="absolute top-32 right-[-5rem] h-80 w-80 rounded-full bg-[#efd4b2] blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-[#f2d7bc] blur-3xl" />
      </div>

      <section className="relative w-full md:max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e8d3ba] bg-white/80 px-4 py-2 text-sm font-medium text-[#6b5846] shadow-sm backdrop-blur">
              <Sparkles size={16} className="text-[#c89259]" />
              Glow by Yana story
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#1f1a15] leading-tight">
                Beauty that feels personal, simple, and radiant.
              </h1>
              <p className="max-w-2xl text-base md:text-lg leading-8 text-[#5f5041]">
                Glow By Yana was created to bring modern skincare to every woman who wants healthy, glowing skin without overwhelming routines. We believe skincare should be effective, gentle, and tailored to the rhythms of real life.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-[#e8d7c0] bg-white/80 p-5 shadow-lg shadow-[#eddcc3]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8a735b]">Our mission</p>
                <p className="mt-3 text-lg font-semibold text-[#1f1a15]">Healthy routines made easy.</p>
                <p className="mt-2 text-sm leading-6 text-[#6b5846]">
                  We help you discover skincare that enhances your skin’s natural glow, one product at a time.
                </p>
              </div>
              <div className="rounded-3xl border border-[#e8d7c0] bg-white/80 p-5 shadow-lg shadow-[#eddcc3]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8a735b]">Our promise</p>
                <p className="mt-3 text-lg font-semibold text-[#1f1a15]">Quality you can trust.</p>
                <p className="mt-2 text-sm leading-6 text-[#6b5846]">
                  We stand behind every product with transparent sourcing, thoughtful curation, and caring support.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 rounded-full bg-[#1f1a15] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-black"
              >
                Explore products
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#d9c3aa] bg-white/90 px-5 py-3 text-sm font-semibold text-[#1f1a15] transition-colors hover:bg-white"
              >
                Contact us
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#ead8c1] bg-white/85 p-8 shadow-2xl shadow-[#e8d7bf]/50 backdrop-blur">
            <div className="absolute -inset-8 rounded-[2rem] bg-white/20 blur-3xl" />
            <div className="relative space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a735b]">What we believe</p>
                <h2 className="text-3xl font-bold text-[#1f1a15]">Skincare should be joyful, simple, and effective.</h2>
                <p className="text-sm leading-7 text-[#6b5846]">
                  We design our routines so every step feels nourishing. Glow by Yana is for women who want beautiful skin without the guesswork.
                </p>
              </div>

              <div className="grid gap-4">
                {values.map((value) => {
                  const Icon = value.icon;
                  return (
                    <div key={value.title} className="rounded-3xl border border-[#efe2d2] bg-[#fff7ef] p-5 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f3e1c7] text-[#8a735b]">
                          <Icon size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#1f1a15]">{value.title}</p>
                          <p className="mt-2 text-sm text-[#6b5846]">{value.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-[2rem] border border-[#ead9c5] bg-gradient-to-br from-[#fff7ef] to-[#f8ead7] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8a735b]">Contact</p>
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

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a735b]">Our roots</p>
            <h3 className="mt-4 text-2xl font-semibold text-[#1f1a15]">Born from beauty passion</h3>
            <p className="mt-3 text-sm leading-7 text-[#6b5846]">
              Glow by Yana began with a desire to bring ethical skincare and confidence to every woman in Bangladesh.
            </p>
          </div>
          <div className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a735b]">Our care</p>
            <h3 className="mt-4 text-2xl font-semibold text-[#1f1a15]">Support that listens</h3>
            <p className="mt-3 text-sm leading-7 text-[#6b5846]">
              Every order includes guidance and follow-up so you feel confident about your skincare choices.
            </p>
          </div>
          <div className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a735b]">Our promise</p>
            <h3 className="mt-4 text-2xl font-semibold text-[#1f1a15]">Glow without compromise</h3>
            <p className="mt-3 text-sm leading-7 text-[#6b5846]">
              We choose products that balance performance with gentle care, so your skin looks great and feels healthy.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
