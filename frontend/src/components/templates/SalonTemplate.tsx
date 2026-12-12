'use client';

/**
 * SalonTemplate v3 — light theme
 * Install once:  npm i gsap
 * Same props + same Business fields. No other dependencies.
 *
 * Animations ALWAYS run by default. If you want to honour the visitor's OS
 * "reduce motion" setting, flip RESPECT_REDUCED_MOTION to true.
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

interface SalonTemplateProps {
  business: Business;
}

/* ───────── palette ─────────
   ink   #17352C (deep green)   bg    #FBFAF8 (soft white)
   sage  #DCE9E0 / #EAF1EC      blush #F7E1DB
   berry #B8456B (small accents)
*/

const Mask = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <span className={`sx-mask ${className}`}>
    <span className="sx-in">{children}</span>
  </span>
);

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M5 13L13 5M13 5H6M13 5V12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Spark = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" className="shrink-0">
    <path d="M14 0c.9 8.3 5.7 13.1 14 14-8.3.9-13.1 5.7-14 14-.9-8.3-5.7-13.1-14-14C8.3 13.1 13.1 8.3 14 0z" fill="#F7E1DB" />
  </svg>
);

type Tone = 'white' | 'sage' | 'ink' | 'blush';
const toneClass: Record<Tone, string> = {
  white: 'bg-white text-[#17352C] border border-[#17352C]/10',
  sage: 'bg-[#DCE9E0] text-[#17352C]',
  ink: 'bg-[#17352C] text-[#FBFAF8]',
  blush: 'bg-[#F7E1DB] text-[#17352C]',
};

const Tile = ({
  label,
  value,
  tone,
  onClick,
  cta,
}: {
  label: string;
  value: string;
  tone: Tone;
  onClick?: () => void;
  cta?: string;
}) => {
  const inner = (
    <>
      <div className="flex w-full items-start justify-between gap-4">
        <span className="text-[0.85rem] opacity-70">{label}</span>
        {onClick && (
          <span className="sx-tile-arrow grid h-10 w-10 shrink-0 place-items-center rounded-full border border-current/20">
            <Arrow />
          </span>
        )}
      </div>
      <div className="mt-10 w-full">
        <div className="font-display break-words text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[1.8rem]">
          {value}
        </div>
        {cta && <div className="mt-2 text-[0.85rem] opacity-70">{cta}</div>}
      </div>
    </>
  );
  const base = `sx-tile flex min-h-[210px] flex-col justify-between rounded-[28px] p-7 text-left ${toneClass[tone]}`;
  return onClick ? (
    <button data-tile onClick={onClick} className={`${base} cursor-pointer`}>
      {inner}
    </button>
  ) : (
    <div data-tile className={base}>
      {inner}
    </div>
  );
};

const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const CARD_TONES = [
  { bg: '#FFFFFF', fg: '#17352C', sub: 'rgba(23,53,44,.68)' },
  { bg: '#F7E1DB', fg: '#17352C', sub: 'rgba(23,53,44,.68)' },
  { bg: '#17352C', fg: '#FBFAF8', sub: 'rgba(251,250,248,.7)' },
  { bg: '#C9DECF', fg: '#17352C', sub: 'rgba(23,53,44,.68)' },
];

