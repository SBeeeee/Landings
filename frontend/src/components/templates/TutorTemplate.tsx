'use client';

/**
 * TutorTemplate — light, trust-focused landing page (GSAP)
 * Install once:  npm i gsap
 * Uses the same Business fields as the other templates:
 *   services       → subjects / courses (name, description, price, duration)
 *   operatingHours → class timings
 *   gallery        → photos (falls back to /tutor1.svg … /tutor4.svg)
 * Animations always run. Set RESPECT_REDUCED_MOTION = true to honour the OS setting.
 *
 * Copy marked "template copy" is generic placeholder text — edit per tutor.
 */

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Business } from '@/services/business.service';

const RESPECT_REDUCED_MOTION = false;

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface TutorTemplateProps {
  business: Business;
}

/* ───────── palette ─────────
   ink   #0F1B3D (navy)    blue  #3355FF     sky  #EEF2FF
   hl    #FFE14D (highlighter)   mint #19C37D   pink #FFB8D2
*/

const Mask = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <span className={`tx-mask ${className}`}>
    <span className="tx-in">{children}</span>
  </span>
);

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Star = ({ fill = '#FFE14D' }: { fill?: string }) => (
  <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true" className="shrink-0">
    <path d="M14 0c.9 8.3 5.7 13.1 14 14-8.3.9-13.1 5.7-14 14-.9-8.3-5.7-13.1-14-14C8.3 13.1 13.1 8.3 14 0z" fill={fill} />
  </svg>
);

const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const BADGES = ['#3355FF', '#FFE14D', '#19C37D', '#FFB8D2'];
const BADGE_TEXT = ['#fff', '#0F1B3D', '#fff', '#0F1B3D'];

/* template copy */
const STEPS = [
  { t: 'Book a free demo', d: 'Pick a time that suits you. We meet, understand your goals and see where you are today.' },
  { t: 'Get a personal plan', d: 'A clear study plan built around your syllabus, pace and upcoming exams.' },
  { t: 'Learn and track progress', d: 'Regular sessions, practice and feedback, so you can see the improvement.' },
];

