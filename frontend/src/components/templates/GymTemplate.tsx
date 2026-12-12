'use client';

/**
 * GymTemplate — redesigned (light concrete + red + ink, GSAP)
 * Install once:  npm i gsap
 * Same props + same Business fields. No other dependencies.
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

interface GymTemplateProps {
  business: Business;
}

/* ───────── palette ─────────
   paper    #F5F5F2   concrete #E3E3DD
   ink      #141414   red      #F0262B   grey #6B6B66
*/

const Mask = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <span className={`gy-mask ${className}`}>
    <span className="gy-in">{children}</span>
  </span>
);

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M5 13L13 5M13 5H6M13 5V12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
  </svg>
);

const Slash = () => <span className="mx-8 inline-block h-8 w-[3px] -skew-x-[20deg] bg-[#F0262B] md:mx-12" />;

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
      <span className="gy-display text-[1.1rem] tracking-[0.04em] text-[#F0262B]">{label}</span>
      <span className="break-words text-[1.25rem] font-medium leading-snug md:text-[1.5rem]">{value}</span>
      <span className="flex items-center gap-3 justify-self-start text-[0.85rem] font-semibold md:justify-self-end">
        {action}
        {onClick && (
          <span className="gy-arrow grid h-10 w-10 place-items-center border-2 border-[#141414]">
            <Arrow />
          </span>
        )}
      </span>
    </>
  );
  const cls =
    'gy-crow group relative grid w-full grid-cols-1 items-center gap-1.5 py-6 text-left md:grid-cols-[130px_1fr_auto] md:gap-6';
  return onClick ? (
    <button data-pop onClick={onClick} className={`${cls} cursor-pointer`}>
      <span data-rule className="absolute inset-x-0 top-0 h-[2px] origin-left bg-[#141414]/15" />
      {body}
    </button>
  ) : (
    <div data-pop className={cls}>
      <span data-rule className="absolute inset-x-0 top-0 h-[2px] origin-left bg-[#141414]/15" />
      {body}
    </div>
  );
};

const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const CARD_TONES = [
  { bg: '#FFFFFF', fg: '#141414', sub: 'rgba(20,20,20,.65)', accent: '#F0262B', btn: 'gy-btn-ink' },
  { bg: '#141414', fg: '#F5F5F2', sub: 'rgba(245,245,242,.65)', accent: '#F0262B', btn: 'gy-btn-red' },
  { bg: '#F0262B', fg: '#FFFFFF', sub: 'rgba(255,255,255,.82)', accent: '#141414', btn: 'gy-btn-ink' },
  { bg: '#E3E3DD', fg: '#141414', sub: 'rgba(20,20,20,.65)', accent: '#F0262B', btn: 'gy-btn-ink' },
];

