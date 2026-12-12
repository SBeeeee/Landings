'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { gsap, ScrollTrigger, useGSAP, reducedMotion } from '@/lib/gsap';
import { display } from '@/lib/fonts';

const URL_TEXT = 'landings.in/priya-salon';

const services = [
  { name: 'Haircut and styling', price: '₹450' },
  { name: 'Hair spa', price: '₹1,200' },
  { name: 'Facial', price: '₹900' },
  { name: 'Bridal makeup', price: '₹8,500' },
];

const marqueeItems = ['Salons', 'Gyms', 'Tutors', 'Studios', 'Free forever'];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;

      const urlEl = root.current?.querySelector<HTMLElement>('[data-url]');
      const counter = { value: 0 };
      if (urlEl) urlEl.textContent = '';

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('[data-headline]', { yPercent: 115, rotation: 2, duration: 0.8, stagger: 0.1 })
        .from('[data-intro]', { opacity: 0, y: 12, duration: 0.55, stagger: 0.08 }, '-=0.35')
        .from('[data-browser]', { opacity: 0, y: 30, rotation: 1.5, duration: 0.8 }, 0.2)
        .fromTo('[data-sticker]', { opacity: 0, y: -70, rotation: -14 }, {
          opacity: 1,
          y: 0,
          rotation: (index) => (index ? 8 : -7),
          duration: 0.65,
          stagger: 0.12,
          ease: 'elastic.out(1, 0.55)',
        }, 0.8)
        .to(counter, {
          value: URL_TEXT.length,
          duration: 1.15,
          ease: 'none',
          snap: { value: 1 },
          onUpdate: () => {
            if (urlEl) urlEl.textContent = URL_TEXT.slice(0, counter.value);
          },
          onComplete: () => {
            if (urlEl) urlEl.textContent = URL_TEXT;
          },
        }, 1.05)
        .from('[data-preview-head]', { opacity: 0, y: 10, duration: 0.45 }, '>-0.15')
        .from('[data-service]', { opacity: 0, x: -14, duration: 0.35, stagger: 0.12 })
        .from('[data-preview-photo]', { opacity: 0, scale: 0.9, duration: 0.4, stagger: 0.08 }, '-=0.3')
        .from('[data-whatsapp]', { opacity: 0, y: 14, duration: 0.45, ease: 'back.out(1.7)' }, '-=0.1');

      gsap.to('[data-parallax]', {
        y: 72,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      const marquee = gsap.to('[data-marquee-track]', {
        xPercent: -50,
        duration: 22,
        repeat: -1,
        ease: 'none',
      });
      const resetSpeed = gsap.delayedCall(0.18, () => marquee.timeScale(1)).pause();
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (trigger) => {
          marquee.timeScale(gsap.utils.clamp(1, 4, 1 + Math.abs(trigger.getVelocity()) / 1100));
          resetSpeed.restart();
        },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative px-4 pb-14 pt-24 sm:px-7 sm:pt-28 lg:pb-20 lg:pt-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="relative z-10">
          <p data-intro className="mb-6 inline-flex items-center gap-2 font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5432D]" />
            Built for small businesses
          </p>

          <h1 className={`${display.className} max-w-4xl text-[clamp(3.25rem,8vw,8rem)] leading-[0.9] tracking-[-0.045em]`}>
            <span className="block overflow-hidden pb-[0.12em]"><span data-headline className="block">Your</span></span>
            <span className="block overflow-hidden pb-[0.12em]"><span data-headline className="block text-[#E5432D]">business</span></span>
            <span className="block overflow-hidden pb-[0.12em]"><span data-headline className="block">online <i className="align-[0.05em] font-sans text-[0.62em] font-bold uppercase not-italic tracking-[-0.06em] text-[#2A4BD7]">in</i></span></span>
            <span className="block overflow-hidden pb-[0.12em]"><span data-headline className="block">five minutes.</span></span>
          </h1>

          <p data-intro className="mt-7 max-w-lg text-base leading-relaxed text-[#49443C] sm:text-lg">
            A clean, shareable page for your salon, gym, tutor, or makeup studio. No website builder, no developer, no hassle. Fill in your details and share the link.
          </p>

          <div data-intro className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/dashboard/setup">
              <Button
                size="lg"
                className="!rounded-none !border-2 !border-[#1C1A17] !bg-[#E5432D] !text-[#FAF5E9] !shadow-[5px_5px_0_#1C1A17] hover:!translate-x-1 hover:!translate-y-1 hover:!bg-[#C93720] hover:!shadow-[2px_2px_0_#1C1A17]"
              >
                Create your page — it&apos;s free
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Button>
            </Link>
            <Link href="#examples">
              <Button variant="outline" size="lg" className="!rounded-none !border-2 !border-[#1C1A17] !text-[#1C1A17] hover:!bg-[#F2B632]">
                See examples
              </Button>
            </Link>
          </div>

          <p data-intro className="mt-7 font-mono text-sm uppercase tracking-[0.08em] text-[#49443C]">
            Trusted by <strong className="font-bold text-[#1C1A17]">2,400+</strong> small businesses across India
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto" aria-hidden="true">
          <span className="pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rotate-[-3deg] border-x border-[#1C1A17]/25 bg-[#F2B632]/85" />
          <div data-sticker data-parallax className="absolute -left-2 top-5 z-20 grid h-[5.5rem] w-[5.5rem] place-content-center rounded-full border-2 border-[#1C1A17] bg-[#F2B632] text-center font-mono text-[0.6rem] font-medium uppercase leading-tight shadow-[4px_4px_0_#1C1A17] sm:-left-6 sm:top-10 sm:h-24 sm:w-24">
            Made for<br />your kind<br />of business
          </div>
          <div data-sticker data-parallax className="absolute -right-1 bottom-10 z-20 rotate-6 border-2 border-[#1C1A17] bg-[#2A4BD7] px-3 py-2 font-mono text-[0.65rem] font-medium uppercase tracking-wider text-[#FAF5E9] shadow-[4px_4px_0_#1C1A17] sm:-right-5 sm:bottom-16">
            No tech stuff. Promise.
          </div>

          <div data-browser className="relative rotate-[1deg] overflow-hidden border-2 border-[#1C1A17] bg-[#FAF5E9] shadow-[9px_9px_0_#1C1A17] transition-transform duration-300 hover:rotate-0 hover:shadow-[12px_12px_0_#1C1A17]">
            <div className="flex items-center gap-3 border-b-2 border-[#1C1A17] bg-[#F2B632] px-3 py-3 sm:px-4">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full border border-[#1C1A17] bg-[#E5432D]" />
                <span className="h-2.5 w-2.5 rounded-full border border-[#1C1A17] bg-[#FAF5E9]" />
                <span className="h-2.5 w-2.5 rounded-full border border-[#1C1A17] bg-[#2A4BD7]" />
              </div>
              <div className="min-w-0 flex-1 border border-[#1C1A17] bg-[#FAF5E9] px-3 py-1 font-mono text-xs text-[#49443C] sm:text-sm">
                <span data-url>{URL_TEXT}</span><span className="animate-pulse">|</span>
              </div>
            </div>

            <div className="p-4 sm:p-7">
              <div data-preview-head className="flex items-center gap-3 border-b border-[#1C1A17]/20 pb-4 sm:gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#1C1A17] bg-[#E5432D] font-mono text-sm font-medium text-[#FAF5E9] sm:h-14 sm:w-14">
                  PS
                </div>
                <div className="min-w-0">
                  <p className={`${display.className} truncate text-lg leading-tight sm:text-xl`}>Priya&apos;s Salon</p>
                  <p className="mt-1 text-sm leading-snug text-[#49443C] sm:text-base">Hair, bridal and skin studio in Kothrud, Pune</p>
                </div>
                <span className="ml-auto hidden rotate-3 border border-[#1C1A17] bg-[#F2B632] px-2 py-1 font-mono text-[0.55rem] uppercase sm:block">Open now</span>
              </div>

              <ul className="divide-y divide-[#1C1A17]/15">
                {services.map((service) => (
                  <li key={service.name} data-service className="flex items-center justify-between gap-3 py-2.5 text-sm sm:py-3 sm:text-base">
                    <span>{service.name}</span>
                    <span className="shrink-0 font-mono text-sm">{service.price}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-3 gap-2">
                <div data-preview-photo className="h-16 border-2 border-[#1C1A17] bg-[#E5432D] sm:h-20" />
                <div data-preview-photo className="h-16 border-2 border-[#1C1A17] bg-[#F2B632] sm:h-20" />
                <div data-preview-photo className="h-16 border-2 border-[#1C1A17] bg-[#2A4BD7] sm:h-20" />
              </div>

              <div data-whatsapp className="mt-4 flex items-center justify-center gap-2 border-2 border-[#1C1A17] bg-[#1C1A17] py-3 text-sm font-semibold text-[#FAF5E9] shadow-[3px_3px_0_#E5432D]">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.52 3.48A11.78 11.78 0 0 0 12.13 0C5.62 0 .32 5.3.32 11.8c0 2.08.54 4.1 1.57 5.88L.22 24l6.48-1.7a11.8 11.8 0 0 0 5.42 1.3h.01c6.5 0 11.8-5.3 11.8-11.81 0-3.15-1.23-6.1-3.41-8.31ZM12.13 21.6c-1.7 0-3.37-.46-4.82-1.33l-.35-.2-3.85 1.01 1.03-3.75-.23-.39a9.78 9.78 0 0 1-1.5-5.14c0-5.37 4.36-9.73 9.73-9.73a9.67 9.67 0 0 1 6.89 2.85 9.68 9.68 0 0 1 2.84 6.9c0 5.37-4.37 9.74-9.74 9.74Zm5.35-7.3c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15s-.78.97-.95 1.17c-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.68-1.62-.93-2.22-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.07-.8.38-.28.3-1.06 1.03-1.06 2.5s1.08 2.9 1.23 3.1c.15.2 2.13 3.25 5.16 4.56.72.31 1.28.5 1.72.64.73.23 1.4.2 1.93.12.59-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" />
                </svg>
                Book on WhatsApp
              </div>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="mx-auto mt-16 max-w-[1500px] rotate-[-2deg] border-y-2 border-[#1C1A17] bg-[#F2B632] py-3 shadow-[0_5px_0_#1C1A17]">
        <div className="overflow-hidden">
          <div data-marquee-track className="flex w-max items-center gap-7 whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.18em] sm:gap-10 sm:text-sm">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex items-center gap-7 sm:gap-10">
                {marqueeItems.map((item) => (
                  <span key={`${copy}-${item}`} className="flex items-center gap-7 sm:gap-10">
                    {item}<span className="text-[#E5432D]">✳</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
