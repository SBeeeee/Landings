import Link from 'next/link';
import { display } from '@/lib/fonts';

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#1C1A17] bg-[#F2B632] px-4 pb-8 pt-12 sm:px-7 sm:pt-16">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 rotate-[-5deg] items-center justify-center border-2 border-[#1C1A17] bg-[#E5432D] text-[#FAF5E9] shadow-[3px_3px_0_#1C1A17]">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </span>
              <span className={`${display.className} text-2xl tracking-tight`}>Landings</span>
            </Link>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-[#49443C]">
              A simple page for your business, with your own link to share.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-3 font-mono text-sm uppercase tracking-[0.08em] sm:flex sm:flex-wrap sm:gap-6">
            <Link href="#how-it-works" className="py-1 hover:text-[#E5432D]">How it works</Link>
            <Link href="#examples" className="py-1 hover:text-[#E5432D]">Examples</Link>
            <Link href="#pricing" className="py-1 hover:text-[#E5432D]">Pricing</Link>
            <Link href="/login" className="py-1 hover:text-[#E5432D]">Log in</Link>
            <Link href="/register" className="py-1 hover:text-[#E5432D]">Sign up</Link>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t-2 border-[#1C1A17]/25 pt-5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#49443C] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Landings. Made in India.</p>
          <p>Small business, big link energy.</p>
        </div>
      </div>
    </footer>
  );
}