export default function GymTemplate({ business }: GymTemplateProps) {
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
  const todayEntry = hourEntries.find(([day]) => isToday(day));

  const defaultGallery = [{ url: '/gym1.svg' }, { url: '/gym2.svg' }, { url: '/gym3.svg' }];
  const displayGallery = [...gallery, ...defaultGallery.slice(gallery.length)].slice(
    0,
    Math.max(gallery.length, 3)
  );
  const isSvg = (url: string) => url.endsWith('.svg');
  /* same as the original: the hero always shows the gym3.svg character */
  const heroImg = '/gym3.svg';

  const marqueeItems = ['TRAIN HARD', 'NO EXCUSES', 'BUILD MUSCLE', 'ENDURANCE', 'POWER', 'BECOME STRONGER'];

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
  const hasContactRows = !!(contact?.address || contact?.phone || contact?.whatsapp || contact?.email);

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

    mm.add(MOTION, () => {
      /* 1 — hero intro */
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      on('[data-nav]', (e) => tl.from(e, { yPercent: -110, duration: 0.8 }, 0));
      on('[data-pill]', (e) => tl.from(e, { opacity: 0, x: -30, duration: 0.8 }, 0.15));
      on('[data-hero] .gy-in', (e) =>
        tl.from(e, { yPercent: 118, skewY: 6, duration: 1.1, stagger: 0.14 }, 0.2)
      );
      on('[data-slash]', (e) =>
        tl.from(e, { scaleX: 0, transformOrigin: 'left center', duration: 0.9, ease: 'power3.inOut' }, 0.9)
      );
      on('[data-hero-fade]', (e) => tl.from(e, { opacity: 0, y: 24, duration: 0.9, stagger: 0.1 }, 0.7));
      on('[data-frame]', (e) =>
        tl.from(e, { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.3, ease: 'power3.inOut' }, 0.25)
      );
      on('[data-redblock]', (e) => tl.from(e, { xPercent: 20, opacity: 0, duration: 1.2 }, 0.1));

      /* 2 — scroll progress bar */
      on('[data-progress]', (e) =>
        gsap.fromTo(
          e,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true },
          }
        )
      );

      /* 3 — hero text drifts up slower than the page */
      on('[data-hero-copy]', (e) =>
        gsap.to(e, {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero-section]', start: 'top top', end: 'bottom top', scrub: true },
        })
      );

      /* 4 — nav hides on scroll down */
      on('[data-nav]', (e) => {
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            const hide = self.direction === 1 && self.scroll() > 160;
            gsap.to(e, { yPercent: hide ? -120 : 0, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
          },
        });
      });

      /* 5 — marquee: speeds up and skews with scroll speed */
      on('[data-marquee]', (e) => {
        const loop = gsap.to(e, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
        ScrollTrigger.create({
          onUpdate: (self) => {
            const v = Math.min(Math.abs(self.getVelocity()) / 220, 9);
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
        const lines = el.querySelectorAll('.gy-in');
        if (!lines.length) return;
        gsap.from(lines, {
          yPercent: 118,
          skewY: 6,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      /* 7 — rules draw in, pop-ins */
      q('[data-rule]').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%' },
        });
      });
      on('[data-pop]', (els) => {
        ScrollTrigger.batch(els as HTMLElement[], {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              opacity: 0,
              x: -40,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.08,
              clearProps: 'opacity,transform',
            }),
        });
      });

      /* 8 — gallery frames + parallax */
      q('[data-clip]').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(0% 100% 0% 0%)',
          duration: 1.1,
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

      /* 9 — closing band: words push in from the sides */
      on('[data-cta-l]', (e) =>
        gsap.from(e, {
          xPercent: -30,
          ease: 'none',
          scrollTrigger: { trigger: '[data-cta]', start: 'top bottom', end: 'center center', scrub: true },
        })
      );
      on('[data-cta-r]', (e) =>
        gsap.from(e, {
          xPercent: 30,
          ease: 'none',
          scrollTrigger: { trigger: '[data-cta]', start: 'top bottom', end: 'center center', scrub: true },
        })
      );
    });

    /* stacked program cards — each one shrinks and dims as the next slides over it */
    mm.add(DESKTOP, () => {
      const cards = q('[data-stack]') as HTMLElement[];
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card, {
          scale: 0.93,
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 22%', scrub: true },
        });
      });
    });

    mm.add(HOVER, () => {
      const cleanups: Array<() => void> = [];
      q('[data-magnetic]').forEach((node) => {
        const el = node as HTMLElement;
        const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
        const move = (ev: MouseEvent) => {
          const r = el.getBoundingClientRect();
          xTo((ev.clientX - (r.left + r.width / 2)) * 0.25);
          yTo((ev.clientY - (r.top + r.height / 2)) * 0.25);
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

  return (
    <div
      ref={rootRef}
      className="gy min-h-screen overflow-x-clip bg-[#F5F5F2] text-[#141414] selection:bg-[#F0262B] selection:text-white"
      style={{ fontFamily: "'Archivo', system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;600;700&display=swap');

        .gy { -webkit-font-smoothing: antialiased; }
        .gy-display { font-family: 'Anton', Impact, sans-serif; text-transform: uppercase; letter-spacing: .01em; }
        .gy-mask { display: block; overflow: hidden; padding: .04em 0 .1em; margin: -.04em 0 -.1em; }
        .gy-in { display: block; will-change: transform; transform-origin: left bottom; }
        .gy-outline { color: transparent; -webkit-text-stroke: 2px #F0262B; }

        .gy-btn {
          position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; gap: .5rem;
          padding: 1rem 1.9rem; font-family: 'Anton', Impact, sans-serif; text-transform: uppercase;
          letter-spacing: .08em; font-size: 1rem; border: 2px solid transparent; cursor: pointer; white-space: nowrap;
          overflow: hidden; transition: color .3s ease, border-color .3s ease;
        }
        .gy-btn::before {
          content: ''; position: absolute; inset: 0; z-index: -1; transform: scaleX(0); transform-origin: right;
          transition: transform .35s cubic-bezier(.2,.8,.2,1);
        }
        .gy-btn:hover::before { transform: scaleX(1); transform-origin: left; }
        .gy-btn-sm { padding: .6rem 1.2rem; font-size: .88rem; }
        .gy-btn-ink { background: #141414; color: #F5F5F2; }
        .gy-btn-ink::before { background: #F0262B; }
        .gy-btn-ink:hover { color: #fff; }
        .gy-btn-red { background: #F0262B; color: #fff; }
        .gy-btn-red::before { background: #141414; }
        .gy-btn-line { border-color: #141414; color: #141414; background: transparent; }
        .gy-btn-line::before { background: #141414; }
        .gy-btn-line:hover { color: #F5F5F2; }
        .gy-btn-line-w { border-color: rgba(245,245,242,.6); color: #F5F5F2; background: transparent; }
        .gy-btn-line-w::before { background: #F5F5F2; }
        .gy-btn-line-w:hover { color: #141414; }
        .gy button:focus-visible { outline: 3px solid #F0262B; outline-offset: 3px; }

        .gy-crow .gy-arrow { transition: background-color .3s ease, color .3s ease, border-color .3s ease, transform .4s cubic-bezier(.2,.8,.2,1); }
        .gy-crow:hover .gy-arrow { background: #F0262B; color: #fff; border-color: #F0262B; transform: rotate(45deg); }

        .gy-thumb img { transition: filter .6s ease, transform .9s cubic-bezier(.2,.8,.2,1); }
        .gy-thumb:hover img { transform: scale(1.05); filter: grayscale(0); }
      `}</style>

      {/* scroll progress */}
      <div
        data-progress
        className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-[#F0262B]"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* ───────── NAV ───────── */}
      <header
        data-nav
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b-2 border-[#141414] bg-[#F5F5F2]/90 px-5 py-3.5 backdrop-blur-md sm:px-8 lg:px-12"
      >
        <h1 className="gy-display truncate text-[1.6rem] leading-none tracking-[0.03em] md:text-[1.9rem]">
          {businessName}
          <span className="text-[#F0262B]">.</span>
        </h1>
        <nav className="hidden items-center gap-9 text-[0.9rem] font-semibold md:flex">
          {services.length > 0 && (
            <button className="transition-colors hover:text-[#F0262B]" onClick={() => scrollToId('gy-programs')}>
              Programs
            </button>
          )}
          <button className="transition-colors hover:text-[#F0262B]" onClick={() => scrollToId('gy-base')}>
            Hours &amp; location
          </button>
        </nav>
        <div className="flex items-center gap-2">
          {contact?.phone && (
            <button onClick={() => handleContactClick('phone')} className="gy-btn gy-btn-sm gy-btn-line hidden sm:inline-flex">
              Call now
            </button>
          )}
          {contact?.whatsapp && (
            <button onClick={() => handleContactClick('whatsapp')} className="gy-btn gy-btn-sm gy-btn-red">
              WhatsApp
            </button>
          )}
        </div>
      </header>

      {/* ───────── HERO ───────── */}
      <section
        data-hero-section
        className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-28 lg:pt-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(20,20,20,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(20,20,20,.06) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      >
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-12">
          <div data-hero-copy className="lg:col-span-7">
            <div data-pill className="mb-7 flex flex-wrap items-center gap-3">
              {tagline && (
                <span className="gy-display inline-block border-2 border-[#141414] bg-white px-4 py-1.5 text-[0.95rem] tracking-[0.12em]">
                  {tagline}
                </span>
              )}
              {todayEntry && (
                <span className="gy-display inline-flex items-center gap-2 bg-[#F0262B] px-4 py-2 text-[0.95rem] tracking-[0.1em] text-white">
                  {todayEntry[1]?.toLowerCase() === 'closed' ? 'Closed today' : `Open today · ${todayEntry[1]}`}
                </span>
              )}
            </div>

            <h2
              data-hero
              className="gy-display text-[clamp(4.2rem,12.5vw,12.5rem)] leading-[0.88] tracking-[-0.005em]"
            >
              <Mask>Forge your</Mask>
              <Mask>
                <span className="gy-outline">Legacy</span>
              </Mask>
            </h2>
            <div data-slash className="mt-5 h-2 w-40 bg-[#F0262B]" />

            {description && (
              <p data-hero-fade className="mt-8 max-w-[48ch] text-[1.12rem] leading-[1.7] text-[#141414]/70">
                {description}
              </p>
            )}

            <div data-hero-fade className="mt-10 flex flex-wrap gap-3">
              {contact?.whatsapp && (
                <button onClick={() => handleContactClick('whatsapp')} data-magnetic className="gy-btn gy-btn-red">
                  Join the resistance
                </button>
              )}
              {contact?.phone && (
                <button onClick={() => handleContactClick('phone')} data-magnetic className="gy-btn gy-btn-line">
                  Call now
                </button>
              )}
            </div>
          </div>

          {/* image on a red slab */}
          <div className="relative mx-auto w-full max-w-[520px] lg:col-span-5">
            <div
              data-redblock
              className="absolute -right-4 top-6 h-full w-full bg-[#F0262B] sm:-right-8"
              style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)' }}
            />
            <div
              data-frame
              className={`relative aspect-[4/5] w-full overflow-hidden border-2 border-[#141414] ${
                isSvg(heroImg) ? 'bg-white' : 'bg-[#E3E3DD]'
              }`}
              style={{ clipPath: 'polygon(8% 0, 100% 0, 92% 100%, 0 100%)' }}
            >
              <div data-parallax className="absolute inset-x-0 -top-[8%] h-[116%] w-full">
                <img
                  src={heroImg}
                  alt={`${businessName} training`}
                  className={`h-full w-full ${isSvg(heroImg) ? 'object-contain p-8' : 'object-cover'}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── MARQUEE ───────── */}
      <div className="relative z-10 -mb-6 -mt-2 overflow-hidden" aria-hidden="true">
        <div className="-ml-[3%] w-[106%] -rotate-1 bg-[#141414] py-4 text-[#F5F5F2] md:py-5">
          <div data-marquee className="flex w-max whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="flex items-center">
                <span className="gy-display text-[2rem] md:text-[3rem]">{item}</span>
                <Slash />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ───────── GALLERY ───────── */}
      <section className="px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pb-24 lg:pt-36">
        <div className="mx-auto max-w-[1400px]">
          <h2
            data-title
            className="gy-display mb-12 text-[clamp(3rem,8vw,7.5rem)] leading-[0.92] lg:mb-16"
          >
            <Mask>Inside the gym</Mask>
          </h2>
          <div className="columns-1 gap-5 md:columns-2 lg:columns-3 lg:gap-6">
            {displayGallery.map((img, i) => (
              <div
                key={i}
                data-clip
                className={`gy-thumb relative mb-5 block w-full break-inside-avoid overflow-hidden border-2 border-[#141414] lg:mb-6 ${
                  isSvg(img.url) ? 'bg-white' : 'bg-[#E3E3DD]'
                } ${i % 3 === 1 ? 'aspect-[3/4]' : i % 3 === 2 ? 'aspect-square' : 'aspect-[4/5]'}`}
              >
                <img
                  src={img.url}
                  alt={`Gallery image ${i + 1}`}
                  className={`h-full w-full ${
                    isSvg(img.url) ? 'object-contain p-8' : 'object-cover grayscale'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PROGRAMS — stacked cards ───────── */}
      {services.length > 0 && (
        <section id="gy-programs" className="scroll-mt-4 px-5 py-16 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-12 lg:mb-16">
              <h2 data-title className="gy-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.92]">
                <Mask>Programs</Mask>
              </h2>
              <div className="mt-5 h-2 w-24 bg-[#F0262B]" />
            </div>

            <div>
              {services.map((service, index) => {
                const t = CARD_TONES[index % CARD_TONES.length];
                return (
                  <div
                    key={index}
                    data-stack
                    className="mb-6 lg:sticky lg:mb-10"
                    style={{ top: `calc(5.5rem + ${index * 14}px)` }}
                  >
                    <article
                      className="grid min-h-[320px] gap-8 border-2 border-[#141414] p-7 md:p-10 lg:min-h-[52vh] lg:grid-cols-12 lg:gap-10"
                      style={{
                        background: t.bg,
                        color: t.fg,
                        boxShadow: '10px 10px 0 #141414',
                      }}
                    >
                      <div className="flex flex-col justify-between lg:col-span-8">
                        <div className="gy-display text-[1.1rem] tracking-[0.1em]" style={{ color: t.accent }}>
                          {String(index + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                        </div>
                        <div className="mt-10">
                          <h3 className="gy-display text-[clamp(2.4rem,6vw,5.6rem)] leading-[0.95]">{service.name}</h3>
                          {service.description && (
                            <p className="mt-5 max-w-[52ch] text-[1.05rem] leading-[1.7]" style={{ color: t.sub }}>
                              {service.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col justify-between gap-8 border-t-2 pt-6 lg:col-span-4 lg:border-l-2 lg:border-t-0 lg:pl-10 lg:pt-0" style={{ borderColor: t.fg + '33' }}>
                        <div>
                          {service.price && (
                            <div className="gy-display text-[clamp(2.6rem,5vw,4.6rem)] leading-none" style={{ color: t.accent }}>
                              {service.price}
                            </div>
                          )}
                          {service.duration && (
                            <div className="mt-3 inline-block border-2 px-3 py-1 text-[0.85rem] font-semibold" style={{ borderColor: t.fg }}>
                              {service.duration}
                            </div>
                          )}
                        </div>
                        {primaryAction && (
                          <button
                            onClick={() => handleContactClick(primaryAction)}
                            className={`gy-btn ${t.btn} self-start`}
                          >
                            Join now
                          </button>
                        )}
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ───────── HOURS + BASE CAMP ───────── */}
      <section id="gy-base" className="scroll-mt-4 bg-[#E3E3DD] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-12 lg:gap-16">
          {hourEntries.length > 0 && (
            <div
              data-pop
              className={`border-2 border-[#141414] bg-[#141414] p-7 text-[#F5F5F2] md:p-10 ${
                hasContactRows || hasSocial ? 'lg:col-span-5' : 'lg:col-span-12'
              }`}
              style={{ boxShadow: '10px 10px 0 #F0262B' }}
            >
              <h2 className="gy-display mb-8 text-[clamp(2rem,4vw,3.4rem)] leading-none">Hours of operation</h2>
              <div>
                {hourEntries.map(([day, hours]) => (
                  <div
                    key={day}
                    className="flex items-center justify-between gap-4 border-t border-[#F5F5F2]/15 py-4"
                  >
                    <span
                      className={`gy-display flex items-center gap-3 text-[1.15rem] tracking-[0.06em] ${
                        isToday(day) ? 'text-[#F0262B]' : 'text-[#F5F5F2]/65'
                      }`}
                    >
                      {day}
                      {isToday(day) && (
                        <span className="bg-[#F0262B] px-2 py-0.5 text-[0.7rem] tracking-[0.1em] text-white">TODAY</span>
                      )}
                    </span>
                    <span
                      className={`gy-display text-[1.15rem] tracking-[0.04em] ${
                        hours?.toLowerCase() === 'closed'
                          ? 'text-[#F5F5F2]/35'
                          : isToday(day)
                          ? 'text-[#F0262B]'
                          : 'text-white'
                      }`}
                    >
                      {hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(hasContactRows || hasSocial) && (
            <div className={hourEntries.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
              <h2
                data-title
                className="gy-display mb-8 text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.92]"
              >
                <Mask>Base camp</Mask>
              </h2>

              <div className="border-b-2 border-[#141414]/15">
                {contact?.address && (
                  <ContactRow
                    label="Location"
                    value={contact.address}
                    action={contact?.googleMapsLink ? 'Get directions' : undefined}
                    onClick={
                      contact?.googleMapsLink
                        ? () => window.open(contact.googleMapsLink, '_blank')
                        : undefined
                    }
                  />
                )}
                {contact?.phone && (
                  <ContactRow label="Phone" value={contact.phone} action="Call now" onClick={() => handleContactClick('phone')} />
                )}
                {contact?.whatsapp && (
                  <ContactRow label="WhatsApp" value={contact.whatsapp} action="Chat now" onClick={() => handleContactClick('whatsapp')} />
                )}
                {contact?.email && (
                  <ContactRow label="Email" value={contact.email} action="Send email" onClick={() => handleContactClick('email')} />
                )}
              </div>

              {hasSocial && (
                <div className="mt-10 flex flex-wrap gap-3">
                  {contact?.socialLinks?.instagram && (
                    <button onClick={() => handleSocialClick('instagram')} className="gy-btn gy-btn-line">
                      Instagram
                    </button>
                  )}
                  {contact?.socialLinks?.facebook && (
                    <button onClick={() => handleSocialClick('facebook')} className="gy-btn gy-btn-line">
                      Facebook
                    </button>
                  )}
                  {contact?.socialLinks?.linkedin && (
                    <button onClick={() => handleSocialClick('linkedin')} className="gy-btn gy-btn-line">
                      LinkedIn
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ───────── CLOSING BAND ───────── */}
      <section data-cta className="overflow-hidden bg-[#F0262B] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div data-cta-l className="gy-display text-[clamp(3.6rem,13vw,13rem)] leading-[0.88]">
            No excuses.
          </div>
          <div data-cta-r className="gy-display text-[clamp(3.6rem,13vw,13rem)] leading-[0.88] text-[#141414]">
            Start today.
          </div>
          {hasBookingButtons && (
            <div className="mt-12 flex flex-wrap gap-3">
              {contact?.whatsapp && (
                <button onClick={() => handleContactClick('whatsapp')} data-magnetic className="gy-btn gy-btn-ink">
                  Join on WhatsApp
                </button>
              )}
              {contact?.phone && (
                <button onClick={() => handleContactClick('phone')} data-magnetic className="gy-btn gy-btn-line-w">
                  Call now
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer className="flex flex-col items-center justify-between gap-5 bg-[#141414] px-5 pb-28 pt-10 text-center text-[#F5F5F2] sm:px-8 md:flex-row md:pb-10 md:text-left lg:px-12">
        <div className="gy-display text-[2.2rem] tracking-[0.04em]">
          {businessName}
          <span className="text-[#F0262B]">.</span>
        </div>
        <div className="text-[0.82rem] font-semibold tracking-[0.12em] text-[#F5F5F2]/55">
          © {new Date().getFullYear()} {businessName.toUpperCase()}. NO EXCUSES.
        </div>
      </footer>

      {/* ───────── MOBILE BOOKING BAR ───────── */}
      {hasBookingButtons && (
        <div className="fixed inset-x-3 bottom-3 z-40 flex gap-2 border-2 border-[#141414] bg-[#F5F5F2] p-2 shadow-[6px_6px_0_#141414] md:hidden">
          {contact?.phone && (
            <button onClick={() => handleContactClick('phone')} className="gy-btn gy-btn-line flex-1">
              Call now
            </button>
          )}
          {contact?.whatsapp && (
            <button onClick={() => handleContactClick('whatsapp')} className="gy-btn gy-btn-red flex-1">
              Join now
            </button>
          )}
        </div>
      )}
    </div>
  );
}