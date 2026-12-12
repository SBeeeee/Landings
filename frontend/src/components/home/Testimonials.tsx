'use client';

import { useRef, type PointerEvent } from 'react';
import { gsap, useGSAP, reducedMotion } from '@/lib/gsap';
import { display } from '@/lib/fonts';

const testimonials = [
  {
    quote: 'I used to send customers to my Justdial page. Now I send them to my own link. It looks so much more professional.',
    name: 'Priya Sharma',
    role: 'Salon owner, Pune',
    avatar: 'PS',
    color: 'bg-[#E5432D]',
  },
  {
    quote: 'My students find my schedule, fees, and contact all in one place. I set it up in one evening and it just works.',
    name: 'Rahul Verma',
    role: 'Maths tutor, Delhi',
    avatar: 'RV',
    color: 'bg-[#2A4BD7]',
  },
  {
    quote: 'Paid ₹8000 for a website I couldn’t update. This is free and I update it myself in two minutes.',
    name: 'Meena Iyer',
    role: 'Boutique owner, Chennai',
    avatar: 'MI',
    color: 'bg-[#F2B632]',
  },
];

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);

  const tiltCard = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion()) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    gsap.to(card, { rotationX: -y * 4, rotationY: x * 4, transformPerspective: 700, duration: 0.35, overwrite: true });
  };

  const resetTilt = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion()) return;
    gsap.to(event.currentTarget, { rotationX: 0, rotationY: 0, duration: 0.5, ease: 'power3.out', overwrite: true });
  };

  useGSAP(
    () => {
      if (reducedMotion()) return;

      const cards = gsap.utils.toArray<HTMLElement>('[data-quote-card]');
      gsap.from(cards, {
        y: 28,
        opacity: 0,
        stagger: 0.12,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 75%',
          once: true,
        },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="border-t-2 border-[#1C1A17] px-4 py-20 sm:px-7 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E5432D]">Real businesses, real results</p>
            <h2 className={`${display.className} mt-3 text-[clamp(2.5rem,5vw,5.5rem)] leading-[0.98] tracking-[-0.045em]`}>
              They made<br className="sm:hidden" /> the <span className="text-[#2A4BD7]">switch.</span>
            </h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-[#49443C]">
            Less chasing links. More doing the work they love.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6 lg:mt-14">
          {testimonials.map((testimonial, index) => (
            <figure
              key={testimonial.name}
              data-quote-card
              onPointerMove={tiltCard}
              onPointerLeave={resetTilt}
              className={`flex min-h-[19rem] flex-col border-2 border-[#1C1A17] p-5 shadow-[5px_5px_0_#1C1A17] transition-shadow duration-200 hover:shadow-[8px_8px_0_#1C1A17] sm:p-7 ${
                index === 1 ? 'bg-[#F2B632]' : 'bg-[#FAF5E9]'
              }`}
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex gap-1 text-[#E5432D]" aria-label="5 stars">
                  {'★★★★★'.split('').map((star, starIndex) => <span key={starIndex} aria-hidden="true">{star}</span>)}
                </div>
                <span className="font-mono text-xs">0{index + 1} / 03</span>
              </div>
              <blockquote className="flex-1 font-sans text-base font-medium leading-relaxed sm:text-lg">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-[#1C1A17]/20 pt-4">
                <div className={`flex h-11 w-11 items-center justify-center border-2 border-[#1C1A17] font-mono text-sm ${testimonial.color} ${index === 2 ? 'text-[#1C1A17]' : 'text-[#FAF5E9]'}`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold">{testimonial.name}</p>
                  <p className="text-sm text-[#49443C]">{testimonial.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
