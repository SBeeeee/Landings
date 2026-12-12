'use client';

/**
 * MakeupTemplate — redesigned (light, editorial, GSAP)
 * Install once:  npm i gsap
 * Same props + same Business fields. Gallery slider (prev / next / dots) is kept.
 * Animations always run. Set RESPECT_REDUCED_MOTION = true to honour the OS setting.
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

interface MakeupTemplateProps {
  business: Business;
}

/* ───────── palette ─────────
   page   #FFF9F7    blush #FBE3E4    nude #EBCBBE
   plum   #3B1D2C    rose  #C94F72    petal #F3B7C6
*/

const Mask = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <span className={`mk-mask ${className}`}>
    <span className="mk-in">{children}</span>
  </span>
);

const Arrow = ({ dir = 'right' }: { dir?: 'left' | 'right' | 'up-right' }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    {dir === 'right' && <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
    {dir === 'left' && <path d="M15 9H3M8 4L3 9l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
    {dir === 'up-right' && <path d="M5 13L13 5M13 5H6M13 5V12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
  </svg>
);

const Spark = ({ fill = '#C94F72' }: { fill?: string }) => (
  <svg width="24" height="24" viewBox="0 0 28 28" aria-hidden="true" className="shrink-0">
    <path d="M14 0c.9 8.3 5.7 13.1 14 14-8.3.9-13.1 5.7-14 14-.9-8.3-5.7-13.1-14-14C8.3 13.1 13.1 8.3 14 0z" fill={fill} />
  </svg>
);

const ContactRow = ({
  label,
  value,
  action,
  onClick,
}: {
  label: string;
  value: string;
  action?: string;
  onClick?: () => void;
}) => {
  const body = (
    <>
      <span className="text-[0.85rem] text-[#FFF4F1]/60">{label}</span>
      <span className="mk-display break-words text-[1.5rem] leading-tight md:text-[1.9rem]">{value}</span>
      <span className="flex items-center gap-3 justify-self-start text-[0.85rem] text-[#F3B7C6] md:justify-self-end">
        {action}
        {onClick && (
          <span className="mk-arrow grid h-10 w-10 place-items-center rounded-full border border-[#F3B7C6]/40">
            <Arrow dir="up-right" />
          </span>
        )}
      </span>
    </>
  );
  const cls =
    'mk-crow group relative grid w-full grid-cols-1 items-center gap-2 py-7 text-left md:grid-cols-[150px_1fr_auto] md:gap-8 md:py-9';
  return onClick ? (
    <button data-pop onClick={onClick} className={`${cls} cursor-pointer`}>
      <span data-rule className="absolute inset-x-0 top-0 h-px origin-left bg-[#FFF4F1]/20" />
      {body}
    </button>
  ) : (
    <div data-pop className={cls}>
      <span data-rule className="absolute inset-x-0 top-0 h-px origin-left bg-[#FFF4F1]/20" />
      {body}
    </div>
  );
};

const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export default function MakeupTemplate({ business }: MakeupTemplateProps) {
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
  const firstSlide = useRef(true);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [openService, setOpenService] = useState(0);
  const [today, setToday] = useState('');

  useEffect(() => {
    setToday(DAY_KEYS[new Date().getDay()]);
  }, []);

  /* ───────── data ───────── */
  const hourEntries = operatingHours
    ? Object.entries(operatingHours).filter(([, v]) => v)
    : [];
  const isToday = (day: string) => !!today && day.toLowerCase().startsWith(today);

  const defaultGallery = [{ url: '/makeup1.svg' }, { url: '/makeup2.svg' }, { url: '/makeup3.svg' }];
  const displayGallery = [...gallery, ...defaultGallery.slice(gallery.length)].slice(
    0,
    Math.max(gallery.length, 3)
  );
  const isSvg = (url: string) => url.endsWith('.svg');

  /* ───────── slider (same behaviour as before) ───────── */
  const nextImage = () => {
    if (displayGallery.length > 0) setGalleryIndex((prev) => (prev + 1) % displayGallery.length);
  };
  const prevImage = () => {
    if (displayGallery.length > 0)
      setGalleryIndex((prev) => (prev - 1 + displayGallery.length) % displayGallery.length);
  };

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

  const marqueeItems =
    services.length > 0
      ? services.slice(0, 8).map((s) => s.name)
      : ['Bridal makeup', 'Party glam', 'Skin prep', 'Book your look'];

  const pad = (n: number) => String(n).padStart(2, '0');

  /* slide change animation */
  useEffect(() => {
    if (firstSlide.current) {
      firstSlide.current = false;
      return;
    }
    const root = rootRef.current;
    if (!root) return;
    const img = root.querySelector('[data-slide]');
    const num = root.querySelector('[data-count-now]');
    if (img) gsap.fromTo(img, { opacity: 0, scale: 1.14 }, { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out' });
    if (num) gsap.fromTo(num, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
  }, [galleryIndex]);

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
    const HOVER = RESPECT_REDUCED_MOTION
      ? '(prefers-reduced-motion: no-preference) and (hover: hover)'
      : '(hover: hover)';

    const mm = gsap.matchMedia();

    mm.add(MOTION, () => {
      /* 1 — hero intro */
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      on('[data-nav]', (e) => tl.from(e, { y: -60, opacity: 0, duration: 0.9 }, 0));
      on('[data-pill]', (e) => tl.from(e, { opacity: 0, y: 14, duration: 0.8 }, 0.15));
      on('[data-hero] .mk-in', (e) => tl.from(e, { yPercent: 115, duration: 1.2, stagger: 0.14 }, 0.25));
      on('[data-frame]', (e) =>
        tl.from(e, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.5, ease: 'power3.inOut' }, 0.2)
      );
      on('[data-hero-fade]', (e) => tl.from(e, { opacity: 0, y: 24, duration: 0.9, stagger: 0.1 }, 0.8));
      on('[data-badge]', (e) =>
        tl.from(e, { scale: 0, rotation: -90, opacity: 0, duration: 1.1, ease: 'back.out(1.6)' }, 1.2)
      );

      /* 2 — endless motion: badge ring spins, blobs drift */
      on('[data-ring-spin]', (e) => gsap.to(e, { rotation: 360, duration: 16, ease: 'none', repeat: -1 }));
      q('[data-blob]').forEach((el, i) => {
        gsap.to(el, {
          x: i % 2 ? -60 : 60,
          y: i % 2 ? 40 : -40,
          duration: 7 + i * 2,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
        });
      });

      /* 3 — nav hides on scroll down */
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

      /* 4 — marquee, faster when you scroll fast */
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
        const lines = el.querySelectorAll('.mk-in');
        if (!lines.length) return;
        gsap.from(lines, {
          yPercent: 115,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      /* 6 — rules draw in */
      q('[data-rule]').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%' },
        });
      });

      /* 7 — pop-ins */
      on('[data-pop]', (els) => {
        ScrollTrigger.batch(els as HTMLElement[], {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              opacity: 0,
              y: 50,
              duration: 1,
              ease: 'power3.out',
              stagger: 0.09,
              clearProps: 'opacity,transform',
            }),
        });
      });

      /* 8 — image frames + parallax */
      q('[data-clip]').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.3,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: el, start: 'top 90%' },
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

      /* 9 — contact block scales in */
      on('[data-band]', (e) =>
        gsap.from(e, {
          scale: 0.93,
          ease: 'none',
          scrollTrigger: { trigger: e[0], start: 'top 95%', end: 'top 45%', scrub: true },
        })
      );
    });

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
  }, [businessName, services.length, hourEntries.length, gallery.length]);

  const current = displayGallery[galleryIndex] || displayGallery[0];

  return (
    <div
      ref={rootRef}
      className="mk min-h-screen overflow-x-clip bg-[#FFF9F7] text-[#3B1D2C] selection:bg-[#F3B7C6]"
      style={{ fontFamily: "'Jost', system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,600;1,6..96,400;1,6..96,500&family=Jost:wght@300;400;500;600&display=swap');

        .mk { -webkit-font-smoothing: antialiased; }
        .mk-display { font-family: 'Bodoni Moda', Georgia, serif; font-weight: 500; }
        .mk-mask { display: block; overflow: hidden; padding-bottom: .16em; margin-bottom: -.16em; }
        .mk-in { display: block; will-change: transform; }

        .mk-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: .5rem;
          padding: .95rem 1.8rem; border-radius: 999px; font-size: .88rem; font-weight: 500; letter-spacing: .02em;
          border: 1px solid transparent; cursor: pointer; white-space: nowrap;
          transition: background-color .3s ease, color .3s ease, border-color .3s ease;
        }
        .mk-btn-sm { padding: .62rem 1.25rem; font-size: .8rem; }
        .mk-btn-plum { background: #3B1D2C; color: #FFF9F7; }
        .mk-btn-plum:hover { background: #C94F72; }
        .mk-btn-line { border-color: rgba(59,29,44,.28); color: #3B1D2C; background: transparent; }
        .mk-btn-line:hover { background: #3B1D2C; color: #FFF9F7; border-color: #3B1D2C; }
        .mk-btn-petal { background: #F3B7C6; color: #3B1D2C; }
        .mk-btn-petal:hover { background: #FFF9F7; }
        .mk-btn-line-w { border-color: rgba(255,244,241,.4); color: #FFF4F1; background: transparent; }
        .mk-btn-line-w:hover { background: #FFF4F1; color: #3B1D2C; border-color: #FFF4F1; }
        .mk button:focus-visible { outline: 2px solid #C94F72; outline-offset: 3px; }

        .mk-ctrl { transition: background-color .3s ease, color .3s ease, border-color .3s ease; }
        .mk-ctrl:hover { background: #3B1D2C; color: #FFF9F7; border-color: #3B1D2C; }

        .mk-row .mk-name { transition: transform .5s cubic-bezier(.2,.8,.2,1), color .3s ease; }
        .mk-row:hover .mk-name { transform: translateX(10px); color: #C94F72; }
        .mk-plus { transition: transform .45s cubic-bezier(.2,.8,.2,1), background-color .3s ease, color .3s ease; }
        .mk-plus[data-open='true'] { transform: rotate(45deg); background: #C94F72; color: #fff; border-color: #C94F72; }
        .mk-panel { display: grid; transition: grid-template-rows .55s cubic-bezier(.2,.8,.2,1); }

        .mk-crow .mk-arrow { transition: background-color .3s ease, color .3s ease, transform .45s cubic-bezier(.2,.8,.2,1); }
        .mk-crow:hover .mk-arrow { background: #F3B7C6; color: #3B1D2C; transform: rotate(45deg); }
        button.mk-crow:hover span.mk-display { color: #F3B7C6; }
        .mk-crow span.mk-display { transition: color .3s ease; }

        .mk-thumb img { transition: transform .9s cubic-bezier(.2,.8,.2,1); }
        .mk-thumb:hover img { transform: scale(1.06); }
      `}</style>

      {/* ───────── NAV ───────── */}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <header
          data-nav
          className="pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border border-[#3B1D2C]/10 bg-[#FFF9F7]/80 py-2.5 pl-6 pr-2.5 backdrop-blur-xl"
        >
          <h1 className="mk-display truncate text-[1.4rem] font-medium leading-none">{businessName}</h1>
          <nav className="hidden items-center gap-8 text-[0.9rem] text-[#3B1D2C]/70 md:flex">
            {services.length > 0 && (
              <button className="transition-colors hover:text-[#C94F72]" onClick={() => scrollToId('mk-services')}>
                Services
              </button>
            )}
            <button className="transition-colors hover:text-[#C94F72]" onClick={() => scrollToId('mk-gallery')}>
              Gallery
            </button>
            <button className="transition-colors hover:text-[#C94F72]" onClick={() => scrollToId('mk-contact')}>
              Contact
            </button>
          </nav>
          {contact?.whatsapp ? (
            <button onClick={() => handleContactClick('whatsapp')} className="mk-btn mk-btn-sm mk-btn-plum">
              Book now
            </button>
          ) : (
            <span />
          )}
        </header>
      </div>

      {/* ───────── HERO ───────── */}
      <section id="mk-hero" className="relative scroll-mt-0 overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-14 lg:pb-28 lg:pt-36">
        <div data-blob className="pointer-events-none absolute -left-24 top-24 h-[420px] w-[420px] rounded-full bg-[#FBE3E4] blur-3xl" />
        <div data-blob className="pointer-events-none absolute -right-24 bottom-0 h-[460px] w-[460px] rounded-full bg-[#EBCBBE]/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p
              data-pill
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#3B1D2C]/15 bg-white px-4 py-2 text-[0.88rem]"
            >
              <span className="h-2 w-2 rounded-full bg-[#C94F72]" />
              {tagline || 'Makeup studio'}
            </p>

            <h2
              data-hero
              className="mk-display text-[clamp(3.2rem,7.6vw,7.4rem)] leading-[0.98] tracking-[-0.025em]"
            >
              <Mask>Bringing out</Mask>
              <Mask>
                <em className="font-normal text-[#C94F72]">the real you.</em>
              </Mask>
            </h2>

            {description && (
              <p data-hero-fade className="mt-8 max-w-[44ch] text-[1.05rem] font-light leading-[1.75] text-[#3B1D2C]/70">
                {description}
              </p>
            )}

            <div data-hero-fade className="mt-10 flex flex-wrap gap-3">
              {contact?.phone && (
                <button onClick={() => handleContactClick('phone')} data-magnetic className="mk-btn mk-btn-plum">
                  Call to book
                </button>
              )}
              {contact?.whatsapp && (
                <button onClick={() => handleContactClick('whatsapp')} data-magnetic className="mk-btn mk-btn-line">
                  WhatsApp
                </button>
              )}
            </div>
          </div>

          {/* lookbook slider */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[540px]">
              <div
                data-frame
                className={`relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-[32px] shadow-[0_40px_80px_-35px_rgba(59,29,44,0.5)] ${
                  isSvg(current.url) ? 'bg-[#FBE3E4]' : 'bg-[#EBCBBE]'
                }`}
              >
                <div data-parallax className="absolute inset-x-0 -top-[8%] h-[116%] w-full">
                  <img
                    data-slide
                    src={current.url}
                    alt={`Look ${galleryIndex + 1}`}
                    className={`h-full w-full ${isSvg(current.url) ? 'object-contain p-12' : 'object-cover'}`}
                  />
                </div>
              </div>

              {/* rotating book badge */}
              {primaryAction && (
                <button
                  data-badge
                  data-magnetic
                  onClick={() => handleContactClick(primaryAction)}
                  aria-label="Book your look"
                  className="absolute -left-3 bottom-24 z-10 grid h-[116px] w-[116px] place-items-center rounded-full bg-[#3B1D2C] text-[#FFF9F7] shadow-[0_20px_40px_-15px_rgba(59,29,44,0.6)] transition-colors hover:bg-[#C94F72] sm:-left-8"
                >
                  <svg data-ring-spin viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
                    <defs>
                      <path id="mk-ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                    </defs>
                    <text fontSize="9.6" letterSpacing="3" fill="currentColor" fontFamily="Jost, sans-serif" fontWeight="500">
                      <textPath href="#mk-ring">BOOK YOUR LOOK · BOOK YOUR LOOK ·</textPath>
                    </text>
                  </svg>
                  <Arrow dir="up-right" />
                </button>
              )}

              {/* slider controls */}
              {displayGallery.length > 1 && (
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div className="flex items-baseline gap-2 text-[0.95rem]">
                    <span className="mk-display block h-[1.6rem] overflow-hidden text-[1.5rem] leading-[1.6rem]">
                      <span data-count-now className="block">{pad(galleryIndex + 1)}</span>
                    </span>
                    <span className="text-[#3B1D2C]/45">/ {pad(displayGallery.length)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {displayGallery.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setGalleryIndex(i)}
                        aria-label={`Show look ${i + 1}`}
                        className={`h-2 rounded-full transition-all duration-500 ${
                          i === galleryIndex ? 'w-7 bg-[#C94F72]' : 'w-2 bg-[#3B1D2C]/25'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={prevImage}
                      aria-label="Previous look"
                      className="mk-ctrl grid h-11 w-11 place-items-center rounded-full border border-[#3B1D2C]/25"
                    >
                      <Arrow dir="left" />
                    </button>
                    <button
                      onClick={nextImage}
                      aria-label="Next look"
                      className="mk-ctrl grid h-11 w-11 place-items-center rounded-full border border-[#3B1D2C]/25"
                    >
                      <Arrow dir="right" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── MARQUEE ───────── */}
      <div className="overflow-hidden bg-[#3B1D2C] py-4 text-[#FBE3E4] md:py-5" aria-hidden="true">
        <div data-marquee className="flex w-max whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 md:gap-12 md:pr-12">
              <span className="mk-display text-[1.8rem] italic md:text-[2.6rem]">{item}</span>
              <Spark fill="#F3B7C6" />
            </span>
          ))}
        </div>
      </div>

      {/* ───────── SERVICES (tap a row to open) ───────── */}
      {services.length > 0 && (
        <section id="mk-services" className="scroll-mt-4 px-5 py-20 sm:px-8 lg:px-14 lg:py-32">
          <div className="mx-auto max-w-[1300px]">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6 lg:mb-20">
              <h2
                data-title
                className="mk-display text-[clamp(3rem,7vw,6.4rem)] leading-[0.98] tracking-[-0.025em]"
              >
                <Mask>Services</Mask>
              </h2>
              <p className="max-w-[32ch] text-[1rem] font-light leading-[1.65] text-[#3B1D2C]/65">
                Tap a service to see what&apos;s included, then message us to book your slot.
              </p>
            </div>

            <div className="border-b border-[#3B1D2C]/15">
              {services.map((service, index) => {
                const open = openService === index;
                return (
                  <div key={index} className="mk-row relative">
                    <span data-rule className="absolute inset-x-0 top-0 h-px origin-left bg-[#3B1D2C]/15" />
                    <button
                      onClick={() => setOpenService(open ? -1 : index)}
                      aria-expanded={open}
                      className="flex w-full items-center gap-4 py-7 text-left md:gap-8 md:py-9"
                    >
                      <h3 className="mk-name mk-display text-[1.8rem] leading-tight tracking-[-0.01em] md:text-[3rem]">
                        {service.name}
                      </h3>
                      <span className="flex-1" />
                      {service.price && (
                        <span className="mk-display text-[1.3rem] text-[#C94F72] md:text-[1.9rem]">{service.price}</span>
                      )}
                      <span
                        data-open={open}
                        className="mk-plus grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#3B1D2C]/25"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>

                    <div className="mk-panel" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
                      <div className="overflow-hidden">
                        <div className="flex flex-wrap items-end justify-between gap-6 pb-9 md:pr-[4.5rem]">
                          {service.description ? (
                            <p className="max-w-[56ch] text-[1.02rem] font-light leading-[1.75] text-[#3B1D2C]/70">
                              {service.description}
                            </p>
                          ) : (
                            <span />
                          )}
                          <div className="flex items-center gap-3">
                            {service.duration && (
                              <span className="rounded-full border border-[#3B1D2C]/20 px-4 py-1.5 text-[0.85rem]">
                                {service.duration}
                              </span>
                            )}
                            {primaryAction && (
                              <button
                                onClick={() => handleContactClick(primaryAction)}
                                className="mk-btn mk-btn-sm mk-btn-plum"
                              >
                                Book this
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ───────── GALLERY (tap a photo to open it in the lookbook) ───────── */}
      {displayGallery.length > 0 && (
        <section id="mk-gallery" className="scroll-mt-4 bg-[#FBE3E4] px-5 py-20 sm:px-8 lg:px-14 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
              <h2
                data-title
                className="mk-display text-[clamp(3rem,7vw,6.4rem)] leading-[0.98] tracking-[-0.025em]"
              >
                <Mask>The gallery</Mask>
              </h2>
              <p className="max-w-[30ch] text-[1rem] font-light leading-[1.65] text-[#3B1D2C]/65">
                Tap any look to view it in the lookbook above.
              </p>
            </div>

            <div className="columns-2 gap-4 md:columns-3 md:gap-5 lg:columns-4">
              {displayGallery.map((img, i) => (
                <button
                  key={i}
                  data-clip
                  onClick={() => {
                    setGalleryIndex(i);
                    scrollToId('mk-hero');
                  }}
                  aria-label={`Open look ${i + 1}`}
                  className={`mk-thumb relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-[22px] md:mb-5 ${
                    isSvg(img.url) ? 'bg-white' : 'bg-[#EBCBBE]'
                  } ${i % 3 === 1 ? 'aspect-[3/4]' : i % 3 === 2 ? 'aspect-square' : 'aspect-[4/5]'}`}
                >
                  <img
                    src={img.url}
                    alt={`Gallery ${i + 1}`}
                    className={`h-full w-full ${isSvg(img.url) ? 'object-contain p-8' : 'object-cover'}`}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────── CONTACT + HOURS ───────── */}
      <section id="mk-contact" className="scroll-mt-4 px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div
          data-band
          className="mx-auto max-w-[1400px] rounded-[48px] bg-[#3B1D2C] px-7 py-14 text-[#FFF4F1] md:px-14 md:py-20"
        >
          <h2
            data-title
            className="mk-display mb-12 max-w-[14ch] text-[clamp(2.8rem,6.5vw,6rem)] leading-[0.98] tracking-[-0.025em] lg:mb-16"
          >
            <Mask>Let&apos;s talk about</Mask>
            <Mask>
              <em className="font-normal text-[#F3B7C6]">your look.</em>
            </Mask>
          </h2>

          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* contact rows */}
            <div className="lg:col-span-7">
              <div className="border-b border-[#FFF4F1]/20">
                {contact?.phone && (
                  <ContactRow label="Phone" value={contact.phone} action="Call now" onClick={() => handleContactClick('phone')} />
                )}
                {contact?.whatsapp && (
                  <ContactRow label="WhatsApp" value={contact.whatsapp} action="Chat now" onClick={() => handleContactClick('whatsapp')} />
                )}
                {contact?.email && (
                  <ContactRow label="Email" value={contact.email} action="Send email" onClick={() => handleContactClick('email')} />
                )}
                {contact?.address && (
                  <ContactRow
                    label="Studio"
                    value={contact.address}
                    action={contact?.googleMapsLink ? 'Get directions' : undefined}
                    onClick={
                      contact?.googleMapsLink
                        ? () => window.open(contact.googleMapsLink, '_blank')
                        : undefined
                    }
                  />
                )}
              </div>

              {hasSocial && (
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <span className="mr-2 text-[0.85rem] text-[#FFF4F1]/60">Follow along</span>
                  {contact?.socialLinks?.instagram && (
                    <button onClick={() => handleSocialClick('instagram')} className="mk-btn mk-btn-sm mk-btn-line-w">
                      Instagram
                    </button>
                  )}
                  {contact?.socialLinks?.facebook && (
                    <button onClick={() => handleSocialClick('facebook')} className="mk-btn mk-btn-sm mk-btn-line-w">
                      Facebook
                    </button>
                  )}
                  {contact?.socialLinks?.linkedin && (
                    <button onClick={() => handleSocialClick('linkedin')} className="mk-btn mk-btn-sm mk-btn-line-w">
                      LinkedIn
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* hours card */}
            <div data-pop className="self-start rounded-[32px] bg-[#FBE3E4] p-7 text-[#3B1D2C] md:p-9 lg:col-span-5">
              <h3 className="mk-display mb-6 text-[1.9rem]">Opening hours</h3>

              {hourEntries.length > 0 ? (
                <div>
                  {hourEntries.map(([day, hours]) => (
                    <div
                      key={day}
                      className="flex items-center justify-between gap-4 border-t border-[#3B1D2C]/12 py-3.5"
                    >
                      <span
                        className={`flex items-center gap-3 capitalize ${
                          isToday(day) ? 'font-semibold text-[#C94F72]' : 'text-[#3B1D2C]/70'
                        }`}
                      >
                        {day}
                        {isToday(day) && (
                          <span className="rounded-full bg-[#C94F72] px-2.5 py-0.5 text-[0.7rem] font-semibold normal-case text-white">
                            Today
                          </span>
                        )}
                      </span>
                      {hours?.toLowerCase() === 'closed' ? (
                        <span className="text-[0.95rem] italic text-[#3B1D2C]/40">Closed</span>
                      ) : (
                        <span className={`mk-display text-[1.1rem] ${isToday(day) ? 'text-[#C94F72]' : ''}`}>
                          {hours}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[0.98rem] italic text-[#3B1D2C]/60">By appointment only</p>
              )}

              {contact?.phone && (
                <button
                  onClick={() => handleContactClick('phone')}
                  data-magnetic
                  className="mk-btn mk-btn-plum mt-8"
                >
                  Schedule now
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer className="border-t border-[#3B1D2C]/10 px-5 pb-28 pt-8 sm:px-8 md:pb-10 lg:px-14">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mk-display text-[1.35rem]">{businessName}</p>
            {tagline && <p className="mt-1 text-[0.85rem] text-[#3B1D2C]/55">{tagline}</p>}
          </div>
          <p className="text-[0.85rem] text-[#3B1D2C]/55">
            © {new Date().getFullYear()} {businessName}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ───────── MOBILE BOOKING BAR ───────── */}
      {hasBookingButtons && (
        <div className="fixed inset-x-4 bottom-4 z-40 flex gap-2 rounded-full border border-[#3B1D2C]/10 bg-[#FFF9F7]/90 p-2 shadow-[0_10px_30px_-10px_rgba(59,29,44,0.35)] backdrop-blur-xl md:hidden">
          {contact?.phone && (
            <button onClick={() => handleContactClick('phone')} className="mk-btn mk-btn-line flex-1">
              Call us
            </button>
          )}
          {contact?.whatsapp && (
            <button onClick={() => handleContactClick('whatsapp')} className="mk-btn mk-btn-plum flex-1">
              Book now
            </button>
          )}
        </div>
      )}
    </div>
  );
}