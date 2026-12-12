'use client';

import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '@/lib/gsap';
import { display } from '@/lib/fonts';

const steps = [
  {
    title: 'Sign up in seconds',
    description: 'Create your free account with just your name and email. No credit card needed.',
  },
  {
    title: 'Pick your business type',
    description: 'Choose from salon, gym, tutor, makeup studio, and more. We pre-fill the right sections for you.',
  },
  {
    title: 'Fill your details',
    description: 'Add your services, prices, photos, and contact info. Takes less than 5 minutes.',
  },
  {
    title: 'Share your link',
    description: 'Get landings.in/your-name. Put it on your visiting card, WhatsApp bio, or Instagram.',
  },
];

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;

      const media = gsap.matchMedia();
      media.add('(min-width: 1024px)', () => {
        const distance = () => Math.max(0, (track.current?.scrollWidth ?? 0) - (viewport.current?.clientWidth ?? 0));
        if (distance() === 0) return;

        gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: viewport.current,
            start: 'top top+=72',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });

      return () => media.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="how-it-works" className="border-t-2 border-[#1C1A17] px-4 py-20 sm:px-7 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E5432D]">How it works · 4 simple moves</p>
            <h2 className={`${display.className} mt-3 text-[clamp(2.5rem,4.5vw,5rem)] leading-[1] tracking-[-0.04em]`}>
              From zero to <span className="text-[#2A4BD7]">online</span> in minutes.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#49443C] sm:text-base">
            No tech skills needed. If you can write a WhatsApp message, you can build your page.
          </p>
        </div>

        <div ref={viewport} className="overflow-hidden border-y-2 border-[#1C1A17] lg:flex lg:h-[min(70vh,680px)] lg:items-stretch">
          <ol ref={track} data-step-track className="flex flex-col lg:w-[400%] lg:flex-row">
            {steps.map((step, index) => (
              <li
                key={step.title}
                data-step-card
                className={`relative flex min-h-[17rem] flex-col justify-between border-b-2 border-[#1C1A17] p-5 last:border-0 sm:min-h-[19rem] sm:p-8 lg:w-1/4 lg:min-h-0 lg:border-b-0 lg:border-r-2 lg:p-9 ${
                  index % 2 === 0 ? 'bg-[#FAF5E9]' : 'bg-[#F2B632]'
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm">MOVE 0{index + 1}</span>
                  <span className="font-mono text-4xl text-[#1C1A17]/20">0{index + 1}</span>
                </div>
                <div className="max-w-sm">
                  <h3 className={`${display.className} text-2xl leading-tight tracking-tight sm:text-3xl`}>{step.title}</h3>
                  <p className="mt-4 max-w-xs text-base leading-relaxed text-[#49443C]">{step.description}</p>
                </div>
                <span aria-hidden="true" className="absolute bottom-5 right-5 text-4xl text-[#E5432D] sm:bottom-8 sm:right-8">↗</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-4 text-right font-mono text-[0.65rem] uppercase tracking-[0.15em] text-[#49443C]">
          Scroll to move through the steps <span aria-hidden="true">→</span>
        </p>
      </div>
    </section>
  );
}
