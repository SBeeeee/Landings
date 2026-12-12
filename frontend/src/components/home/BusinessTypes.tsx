'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { gsap, useGSAP, reducedMotion } from '@/lib/gsap';
import { display } from '@/lib/fonts';

const businesses = [
  { label: 'Salon', symbol: '✳', sections: ['Services and prices', 'Stylists', 'Photo gallery', 'WhatsApp booking', 'Opening hours'] },
  { label: 'Gym', symbol: '↗', sections: ['Membership plans', 'Class timetable', 'Trainers', 'Facilities', 'Location and hours'] },
  { label: 'Tutor', symbol: 'A+', sections: ['Subjects and levels', 'Fees', 'Batch timings', 'Student results', 'Contact'] },
  { label: 'Boutique', symbol: '✿', sections: ['Collections', 'Price range', 'Photo gallery', 'Custom orders', 'Store location'] },
  { label: 'Restaurant', symbol: '★', sections: ['Menu with prices', 'Photos', 'Opening hours', 'Call to book a table', 'Location'] },
  { label: 'Spa', symbol: '〰', sections: ['Treatments', 'Packages', 'Therapists', 'Gallery', 'Appointments'] },
  { label: 'Photographer', symbol: '◉', sections: ['Portfolio', 'Packages and rates', 'Events covered', 'Contact'] },
  { label: 'Artist', symbol: '✳', sections: ['Portfolio', 'Commissions and rates', 'About the artist', 'Contact'] },
];

export default function BusinessTypes() {
  const root = useRef<HTMLElement>(null);
  const firstRender = useRef(true);
  const [active, setActive] = useState(0);
  const current = businesses[active];

  useGSAP(
    () => {
      if (firstRender.current) {
        firstRender.current = false;
        return;
      }
      if (reducedMotion()) return;

      gsap.fromTo(
        '[data-section-item]',
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.05, ease: 'power2.out', overwrite: true }
      );
    },
    { scope: root, dependencies: [active] }
  );

  return (
    <section ref={root} id="examples" className="border-t-2 border-[#1C1A17] px-4 py-20 sm:px-7 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E5432D]">Made for every kind of business</p>
            <h2 className={`${display.className} mt-3 text-[clamp(2.5rem,5vw,5.5rem)] leading-[0.98] tracking-[-0.045em]`}>
              Whatever you do,<br className="hidden sm:block" /> we&apos;ve got a <span className="text-[#2A4BD7]">page</span> for that.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-[#49443C]">
            Pick a business type to peek at the details that come ready to go.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[#49443C]">Choose your lane</p>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {businesses.map((business, index) => {
                const selected = index === active;
                return (
                  <li key={business.label}>
                    <Button
                      type="button"
                      variant="outline"
                      aria-pressed={selected}
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      onClick={() => setActive(index)}
                      className={`flex min-h-20 w-full flex-col items-start justify-between !rounded-none !border-2 !border-[#1C1A17] !px-3 !py-3 text-left !shadow-[3px_3px_0_#1C1A17] transition-transform hover:-rotate-1 hover:!translate-x-0 hover:!translate-y-0 hover:!shadow-[3px_3px_0_#1C1A17] sm:min-h-24 sm:!p-4 ${
                        selected ? '!bg-[#E5432D] !text-[#FAF5E9]' : '!bg-[#FAF5E9] !text-[#1C1A17] hover:!bg-[#F2B632]'
                      }`}
                    >
                      <span className="font-mono text-lg leading-none">{business.symbol}</span>
                      <span className={`${display.className} text-base leading-tight sm:text-xl`}>{business.label}</span>
                    </Button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative self-stretch">
            <span aria-hidden="true" className="absolute -right-1 -top-3 z-10 rotate-3 border-2 border-[#1C1A17] bg-[#F2B632] px-3 py-1 font-mono text-[0.6rem] uppercase tracking-wider shadow-[3px_3px_0_#1C1A17]">
              Ready out of the box
            </span>
            <div className="h-full border-2 border-[#1C1A17] bg-[#FAF5E9] p-5 shadow-[6px_6px_0_#1C1A17] transition-transform duration-300 hover:-rotate-1 hover:shadow-[9px_9px_0_#1C1A17] sm:p-8">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[#49443C]">
                Your {current.label.toLowerCase()} page comes with
              </p>
              <h3 className={`${display.className} mt-2 text-2xl leading-tight sm:text-3xl`}>
                The right stuff, already in place.
              </h3>
              <ul className="mt-5 divide-y divide-[#1C1A17]/20 border-y-2 border-[#1C1A17]">
                {current.sections.map((section, index) => (
                  <li key={section} data-section-item className="flex items-center justify-between gap-4 py-3 text-base">
                    <span>{section}</span>
                    <span className="font-mono text-xs text-[#E5432D]">0{index + 1}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-[#49443C]">
                Don&apos;t see yours?{' '}
                <Link href="/register" className="font-semibold text-[#2A4BD7] underline decoration-2 underline-offset-4 hover:text-[#E5432D]">
                  Start with a blank page
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