export default function SalonTemplate({ business }: SalonTemplateProps) {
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

  /* ───────── handlers (unchanged behaviour) ───────── */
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

  const defaultGallery = [{ url: '/salon1.svg' }, { url: '/salon2.svg' }, { url: '/salon3.svg' }];
  const displayGallery = [...gallery, ...defaultGallery.slice(gallery.length)].slice(
    0,
    Math.max(gallery.length, 3)
  );
  const extraGallery = displayGallery.slice(3);
  const isSvg = (url: string) => url.endsWith('.svg');

  const marqueeItems = [
    businessName,
    'Expert Stylists',
    'Book Today',
    'Award Winning',
    'Premium Products',
    'Personal Service',
  ];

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
  const contactTileCount =
    (contact?.phone ? 1 : 0) +
    (contact?.whatsapp ? 1 : 0) +
    (contact?.email ? 1 : 0) +
    (contact?.address ? 1 : 0) +
    (hasSocial ? 1 : 0);

  const wordmarkSize = Math.min(17, 188 / Math.max(businessName.length, 8));
  const footerSize = Math.min(17, 176 / Math.max(businessName.length, 8));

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

    /* base layout state (always applied) */
    mm.add('(min-width: 0px)', () => {
      q('[data-rot]').forEach((el) => {
        gsap.set(el, { rotation: parseFloat((el as HTMLElement).dataset.rot || '0') });
      });
    });

    mm.add(MOTION, () => {
      /* 1 — load curtain, then hero intro */
      const master = gsap.timeline();
      const curtain = q('[data-curtain]')[0];
      if (curtain) {
        gsap.set(curtain, { display: 'flex' });
        gsap
          .timeline({ defaults: { ease: 'power4.out' } })
          .from('[data-curtain-text]', { yPercent: 120, duration: 0.9 }, 0)
          .to('[data-curtain-text]', { yPercent: -120, duration: 0.6, ease: 'power4.in' }, '+=0.35')
          .to(curtain, { yPercent: -100, duration: 1, ease: 'power4.inOut' }, '-=0.15')
          .set(curtain, { display: 'none' });
        master.add(gsap.timeline().to({}, { duration: 1.75 }));
        gsap.delayedCall(6, () => gsap.set(curtain, { display: 'none' }));
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      on('[data-pill]', (e) => tl.from(e, { opacity: 0, y: 14, duration: 0.8 }, 0));
      on('[data-hero] .sx-ch', (e) =>
        tl.from(e, { yPercent: 115, duration: 1.25, stagger: 0.035 }, 0.1)
      );
      on('[data-card]', (e) =>
        tl.from(e, { y: 180, opacity: 0, rotation: 0, scale: 0.88, duration: 1.4, stagger: 0.14 }, 0.45)
      );
      on('[data-hero-fade]', (e) =>
        tl.from(e, { opacity: 0, y: 24, duration: 0.9, stagger: 0.1 }, 0.8)
      );
      on('[data-nav]', (e) => tl.from(e, { yPercent: -120, opacity: 0, duration: 0.9 }, 0.3));
      master.add(tl, curtain ? 1.2 : 0);

      /* 2 — hero cards drift apart while scrolling */
      q('[data-card]').forEach((el) => {
        const speed = parseFloat((el as HTMLElement).dataset.speed || '0');
        gsap.to(el, {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero-section]', start: 'top top', end: 'bottom top', scrub: true },
        });
      });

      /* 3 — nav hides on scroll down */
      on('[data-nav]', (e) => {
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            const hide = self.direction === 1 && self.scroll() > 160;
            gsap.to(e, { yPercent: hide ? -140 : 0, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
          },
        });
      });

      /* 4 — marquee that speeds up with scroll velocity */
      on('[data-marquee]', (e) => {
        const loop = gsap.to(e, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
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

      /* 5 — headline reveals */
      q('[data-title]').forEach((el) => {
        const lines = el.querySelectorAll('.sx-in');
        if (!lines.length) return;
        gsap.from(lines, {
          yPercent: 115,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      /* 6 — bento tiles pop in */
      on('[data-tile], [data-bento]', (els) => {
        ScrollTrigger.batch(els as HTMLElement[], {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              opacity: 0,
              y: 60,
              scale: 0.92,
              duration: 1,
              ease: 'power3.out',
              stagger: 0.09,
              clearProps: 'opacity,transform',
            }),
        });
      });

      /* 7 — gallery frames + parallax */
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

      /* 8 — count-up stats */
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

      /* 9 — footer wordmark rises */
      on('[data-foot]', (e) =>
        gsap.from(e, {
          yPercent: 35,
          ease: 'none',
          scrollTrigger: { trigger: e[0].parentElement || e[0], start: 'top bottom', end: 'bottom bottom', scrub: true },
        })
      );
    });

    /* pinned horizontal services — desktop */
    mm.add(DESKTOP, () => {
      const section = q('[data-hs]')[0] as HTMLElement | undefined;
      const track = q('[data-track]')[0] as HTMLElement | undefined;
      const rail = q('[data-rail]')[0] as HTMLElement | undefined;
      if (!section || !track || !rail) return;
      const dist = () => Math.max(0, rail.scrollWidth - window.innerWidth);
      if (dist() < 40) return;

      gsap.set(track, { overflowX: 'hidden' });
      gsap.to(rail, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => '+=' + dist(),
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      on('[data-progress]', (e) =>
        gsap.fromTo(
          e,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => '+=' + dist(),
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        )
      );
    });

    /* magnetic buttons — mouse devices */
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

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      mm.revert();
    };
  }, [businessName, services.length, hourEntries.length, gallery.length, contactTileCount]);

  return (
    <div
      ref={rootRef}
      className="sx min-h-screen overflow-x-clip bg-[#FBFAF8] text-[#17352C]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=DM+Sans:wght@400;500;600&display=swap');

        .sx { -webkit-font-smoothing: antialiased; }
        .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
        .sx-mask { display: block; overflow: hidden; padding-bottom: .14em; margin-bottom: -.14em; }
        .sx-in { display: block; will-change: transform; }
        .sx-ch { display: inline-block; will-change: transform; }

        .sx-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: .5rem;
          padding: .95rem 1.7rem; border-radius: 999px; font-size: .88rem; font-weight: 500;
          border: 1px solid transparent; cursor: pointer; white-space: nowrap;
          transition: background-color .3s ease, color .3s ease, border-color .3s ease;
        }
        .sx-btn-sm { padding: .62rem 1.2rem; font-size: .8rem; }
        .sx-btn-ink { background: #17352C; color: #FBFAF8; }
        .sx-btn-ink:hover { background: #B8456B; }
        .sx-btn-line { border-color: rgba(23,53,44,.25); color: #17352C; background: transparent; }
        .sx-btn-line:hover { background: #17352C; color: #FBFAF8; border-color: #17352C; }
        .sx button:focus-visible, .sx-btn:focus-visible { outline: 2px solid #B8456B; outline-offset: 3px; }

        .sx-tile { transition: transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s ease; }
        button.sx-tile:hover { transform: translateY(-6px); box-shadow: 0 24px 40px -24px rgba(23,53,44,.35); }
        .sx-tile-arrow { transition: background-color .3s ease, color .3s ease, transform .45s cubic-bezier(.2,.8,.2,1); }
        button.sx-tile:hover .sx-tile-arrow { background: #B8456B; color: #fff; border-color: #B8456B; transform: rotate(45deg); }

        .sx-rail::-webkit-scrollbar { display: none; }
        .sx-rail { scrollbar-width: none; }
      `}</style>

      {/* ───────── LOAD CURTAIN (shown only while GSAP runs) ───────── */}
      <div
        data-curtain
        aria-hidden="true"
        className="fixed inset-0 z-[100] hidden items-center justify-center bg-[#17352C]"
      >
        <div className="overflow-hidden px-6 pb-3">
          <div
            data-curtain-text
            className="font-display text-center text-[clamp(2.2rem,7vw,5.5rem)] font-semibold tracking-[-0.04em] text-[#F7E1DB]"
          >
            {businessName}
          </div>
        </div>
      </div>

      {/* ───────── NAV ───────── */}
      <header
        data-nav
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-[#17352C]/10 bg-[#FBFAF8]/80 px-5 py-4 backdrop-blur-md sm:px-8 lg:px-14"
      >
        <div className="font-display truncate text-[1.2rem] font-semibold tracking-[-0.02em]">
          {businessName}
        </div>
        <nav className="hidden items-center gap-9 text-[0.88rem] text-[#17352C]/75 md:flex">
          {services.length > 0 && (
            <button className="transition-colors hover:text-[#B8456B]" onClick={() => scrollToId('salon-services')}>
              Services
            </button>
          )}
          {hourEntries.length > 0 && (
            <button className="transition-colors hover:text-[#B8456B]" onClick={() => scrollToId('salon-visit')}>
              Hours
            </button>
          )}
          <button className="transition-colors hover:text-[#B8456B]" onClick={() => scrollToId('salon-visit')}>
            Contact
          </button>
        </nav>
        {primaryAction ? (
          <button onClick={() => handleContactClick(primaryAction)} className="sx-btn sx-btn-sm sx-btn-ink">
            Book now
          </button>
        ) : (
          <span />
        )}
      </header>

      {/* ───────── HERO ───────── */}
      <section data-hero-section className="relative px-5 pb-28 pt-28 sm:px-8 lg:px-14 lg:pt-32">
        <div className="mx-auto max-w-[1500px]">
          <p
            data-pill
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#17352C]/15 bg-white px-4 py-2 text-[0.85rem]"
          >
            <span className="h-2 w-2 rounded-full bg-[#B8456B]" />
            {tagline || 'Award-winning salon'}
          </p>

          <h1
            data-hero
            aria-label={businessName}
            className="font-display whitespace-nowrap font-semibold leading-[0.9] tracking-[-0.05em]"
            style={{ fontSize: `${wordmarkSize}vw` }}
          >
            <span className="sx-mask" aria-hidden="true">
              {Array.from(businessName).map((c, i) => (
                <span key={i} className="sx-ch">
                  {c === ' ' ? '\u00A0' : c}
                </span>
              ))}
            </span>
          </h1>

          <div className="mt-10 grid items-start gap-14 lg:mt-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5 lg:pt-6">
              <h2
                data-hero-fade
                className="font-display max-w-[16ch] text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
              >
                Where beauty becomes art.
              </h2>
              {description && (
                <p data-hero-fade className="mt-6 max-w-[44ch] text-[1.05rem] leading-[1.7] text-[#17352C]/70">
                  {description}
                </p>
              )}
              {hasBookingButtons && (
                <div data-hero-fade className="mt-9 flex flex-wrap gap-3">
                  {contact?.phone && (
                    <button onClick={() => handleContactClick('phone')} data-magnetic className="sx-btn sx-btn-ink">
                      Book appointment
                    </button>
                  )}
                  {contact?.whatsapp && (
                    <button onClick={() => handleContactClick('whatsapp')} data-magnetic className="sx-btn sx-btn-line">
                      Chat on WhatsApp
                    </button>
                  )}
                </div>
              )}

              {(!gallery || gallery.length === 0) && (
                <dl data-hero-fade className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-[#17352C]/15 pt-7">
                  {[
                    ['500', '+', 'Happy clients'],
                    ['6', '+', 'Years of excellence'],
                    ['12', '', 'Expert stylists'],
                  ].map(([n, s, l]) => (
                    <div key={l}>
                      <dt
                        data-count={n}
                        data-suffix={s}
                        className="font-display text-[2.5rem] font-semibold leading-none tracking-[-0.03em]"
                      >
                        {n}
                        {s}
                      </dt>
                      <dd className="mt-2 text-[0.8rem] leading-snug text-[#17352C]/65">{l}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <div className="relative h-[440px] sm:h-[520px] lg:col-span-7 lg:h-[600px]">
              {displayGallery.slice(0, 3).map((img, i) => {
                const layout = [
                  { cls: 'left-0 top-[12%] w-[46%] z-10', rot: -7, speed: -10 },
                  { cls: 'left-[26%] top-0 w-[50%] z-20', rot: 2, speed: -20 },
                  { cls: 'right-0 top-[18%] w-[44%] z-10', rot: 8, speed: -5 },
                ][i];
                return (
                  <div
                    key={i}
                    data-card
                    data-rot={layout.rot}
                    data-speed={layout.speed}
                    className={`absolute aspect-[3/4] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-20px_rgba(23,53,44,0.35)] ${layout.cls} ${
                      isSvg(img.url) ? 'bg-white' : 'bg-[#DCE9E0]'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={`${businessName} ${i + 1}`}
                      className={`h-full w-full ${isSvg(img.url) ? 'object-contain p-6' : 'object-cover'}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── TILTED MARQUEE ───────── */}
      <div className="relative z-10 -mb-7 -mt-4 overflow-hidden" aria-hidden="true">
        <div className="-ml-[5%] w-[110%] -rotate-2 bg-[#17352C] py-4 text-[#F7E1DB] md:py-5">
          <div data-marquee className="flex w-max whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="flex items-center gap-8 pr-8 md:gap-12 md:pr-12">
                <span className="font-display text-[2rem] font-semibold tracking-[-0.03em] md:text-[3rem]">
                  {item}
                </span>
                <Spark />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ───────── SERVICES (pinned horizontal scroll on desktop) ───────── */}
      {services.length > 0 && (
        <section
          id="salon-services"
          data-hs
          className="bg-[#EAF1EC] pb-20 pt-28 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0"
        >
          <div className="px-5 sm:px-8 lg:px-14">
            <div className="mx-auto flex max-w-[1500px] flex-wrap items-end justify-between gap-6">
              <h2
                data-title
                className="font-display text-[clamp(2.8rem,6.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
              >
                <Mask>Our services</Mask>
              </h2>
              <p className="max-w-[30ch] text-[0.98rem] leading-[1.6] text-[#17352C]/65">
                Pick a treatment, then call or message us to lock in your time.
              </p>
            </div>
            <div className="mx-auto mt-8 hidden h-px max-w-[1500px] bg-[#17352C]/15 lg:block">
              <div data-progress className="h-px origin-left bg-[#B8456B]" />
            </div>
          </div>

          <div data-track className="sx-rail mt-10 overflow-x-auto lg:mt-12">
            <div data-rail className="flex w-max snap-x gap-5 px-5 pb-2 sm:px-8 lg:px-14">
              {services.map((service, index) => {
                const t = CARD_TONES[index % CARD_TONES.length];
                return (
                  <article
                    key={index}
                    className="flex min-h-[400px] w-[82vw] shrink-0 snap-start flex-col justify-between rounded-[32px] p-8 sm:w-[420px] lg:min-h-[52vh] lg:w-[460px] lg:p-10"
                    style={{ background: t.bg, color: t.fg }}
                  >
                    <div>
                      <h3 className="font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[2.4rem]">
                        {service.name}
                      </h3>
                      {service.description && (
                        <p className="mt-5 max-w-[38ch] text-[0.98rem] leading-[1.65]" style={{ color: t.sub }}>
                          {service.description}
                        </p>
                      )}
                    </div>
                    {(service.price || service.duration) && (
                      <div className="mt-10 flex items-end justify-between gap-4">
                        {service.price ? (
                          <span className="font-display text-[2.2rem] font-semibold leading-none tracking-[-0.03em] md:text-[2.8rem]">
                            {service.price}
                          </span>
                        ) : (
                          <span />
                        )}
                        {service.duration && (
                          <span className="rounded-full border px-4 py-1.5 text-[0.82rem]" style={{ borderColor: t.sub }}>
                            {service.duration}
                          </span>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ───────── EXTRA GALLERY (only when more than 3 images) ───────── */}
      {extraGallery.length > 0 && (
        <section className="px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
          <div className="mx-auto max-w-[1500px]">
            <h2
              data-title
              className="font-display mb-10 text-[clamp(2.8rem,6.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
            >
              <Mask>Gallery</Mask>
            </h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {extraGallery.map((img, i) => (
                <div
                  key={i}
                  data-clip
                  className={`relative aspect-[3/4] overflow-hidden rounded-[24px] ${
                    isSvg(img.url) ? 'bg-white' : 'bg-[#DCE9E0]'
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

      {/* ───────── VISIT — BENTO: hours + contact ───────── */}
      <section id="salon-visit" className="scroll-mt-4 px-5 py-20 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1500px]">
          <p className="mb-5 text-[1rem] text-[#17352C]/65">We'd love to hear from you.</p>
          <h2
            data-title
            className="font-display mb-12 text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.05em] lg:mb-16"
          >
            <Mask>Book your visit.</Mask>
          </h2>

          <div className="grid gap-4 lg:grid-cols-12">
            {hourEntries.length > 0 && (
              <div
                data-bento
                className={`rounded-[32px] border border-[#17352C]/10 bg-white p-7 md:p-10 ${
                  contactTileCount > 0 ? 'lg:col-span-5' : 'lg:col-span-12'
                }`}
              >
                <h3 className="font-display mb-8 text-[1.7rem] font-semibold tracking-[-0.03em]">
                  Opening hours
                </h3>
                <div>
                  {hourEntries.map(([day, hours]) => (
                    <div
                      key={day}
                      className="flex items-center justify-between gap-4 border-t border-[#17352C]/10 py-4"
                    >
                      <span
                        className={`flex items-center gap-3 capitalize ${
                          isToday(day) ? 'font-semibold text-[#B8456B]' : 'text-[#17352C]/70'
                        }`}
                      >
                        {day}
                        {isToday(day) && (
                          <span className="rounded-full bg-[#B8456B] px-2.5 py-0.5 text-[0.7rem] font-semibold normal-case text-white">
                            Today
                          </span>
                        )}
                      </span>
                      {hours?.toLowerCase() === 'closed' ? (
                        <span className="text-[0.95rem] text-[#17352C]/35">Closed</span>
                      ) : (
                        <span
                          className={`font-display text-[1.15rem] font-medium tracking-[-0.01em] ${
                            isToday(day) ? 'text-[#B8456B]' : ''
                          }`}
                        >
                          {hours}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {contactTileCount > 0 && (
              <div
                className={`grid auto-rows-fr gap-4 sm:grid-cols-2 ${
                  hourEntries.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12 lg:grid-cols-3'
                }`}
              >
                {contact?.whatsapp && (
                  <Tile
                    label="WhatsApp"
                    value={contact.whatsapp}
                    tone="ink"
                    cta="Chat now"
                    onClick={() => handleContactClick('whatsapp')}
                  />
                )}
                {contact?.phone && (
                  <Tile
                    label="Call us"
                    value={contact.phone}
                    tone="white"
                    cta="Call now"
                    onClick={() => handleContactClick('phone')}
                  />
                )}
                {contact?.email && (
                  <Tile
                    label="Email us"
                    value={contact.email}
                    tone="sage"
                    cta="Send email"
                    onClick={() => handleContactClick('email')}
                  />
                )}
                {contact?.address && (
                  <Tile
                    label="Visit us"
                    value={contact.address}
                    tone="blush"
                    cta={contact?.googleMapsLink ? 'Get directions' : undefined}
                    onClick={
                      contact?.googleMapsLink
                        ? () => window.open(contact.googleMapsLink, '_blank')
                        : undefined
                    }
                  />
                )}
                {hasSocial && (
                  <div
                    data-tile
                    className="sx-tile flex min-h-[210px] flex-col justify-between rounded-[28px] border border-[#17352C]/10 bg-white p-7 sm:col-span-2"
                  >
                    <span className="text-[0.85rem] opacity-70">Follow along</span>
                    <div className="mt-10 flex flex-wrap gap-3">
                      {contact?.socialLinks?.instagram && (
                        <button onClick={() => handleSocialClick('instagram')} className="sx-btn sx-btn-line">
                          Instagram
                        </button>
                      )}
                      {contact?.socialLinks?.facebook && (
                        <button onClick={() => handleSocialClick('facebook')} className="sx-btn sx-btn-line">
                          Facebook
                        </button>
                      )}
                      {contact?.socialLinks?.linkedin && (
                        <button onClick={() => handleSocialClick('linkedin')} className="sx-btn sx-btn-line">
                          LinkedIn
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer className="overflow-hidden bg-[#F7E1DB] px-5 pb-28 pt-20 sm:px-8 md:pb-10 lg:px-14 lg:pt-28">
        <div className="mx-auto max-w-[1500px]">
          <div
            data-foot
            className="font-display whitespace-nowrap font-semibold leading-[0.9] tracking-[-0.05em] text-[#17352C]"
            style={{ fontSize: `${footerSize}vw` }}
          >
            {businessName}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#17352C]/15 pt-6 text-[0.85rem] text-[#17352C]/65">
            <span>{tagline}</span>
            <span>
              © {new Date().getFullYear()} {businessName}. All rights reserved.
            </span>
          </div>
        </div>
      </footer>

      {/* ───────── MOBILE BOOKING BAR ───────── */}
      {hasBookingButtons && (
        <div className="fixed inset-x-4 bottom-4 z-40 flex gap-2 rounded-full border border-[#17352C]/10 bg-white/90 p-2 shadow-[0_10px_30px_-10px_rgba(23,53,44,0.3)] backdrop-blur-xl md:hidden">
          {contact?.phone && (
            <button onClick={() => handleContactClick('phone')} className="sx-btn sx-btn-line flex-1">
              Call us
            </button>
          )}
          {contact?.whatsapp && (
            <button onClick={() => handleContactClick('whatsapp')} className="sx-btn sx-btn-ink flex-1">
              WhatsApp
            </button>
          )}
        </div>
      )}
    </div>
  );
}