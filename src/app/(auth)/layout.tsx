import Link from "next/link";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-[#e9edf4] text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100 lg:grid lg:grid-cols-[1.08fr_1fr]">
      {/* Left Brand & Workspace Preview Panel (Desktop / Large Screens) */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-slate-900 p-10 text-white dark:border-r dark:border-slate-800/80 dark:bg-slate-950 lg:flex xl:p-16">
        {/* Subtle ambient background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-blue-600/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-20 size-96 rounded-full bg-indigo-500/15 blur-3xl"
        />

        {/* Top Brand Link */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/main" className="group inline-flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-blue-600 font-display text-xl font-extrabold text-white shadow-lg shadow-blue-600/30 transition-transform duration-200 group-hover:scale-105">
              K
            </span>
            <div>
              <span className="block font-display text-xl font-extrabold tracking-tight">
                Kenny&apos;s
              </span>
              <span className="block text-xs text-slate-400">
                Stockroom Workspace
              </span>
            </div>
          </Link>
        </div>

        {/* Center Pitch + Mini Catalog Preview Card */}
        <div className="relative z-10 my-auto max-w-lg py-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-800/70 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-300">
            <span className="size-2 rounded-full bg-emerald-400" />
            Real-time catalog &amp; inventory control
          </p>

          <h2 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight xl:text-5xl">
            Keep every product, price, and stock level in sync.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Manage catalog listings, track low-stock items before they sell out,
            and update product galleries from one streamlined dashboard.
          </p>

          {/* Visual Preview Cards matching ProductCard style */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Electronics</span>
                <span className="rounded-md bg-red-600 px-2 py-0.5 font-bold text-white">
                  20% off
                </span>
              </div>
              <p className="mt-2 font-semibold text-slate-100">
                Studio Monitor 27&quot;
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-white">
                $319.00{" "}
                <s className="text-xs font-normal text-slate-500">$399.00</s>
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-4/5 bg-emerald-500" />
              </div>
              <p className="mt-1.5 text-xs text-emerald-400">42 in stock</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Peripherals</span>
                <span className="rounded-md bg-amber-500/20 px-2 py-0.5 font-semibold text-amber-300">
                  Low stock
                </span>
              </div>
              <p className="mt-2 font-semibold text-slate-100">
                Wireless Mechanical Key
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-white">
                $129.00
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-1/5 bg-amber-500" />
              </div>
              <p className="mt-1.5 text-xs text-amber-400">Only 6 left</p>
            </div>
          </div>
        </div>

        {/* Bottom Caption */}
        <p className="relative z-10 text-xs text-slate-400">
          Fast product indexing · Instant discounts · Multi-image uploads
        </p>
      </aside>

      {/* Right Form Column */}
      <div className="flex min-h-screen flex-col justify-between bg-white px-5 py-6 transition-colors duration-300 dark:bg-slate-900 sm:px-10 lg:px-14 xl:px-20">
        {/* Top Utility Bar */}
        <header className="mx-auto flex w-full max-w-lg items-center justify-between gap-4">
          <Link
            href="/main"
            className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-blue-700 transition-colors hover:underline dark:text-blue-400"
          >
            ← Back to catalog
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="font-display text-lg font-extrabold tracking-tight lg:hidden"
            >
              Kenny&apos;s
            </Link>
            <ThemeToggle />
          </div>
        </header>

        {/* Centered Ergonomic Form Container */}
        <main className="mx-auto my-auto w-full max-w-lg py-8">
          <div className="animate-fade-up">{children}</div>
        </main>

        {/* Subtle Footer */}
        <footer className="mx-auto w-full max-w-lg text-xs text-slate-500 dark:text-slate-400">
          Protected catalog access · Kenny&apos;s Stockroom
        </footer>
      </div>
    </div>
  );
}
