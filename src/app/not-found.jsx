import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fffaf5] px-6 py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#f6dfc4]/60 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#f2d2ac]/50 blur-3xl" />
      </div>

      <section className="relative mx-auto flex max-w-4xl flex-col items-center rounded-3xl border border-[#f0decb] bg-white/90 px-8 py-14 text-center shadow-[0_20px_60px_-25px_rgba(128,95,58,0.25)] backdrop-blur">
        <span className="mb-4 rounded-full border border-[#e9d3bb] bg-[#fff5e9] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7042]">
          Error 404
        </span>

        <h1 className="text-6xl font-black tracking-tight text-[#2f2114] sm:text-7xl">
          Lost In Beauty
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#6d5740] sm:text-lg">
          The page you are looking for may have moved, expired, or never existed. Let&apos;s guide you back to your perfect glow.
        </p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-black px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1f1f1f]"
          >
            Back To Home
          </Link>
          <Link
            href="/products"
            className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-[#d8b896] bg-[#fff7ee] px-7 py-3 text-sm font-semibold text-[#5f4328] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#fdecd9]"
          >
            Continue Shopping
          </Link>
        </div>

        <div className="mt-12 grid w-full max-w-2xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
          <div className="rounded-2xl border border-[#f1e3d4] bg-[#fffcf8] p-4">
            <p className="text-sm font-semibold text-[#3b2a1a]">Need Help?</p>
            <p className="mt-1 text-xs text-[#7b654d]">Reach support for quick guidance.</p>
          </div>
          <div className="rounded-2xl border border-[#f1e3d4] bg-[#fffcf8] p-4">
            <p className="text-sm font-semibold text-[#3b2a1a]">Track Orders</p>
            <p className="mt-1 text-xs text-[#7b654d]">View your order updates anytime.</p>
          </div>
          <div className="rounded-2xl border border-[#f1e3d4] bg-[#fffcf8] p-4">
            <p className="text-sm font-semibold text-[#3b2a1a]">Top Picks</p>
            <p className="mt-1 text-xs text-[#7b654d]">Explore our best-selling products.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
