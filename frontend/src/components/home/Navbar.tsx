'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { ScrollTrigger, useGSAP, reducedMotion } from '@/lib/gsap';
import { display } from '@/lib/fonts';

export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;

      ScrollTrigger.create({
        start: 24,
        end: 'max',
        toggleClass: { targets: headerRef.current, className: 'is-scrolled' },
      });
    },
    { scope: headerRef }
  );

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 border-b-2 border-transparent bg-[#F3ECDD]/90 transition-colors duration-200 [&.is-scrolled]:border-[#1C1A17] [&.is-scrolled]:bg-[#FAF5E9]/95"
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-7">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline">
          <span className="flex h-9 w-9 rotate-[-5deg] items-center justify-center border-2 border-[#1C1A17] bg-[#E5432D] text-[#FAF5E9] shadow-[3px_3px_0_#1C1A17] transition-transform group-hover:rotate-0">
            <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </span>
          <span className={`${display.className} text-[1.4rem] tracking-tight`}>Landings</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 font-mono text-sm uppercase tracking-[0.08em] md:flex">
          <Link href="#how-it-works" className="rounded-sm py-2 transition-colors hover:text-[#E5432D]">How it works</Link>
          <Link href="#examples" className="rounded-sm py-2 transition-colors hover:text-[#E5432D]">Examples</Link>
          <Link href="#pricing" className="rounded-sm py-2 transition-colors hover:text-[#E5432D]">Pricing</Link>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <Link href="/login">
            <Button
              variant="ghost"
              size="sm"
              className="!px-2 !text-[#1C1A17] hover:!bg-[#F2B632] sm:!px-4"
            >
              Log in
            </Button>
          </Link>
          <Link href="/register">
            <Button
              variant="primary"
              size="sm"
              className="!rounded-none !border-2 !border-[#1C1A17] !bg-[#E5432D] !text-[#FAF5E9] !shadow-[3px_3px_0_#1C1A17] hover:!translate-x-0.5 hover:!translate-y-0.5 hover:!bg-[#C93720] hover:!shadow-[2px_2px_0_#1C1A17]"
            >
              Get started free
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
