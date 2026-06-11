import { ShieldCheck, FileText, Link2, Sparkles, MessageSquare, UserCheck, Mail, PhoneCall } from 'lucide-react';

const policyHighlights = [
  {
    title: 'Personal data safety',
    description: 'We collect only the information needed to process orders, support your shopping experience, and keep your account details secure.',
    icon: ShieldCheck,
  },
  {
    title: 'Transparent use',
    description: 'Your details are used for order processing, shipping, updates, and customer support only.',
    icon: FileText,
  },
  {
    title: 'Cookie clarity',
    description: 'We use cookies to improve website performance and make browsing smoother for every visit.',
    icon: Link2,
  },
];

export default function PrivacyPolicyPage() {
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
              Privacy you can trust
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#1f1a15] leading-tight">
                Your privacy matters at Glow by Yana.
              </h1>
              <p className="max-w-2xl text-base md:text-lg leading-8 text-[#5f5041]">
                We are committed to protecting your personal information and explaining clearly how it is collected, stored, and used when you shop with us.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {policyHighlights.map((item) => {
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
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#ead8c1] bg-white/85 p-8 shadow-2xl shadow-[#e8d7bf]/50 backdrop-blur">
            <div className="absolute -inset-8 rounded-[2rem] bg-white/20 blur-3xl" />
            <div className="relative space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a735b]">Privacy policy</p>
                <h2 className="text-3xl font-bold text-[#1f1a15]">What we collect and why</h2>
                <p className="text-sm leading-7 text-[#6b5846]">
                  Our goal is to keep your personal data safe while giving you a smooth browsing and ordering experience.
                </p>
              </div>

              <div className="rounded-[2rem] border border-[#ead9c5] bg-gradient-to-br from-[#fff7ef] to-[#f8ead7] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8a735b]">Contact details</p>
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
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Information we collect</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              When you place an order, we collect your name, email address, mobile number, shipping address, and payment information necessary to process your purchase. We also store order history so you can track your orders and receive customer support.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">How we use your data</h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#6b5846] list-disc pl-5">
              <li>Process and ship your orders.</li>
              <li>Send order updates, receipts, and delivery information.</li>
              <li>Respond to customer inquiries and support requests.</li>
              <li>Improve our products, services, and website experience.</li>
            </ul>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Cookies and site tracking</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              We use cookies and similar technologies to keep your session active, remember your shopping choices, and improve site performance. You can manage cookies through your browser preferences, but disabling cookies may affect some parts of the website.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Data sharing and security</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              We do not sell your personal information. Your data is shared only with payment gateways, shipping partners, and service providers needed to fulfill your order and provide support.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              We maintain standard security processes to protect your information and limit access to authorized team members only.
            </p>
          </article>

          <article className="rounded-3xl border border-[#e8d7c0] bg-white/90 p-8 shadow-lg shadow-[#fadfb7]/20">
            <h2 className="text-2xl font-semibold text-[#1f1a15]">Your rights</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b5846]">
              You can request access to your data or ask us to correct it at any time. If you have questions about how we use your information, contact us and we will be happy to help.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
