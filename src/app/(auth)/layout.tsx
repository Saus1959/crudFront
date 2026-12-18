import Link from "next/link";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-[#e9edf4] text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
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