export default function TutorTemplate({ business }: TutorTemplateProps) {
  const {
    businessName,
    tagline,
    description,
    services = [],
    contact,
    operatingHours,
    gallery = [],
  } = business;

  const rootRef = useRef<HTMLDivElement>(null);
  const [today, setToday] = useState('');

  useEffect(() => {
    setToday(DAY_KEYS[new Date().getDay()]);
  }, []);

  /* ───────── handlers (same behaviour as other templates) ───────── */
  const handleContactClick = (type: 'phone' | 'whatsapp' | 'email') => {
    switch (type) {
      case 'phone':
        if (contact?.phone) window.open(`tel:${contact.phone}`);
        break;
      case 'whatsapp':
        if (contact?.whatsapp)
          window.open(`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`);
        break;
      case 'email':
        if (contact?.email) window.open(`mailto:${contact.email}`);
        break;
    }
  };

  const handleSocialClick = (platform: 'instagram' | 'facebook' | 'linkedin') => {
    const url = contact?.socialLinks?.[platform];
    if (url) window.open(url, '_blank');
  };

  const scrollToId = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  /* ───────── data ───────── */
  const hourEntries = operatingHours
    ? Object.entries(operatingHours).filter(([, v]) => v)
    : [];
  const isToday = (day: string) => !!today && day.toLowerCase().startsWith(today);

  const defaultGallery = [
    { url: '/tutor1.svg' },
    { url: '/tutor2.svg' },
    { url: '/tutor3.svg' },
    { url: '/tutor4.svg' },
  ];
  const displayGallery = [...gallery, ...defaultGallery.slice(gallery.length)].slice(
    0,
    Math.max(gallery.length, 4)
  );
  const extraGallery = displayGallery.slice(4);
  const isSvg = (url: string) => url.endsWith('.svg');

  const marqueeItems =
    services.length > 0
      ? services.slice(0, 8).map((s) => s.name)
      : ['Concept clarity', 'Doubt solving', 'Exam preparation', 'Personal attention'];

  const primaryAction: 'whatsapp' | 'phone' | null = contact?.whatsapp
    ? 'whatsapp'
    : contact?.phone
    ? 'phone'
    : null;
  const hasBookingButtons = !!(contact?.phone || contact?.whatsapp);
  const hasSocial = !!(
    contact?.socialLinks &&
    (contact.socialLinks.instagram || contact.socialLinks.facebook || contact.socialLinks.linkedin)
  );

  /* ───────── GSAP ───────── */
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const q = gsap.utils.selector(root);
    const on = (sel: string, fn: (els: Element[]) => void) => {
      const els = q(sel);
      if (els.length) fn(els);
    };

    const MOTION = RESPECT_REDUCED_MOTION ? '(prefers-reduced-motion: no-preference)' : '(min-width: 0px)';
    const DESKTOP = RESPECT_REDUCED_MOTION
      ? '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'
      : '(min-width: 1024px)';
    const HOVER = RESPECT_REDUCED_MOTION
      ? '(prefers-reduced-motion: no-preference) and (hover: hover)'
      : '(hover: hover)';

    const mm = gsap.matchMedia();

    /* base layout state, always applied */
    mm.add('(min-width: 0px)', () => {
      q('[data-rot]').forEach((el) => {
        gsap.set(el, { rotation: parseFloat((el as HTMLElement).dataset.rot || '0') });
      });
    });

    mm.add(MOTION, () => {
      /* 1 — hero intro */
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      on('[data-nav]', (e) => tl.from(e, { y: -60, opacity: 0, duration: 0.9 }, 0));
      on('[data-pill]', (e) => tl.from(e, { opacity: 0, y: 14, duration: 0.8 }, 0.15));
      on('[data-hero] .tx-in', (e) => tl.from(e, { yPercent: 115, duration: 1.15, stagger: 0.13 }, 0.25));
      on('[data-hl]', (e) =>
        tl.from(e, { scaleX: 0, transformOrigin: 'left center', duration: 0.9, ease: 'power3.inOut' }, 1.0)
      );
      on('[data-hero-fade]', (e) => tl.from(e, { opacity: 0, y: 24, duration: 0.9, stagger: 0.1 }, 0.7));
      on('[data-photo]', (e) =>
        tl.from(e, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'power3.inOut' }, 0.2)
      );
      on('[data-sticker]', (e) =>
        tl.from(e, { scale: 0, rotation: -25, opacity: 0, duration: 0.9, ease: 'back.out(1.8)', stagger: 0.2 }, 1.1)
      );

      /* 2 — floating stickers + slow spinning star */
      q('[data-bob]').forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? -12 : 12, duration: 2.2 + i * 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      });
      on('[data-spin]', (e) => gsap.to(e, { rotation: 360, duration: 18, ease: 'none', repeat: -1 }));

      /* 3 — hero photo parallax */
      on('[data-hero-img]', (e) =>
        gsap.fromTo(
          e,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: '[data-hero-section]', start: 'top top', end: 'bottom top', scrub: true },
          }
        )
      );

      /* 4 — nav hides on scroll down */
      on('[data-nav]', (e) => {
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            const hide = self.direction === 1 && self.scroll() > 160;
            gsap.to(e, { yPercent: hide ? -160 : 0, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
          },
        });
      });

      /* 5 — marquee, faster when you scroll fast */
      on('[data-marquee]', (e) => {
        const loop = gsap.to(e, { xPercent: -50, duration: 36, ease: 'none', repeat: -1 });
        ScrollTrigger.create({
          onUpdate: (self) => {
            const v = Math.min(Math.abs(self.getVelocity()) / 250, 8);
            gsap.to(loop, {
              timeScale: 1 + v,
              duration: 0.25,
              overwrite: true,
              onComplete: () => {
                gsap.to(loop, { timeScale: 1, duration: 1.2 });
              },
            });
          },
        });
      });

      /* 6 — headline reveals */
      q('[data-title]').forEach((el) => {
        const lines = el.querySelectorAll('.tx-in');
        if (!lines.length) return;
        gsap.from(lines, {
          yPercent: 115,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      /* 7 — pop-ins (subject cards, perks, steps, timetable) */
      on('[data-pop]', (els) => {
        ScrollTrigger.batch(els as HTMLElement[], {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              opacity: 0,
              y: 60,
              scale: 0.94,
              duration: 1,
              ease: 'power3.out',
              stagger: 0.1,
              clearProps: 'opacity,transform',
            }),
        });
      });

      /* 8 — "how it works" line draws as you scroll */
      on('[data-line]', (e) =>
        gsap.fromTo(
          e,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            transformOrigin: 'left center',
            scrollTrigger: { trigger: '[data-steps]', start: 'top 75%', end: 'bottom 60%', scrub: true },
          }
        )
      );

      /* 9 — image frames + parallax */
      q('[data-clip]').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.3,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });
      q('[data-parallax]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });

      /* 10 — count-up stats */
      q('[data-count]').forEach((node) => {
        const el = node as HTMLElement;
        const end = parseFloat(el.dataset.count || '0');
        const suffix = el.dataset.suffix || '';
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = Math.round(o.v) + suffix;
          },
        });
      });

      /* 11 — contact block scales in */
      on('[data-band]', (e) =>
        gsap.from(e, {
          scale: 0.92,
          ease: 'none',
          scrollTrigger: { trigger: e[0], start: 'top 95%', end: 'top 40%', scrub: true },
        })
      );
    });

    /* desktop only: subject cards tilt toward the cursor */
    mm.add(HOVER, () => {
      const cleanups: Array<() => void> = [];
      q('[data-magnetic]').forEach((node) => {
        const el = node as HTMLElement;
        const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
        const move = (ev: MouseEvent) => {
          const r = el.getBoundingClientRect();
          xTo((ev.clientX - (r.left + r.width / 2)) * 0.3);
          yTo((ev.clientY - (r.top + r.height / 2)) * 0.3);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener('mousemove', move);
        el.addEventListener('mouseleave', leave);
        cleanups.push(() => {
          el.removeEventListener('mousemove', move);
          el.removeEventListener('mouseleave', leave);
        });
      });
      return () => cleanups.forEach((c) => c());
    });

    void DESKTOP;

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      mm.revert();
    };
  }, [businessName, services.length, hourEntries.length, gallery.length]);

  return (
    <div
      ref={rootRef}
      className="tx min-h-screen overflow-x-clip bg-white text-[#0F1B3D] selection:bg-[#FFE14D]"
      style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Manrope:wght@400;500;600;700&display=swap');

        .tx { -webkit-font-smoothing: antialiased; }
        .tx-display { font-family: 'Sora', system-ui, sans-serif; }
        .tx-mask { display: block; overflow: hidden; padding-bottom: .16em; margin-bottom: -.16em; }
        .tx-in { display: block; will-change: transform; }

        .tx-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: .5rem;
          padding: .95rem 1.7rem; border-radius: 999px; font-size: .9rem; font-weight: 600;
          border: 1px solid transparent; cursor: pointer; white-space: nowrap;
          transition: background-color .3s ease, color .3s ease, border-color .3s ease, transform .3s ease;
        }
        .tx-btn-sm { padding: .62rem 1.2rem; font-size: .82rem; }
        .tx-btn-blue { background: #3355FF; color: #fff; }
        .tx-btn-blue:hover { background: #0F1B3D; }
        .tx-btn-line { border-color: rgba(15,27,61,.2); color: #0F1B3D; background: transparent; }
        .tx-btn-line:hover { background: #0F1B3D; color: #fff; border-color: #0F1B3D; }
        .tx-btn-white { background: #fff; color: #0F1B3D; }
        .tx-btn-white:hover { background: #FFE14D; }
        .tx-btn-line-w { border-color: rgba(255,255,255,.5); color: #fff; background: transparent; }
        .tx-btn-line-w:hover { background: #fff; color: #0F1B3D; border-color: #fff; }
        .tx button:focus-visible { outline: 2px solid #3355FF; outline-offset: 3px; }

        .tx-card { transition: transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s ease, border-color .3s ease; }
        .tx-card:hover { transform: translateY(-8px); box-shadow: 0 28px 44px -28px rgba(51,85,255,.45); border-color: #3355FF; }
      `}</style>

      {/* ───────── NAV ───────── */}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <header
          data-nav
          className="pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border border-[#0F1B3D]/10 bg-white/80 py-2.5 pl-6 pr-2.5 shadow-[0_8px_30px_-12px_rgba(15,27,61,0.2)] backdrop-blur-xl"
        >
          <div className="tx-display truncate text-[1.15rem] font-semibold leading-none">{businessName}</div>
          <nav className="hidden items-center gap-8 text-[0.88rem] font-medium text-[#0F1B3D]/70 md:flex">
            {services.length > 0 && (
              <button className="transition-colors hover:text-[#3355FF]" onClick={() => scrollToId('tx-subjects')}>
                Subjects
              </button>
            )}
            <button className="transition-colors hover:text-[#3355FF]" onClick={() => scrollToId('tx-how')}>
              How it works
            </button>
            {hourEntries.length > 0 && (
              <button className="transition-colors hover:text-[#3355FF]" onClick={() => scrollToId('tx-timings')}>
                Timings
              </button>
            )}
            <button className="transition-colors hover:text-[#3355FF]" onClick={() => scrollToId('tx-contact')}>
              Contact
            </button>
          </nav>
          {primaryAction ? (
            <button onClick={() => handleContactClick(primaryAction)} className="tx-btn tx-btn-sm tx-btn-blue">
              Free demo class
            </button>
          ) : (
            <span />
          )}
        </header>
      </div>

      {/* ───────── HERO ───────── */}
      <section data-hero-section className="relative overflow-hidden bg-[#EEF2FF] px-5 pb-24 pt-32 sm:px-8 lg:px-14 lg:pb-32 lg:pt-40">
        <div className="mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p
              data-pill
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#0F1B3D]/10 bg-white px-4 py-2 text-[0.85rem] font-medium"
            >
              <span className="h-2 w-2 rounded-full bg-[#19C37D]" />
              Professional tutoring &amp; mentorship
            </p>

            <h1
              data-hero
              className="tx-display text-[clamp(2.8rem,6.6vw,6.2rem)] font-semibold leading-[1] tracking-[-0.035em]"
            >
              <Mask>Learn it. Understand it.</Mask>
              <Mask>
                <span className="relative inline-block">
                  <span data-hl className="absolute inset-x-[-0.08em] bottom-[0.06em] -z-0 h-[0.42em] bg-[#FFE14D]" />
                  <span className="relative">Ace it.</span>
                </span>
              </Mask>
            </h1>

            {tagline && (
              <p data-hero-fade className="mt-7 max-w-[40ch] text-[1.2rem] font-semibold leading-snug">
                {tagline}
              </p>
            )}
            {description && (
              <p data-hero-fade className="mt-4 max-w-[48ch] text-[1.08rem] leading-[1.7] text-[#0F1B3D]/70">
                {description}
              </p>
            )}

            {hasBookingButtons && (
              <div data-hero-fade className="mt-10 flex flex-wrap gap-3">
                {contact?.whatsapp && (
                  <button onClick={() => handleContactClick('whatsapp')} data-magnetic className="tx-btn tx-btn-blue">
                    Book a free demo
                  </button>
                )}
                {contact?.phone && (
                  <button onClick={() => handleContactClick('phone')} data-magnetic className="tx-btn tx-btn-line">
                    Call us
                  </button>
                )}
              </div>
            )}

            {(!gallery || gallery.length === 0) && (
              <dl data-hero-fade className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-[#0F1B3D]/10 pt-7">
                {[
                  ['500', '+', 'Students taught'],
                  ['6', '+', 'Years teaching'],
                  ['95', '%', 'Score improvement'],
                ].map(([n, s, l]) => (
                  <div key={l}>
                    <dt data-count={n} data-suffix={s} className="tx-display text-[2.2rem] font-semibold leading-none">
                      {n}
                      {s}
                    </dt>
                    <dd className="mt-2 text-[0.8rem] leading-snug text-[#0F1B3D]/60">{l}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* photo collage */}
          <div className="relative mx-auto w-full max-w-[560px] lg:col-span-6">
            <div
              data-photo
              className={`relative aspect-[4/5] w-full overflow-hidden rounded-[40px] shadow-[0_40px_80px_-30px_rgba(51,85,255,0.5)] ${
                isSvg(displayGallery[0].url) ? 'bg-white' : 'bg-[#DCE4FF]'
              }`}
            >
              <img
                data-hero-img
                src={displayGallery[0].url}
                alt={`${businessName} — tutor`}
                className={`absolute inset-x-0 -top-[8%] h-[116%] w-full ${
                  isSvg(displayGallery[0].url) ? 'object-contain p-10' : 'object-cover'
                }`}
              />
            </div>

            <div data-sticker className="absolute -left-4 top-10 z-10 sm:-left-10">
              <div data-bob className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-[0.85rem] font-semibold shadow-[0_16px_40px_-16px_rgba(15,27,61,0.4)]">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#19C37D] text-white">
                  <Check />
                </span>
                Free demo class
              </div>
            </div>
            <div data-sticker className="absolute -right-3 bottom-16 z-10 sm:-right-8">
              <div data-bob className="flex items-center gap-2.5 rounded-2xl bg-[#FFE14D] px-4 py-3 text-[0.85rem] font-semibold shadow-[0_16px_40px_-16px_rgba(15,27,61,0.4)]">
                Doubts solved anytime
              </div>
            </div>
            <div data-sticker className="absolute -top-6 right-8 z-10 hidden sm:block">
              <div data-spin>
                <Star fill="#3355FF" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── MARQUEE ───────── */}
      <div className="overflow-hidden bg-[#3355FF] py-4 text-white md:py-5" aria-hidden="true">
        <div data-marquee className="flex w-max whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 md:gap-12 md:pr-12">
              <span className="tx-display text-[1.8rem] font-semibold tracking-[-0.02em] md:text-[2.6rem]">{item}</span>
              <Star />
            </span>
          ))}
        </div>
      </div>

      {/* ───────── SUBJECTS ───────── */}
      {services.length > 0 && (
        <section id="tx-subjects" className="scroll-mt-4 px-5 py-20 sm:px-8 lg:px-14 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6 lg:mb-20">
              <h2
                data-title
                className="tx-display text-[clamp(2.6rem,6vw,5.4rem)] font-semibold leading-[1] tracking-[-0.035em]"
              >
                <Mask>Subjects &amp; courses</Mask>
              </h2>
              <p className="max-w-[34ch] text-[1rem] leading-[1.6] text-[#0F1B3D]/65">
                Pick what you need help with. Message us to fix your first class.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <article
                  key={index}
                  data-pop
                  className="tx-card flex min-h-[300px] flex-col justify-between rounded-[28px] border border-[#0F1B3D]/10 bg-white p-7 md:p-8"
                >
                  <div>
                    <span
                      className="tx-display mb-6 grid h-12 w-12 place-items-center rounded-2xl text-[1.3rem] font-semibold"
                      style={{ background: BADGES[index % 4], color: BADGE_TEXT[index % 4] }}
                    >
                      {service.name?.trim().charAt(0).toUpperCase() || '•'}
                    </span>
                    <h3 className="tx-display text-[1.5rem] font-semibold leading-tight tracking-[-0.02em]">
                      {service.name}
                    </h3>
                    {service.description && (
                      <p className="mt-3 text-[0.95rem] leading-[1.65] text-[#0F1B3D]/65">{service.description}</p>
                    )}
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#0F1B3D]/10 pt-5">
                    <div>
                      {service.price && (
                        <div className="tx-display text-[1.6rem] font-semibold leading-none">{service.price}</div>
                      )}
                      {service.duration && (
                        <div className="mt-1.5 text-[0.8rem] text-[#0F1B3D]/60">{service.duration}</div>
                      )}
                    </div>
                    {primaryAction && (
                      <button
                        onClick={() => handleContactClick(primaryAction)}
                        className="tx-btn tx-btn-sm tx-btn-line"
                      >
                        Enquire
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────── HOW IT WORKS ───────── */}
      <section id="tx-how" className="scroll-mt-4 bg-[#0F1B3D] px-5 py-20 text-white sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <h2
            data-title
            className="tx-display mb-16 text-[clamp(2.6rem,6vw,5.4rem)] font-semibold leading-[1] tracking-[-0.035em] lg:mb-24"
          >
            <Mask>How it works</Mask>
          </h2>

          <div data-steps className="relative grid gap-10 lg:grid-cols-3 lg:gap-8">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-white/15 lg:block" />
            <div data-line className="absolute left-0 right-0 top-7 hidden h-px bg-[#FFE14D] lg:block" />
            {STEPS.map((s, i) => (
              <div key={i} data-pop className="relative">
                <div className="tx-display relative z-10 mb-8 grid h-14 w-14 place-items-center rounded-full bg-[#FFE14D] text-[1.3rem] font-bold text-[#0F1B3D]">
                  {i + 1}
                </div>
                <h3 className="tx-display text-[1.6rem] font-semibold tracking-[-0.02em]">{s.t}</h3>
                <p className="mt-3 max-w-[36ch] text-[1rem] leading-[1.7] text-white/65">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── APPROACH ───────── */}
      <section className="px-5 py-20 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2 lg:gap-24">
          {displayGallery.length > 1 && (
            <div
              data-clip
              className={`relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-[40px] ${
                isSvg(displayGallery[1].url) ? 'bg-[#EEF2FF]' : 'bg-[#DCE4FF]'
              }`}
            >
              <img
                data-parallax
                src={displayGallery[1].url}
                alt="Learning approach"
                className={`absolute inset-x-0 -top-[10%] h-[120%] w-full ${
                  isSvg(displayGallery[1].url) ? 'object-contain p-8' : 'object-cover'
                }`}
              />
            </div>
          )}

          <div>
            <h2
              data-title
              className="tx-display text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1] tracking-[-0.035em]"
            >
              <Mask>A personalised approach</Mask>
              <Mask>to learning.</Mask>
            </h2>
            <p className="mt-7 max-w-[50ch] text-[1.05rem] leading-[1.75] text-[#0F1B3D]/70">
              Education is not a one-size-fits-all journey. My philosophy is built around understanding each
              student&apos;s unique learning style and crafting a curriculum that fosters true comprehension, rather
              than just rote memorization.
            </p>
            <ul className="mt-9 space-y-4">
              {[
                'Customized lesson plans for every student',
                'Focus on core concepts and practical application',
                'Flexible scheduling to fit your busy life',
                'Continuous feedback and progress tracking',
              ].map((item, i) => (
                <li key={i} data-pop className="flex items-start gap-4">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#3355FF] text-white">
                    <Check />
                  </span>
                  <span className="text-[1.02rem] font-medium leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── TIMINGS ───────── */}
      {hourEntries.length > 0 && (
        <section id="tx-timings" className="scroll-mt-4 bg-[#EEF2FF] px-5 py-20 sm:px-8 lg:px-14 lg:py-32">
          <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-7">
              <h2
                data-title
                className="tx-display mb-10 text-[clamp(2.6rem,6vw,5.4rem)] font-semibold leading-[1] tracking-[-0.035em]"
              >
                <Mask>Class timings</Mask>
              </h2>
              <div data-pop className="rounded-[32px] bg-white p-6 md:p-10">
                {hourEntries.map(([day, hours]) => (
                  <div
                    key={day}
                    className="flex items-center justify-between gap-4 border-b border-[#0F1B3D]/10 py-4 last:border-b-0"
                  >
                    <span
                      className={`flex items-center gap-3 font-medium capitalize ${
                        isToday(day) ? 'text-[#3355FF]' : 'text-[#0F1B3D]/70'
                      }`}
                    >
                      {day}
                      {isToday(day) && (
                        <span className="rounded-full bg-[#3355FF] px-2.5 py-0.5 text-[0.7rem] font-semibold normal-case text-white">
                          Today
                        </span>
                      )}
                    </span>
                    {hours?.toLowerCase() === 'closed' ? (
                      <span className="text-[0.95rem] text-[#0F1B3D]/35">No classes</span>
                    ) : (
                      <span className={`tx-display text-[1.1rem] font-semibold ${isToday(day) ? 'text-[#3355FF]' : ''}`}>
                        {hours}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {displayGallery.length > 2 && (
              <div className="hidden lg:col-span-5 lg:block">
                <div
                  data-clip
                  className={`relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[40px] ${
                    isSvg(displayGallery[2].url) ? 'bg-white' : 'bg-[#DCE4FF]'
                  }`}
                >
                  <img
                    data-parallax
                    src={displayGallery[2].url}
                    alt={`${businessName} — class`}
                    className={`absolute inset-x-0 -top-[10%] h-[120%] w-full ${
                      isSvg(displayGallery[2].url) ? 'object-contain p-8' : 'object-cover'
                    }`}
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ───────── EXTRA GALLERY ───────── */}
      {extraGallery.length > 0 && (
        <section className="px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
          <div className="mx-auto max-w-[1400px]">
            <h2
              data-title
              className="tx-display mb-10 text-[clamp(2.6rem,6vw,5.4rem)] font-semibold leading-[1] tracking-[-0.035em]"
            >
              <Mask>Gallery</Mask>
            </h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {extraGallery.map((img, i) => (
                <div
                  key={i}
                  data-clip
                  className={`relative aspect-[4/3] overflow-hidden rounded-[24px] ${
                    isSvg(img.url) ? 'bg-[#EEF2FF]' : 'bg-[#DCE4FF]'
                  }`}
                >
                  <img
                    data-parallax
                    src={img.url}
                    alt={`${businessName} gallery ${i + 1}`}
                    className={`absolute inset-x-0 -top-[10%] h-[120%] w-full ${
                      isSvg(img.url) ? 'object-contain p-6' : 'object-cover'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────── CONTACT ───────── */}
      <section id="tx-contact" className="scroll-mt-4 px-5 pb-28 pt-10 sm:px-8 lg:px-14 lg:pb-32">
        <div
          data-band
          className="mx-auto max-w-[1400px] rounded-[48px] bg-[#3355FF] px-7 py-16 text-white md:px-16 md:py-24"
        >
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_340px]">
          <div>
          <h2
            data-title
            className="tx-display max-w-[14ch] text-[clamp(2.8rem,7vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.04em]"
          >
            <Mask>Ready for your</Mask>
            <Mask>free demo class?</Mask>
          </h2>

          <div className="mt-10 flex flex-wrap gap-3">
            {contact?.whatsapp && (
              <button onClick={() => handleContactClick('whatsapp')} data-magnetic className="tx-btn tx-btn-white">
                Book on WhatsApp
              </button>
            )}
            {contact?.phone && (
              <button onClick={() => handleContactClick('phone')} data-magnetic className="tx-btn tx-btn-line-w">
                Call {contact.phone}
              </button>
            )}
            {contact?.email && (
              <button onClick={() => handleContactClick('email')} data-magnetic className="tx-btn tx-btn-line-w">
                Email us
              </button>
            )}
          </div>

          {(contact?.address || hasSocial) && (
            <div className="mt-14 grid gap-8 border-t border-white/20 pt-8 md:grid-cols-2">
              {contact?.address && (
                <div>
                  <div className="mb-2 text-[0.85rem] text-white/65">Find us</div>
                  <div className="tx-display text-[1.3rem] font-semibold leading-snug">{contact.address}</div>
                  {contact?.googleMapsLink && (
                    <button
                      onClick={() => window.open(contact.googleMapsLink, '_blank')}
                      className="tx-btn tx-btn-sm tx-btn-line-w mt-5"
                    >
                      Get directions
                    </button>
                  )}
                </div>
              )}
              {hasSocial && (
                <div>
                  <div className="mb-3 text-[0.85rem] text-white/65">Follow along</div>
                  <div className="flex flex-wrap gap-3">
                    {contact?.socialLinks?.instagram && (
                      <button onClick={() => handleSocialClick('instagram')} className="tx-btn tx-btn-sm tx-btn-line-w">
                        Instagram
                      </button>
                    )}
                    {contact?.socialLinks?.facebook && (
                      <button onClick={() => handleSocialClick('facebook')} className="tx-btn tx-btn-sm tx-btn-line-w">
                        Facebook
                      </button>
                    )}
                    {contact?.socialLinks?.linkedin && (
                      <button onClick={() => handleSocialClick('linkedin')} className="tx-btn tx-btn-sm tx-btn-line-w">
                        LinkedIn
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
          </div>
          {displayGallery.length > 3 && (
            <div className="hidden lg:block">
              <div
                data-rot="5"
                className="rounded-[28px] bg-white p-3 shadow-[0_30px_60px_-24px_rgba(15,27,61,0.6)]"
              >
                <div
                  className={`relative aspect-[4/5] overflow-hidden rounded-[20px] ${
                    isSvg(displayGallery[3].url) ? 'bg-[#EEF2FF]' : 'bg-[#DCE4FF]'
                  }`}
                >
                  <img
                    src={displayGallery[3].url}
                    alt="Tutoring snapshot"
                    className={`h-full w-full ${isSvg(displayGallery[3].url) ? 'object-contain p-6' : 'object-cover'}`}
                  />
                </div>
              </div>
            </div>
          )}
          </div>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer className="border-t border-[#0F1B3D]/10 px-5 pb-28 pt-8 sm:px-8 md:pb-10 lg:px-14">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 text-[0.85rem] text-[#0F1B3D]/60">
          <span className="tx-display text-[1.05rem] font-semibold text-[#0F1B3D]">{businessName}</span>
          <span>
            © {new Date().getFullYear()} {businessName}. All rights reserved.
          </span>
        </div>
      </footer>

      {/* ───────── MOBILE BOOKING BAR ───────── */}
      {hasBookingButtons && (
        <div className="fixed inset-x-4 bottom-4 z-40 flex gap-2 rounded-full border border-[#0F1B3D]/10 bg-white/90 p-2 shadow-[0_10px_30px_-10px_rgba(15,27,61,0.35)] backdrop-blur-xl md:hidden">
          {contact?.phone && (
            <button onClick={() => handleContactClick('phone')} className="tx-btn tx-btn-line flex-1">
              Call us
            </button>
          )}
          {contact?.whatsapp && (
            <button onClick={() => handleContactClick('whatsapp')} className="tx-btn tx-btn-blue flex-1">
              Free demo
            </button>
          )}
        </div>
      )}
    </div>
  );
}