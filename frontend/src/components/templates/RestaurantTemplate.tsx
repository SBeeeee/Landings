'use client';

/**
 * RestaurantTemplate — redesigned (light, warm, GSAP)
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

interface RestaurantTemplateProps {
  business: Business;
}

/* ───────── palette ─────────
   paper   #FFF9F0   sand   #FFEFD6
   ink     #2B1710   tomato #E5412D   saffron #FFC83D
*/

const Mask = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <span className={`rx-mask ${className}`}>
    <span className="rx-in">{children}</span>
  </span>
);

const Star = ({ fill = '#2B1710' }: { fill?: string }) => (
  <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true" className="shrink-0">
    <path d="M14 0c.9 8.3 5.7 13.1 14 14-8.3.9-13.1 5.7-14 14-.9-8.3-5.7-13.1-14-14C8.3 13.1 13.1 8.3 14 0z" fill={fill} />
  </svg>
);

const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export default function RestaurantTemplate({ business }: RestaurantTemplateProps) {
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

  const defaultGallery = [
    { url: '/restaurant1.svg' },
    { url: '/restaurant2.svg' },
    { url: '/restaurant3.svg' },
  ];
  const displayGallery = [...gallery, ...defaultGallery.slice(gallery.length)].slice(
    0,
    Math.max(gallery.length, 3)
  );
  const isSvg = (url: string) => url.endsWith('.svg');

  const marqueeItems =
    services.length > 0
      ? services.slice(0, 8).map((s) => s.name)
      : ['Fresh ingredients', 'Made daily', 'Seasonal menu', 'Book a table'];

  const ringText = `${tagline || 'Fresh · Seasonal · Made with love'} · ${businessName} · `;
  const hasBookingButtons = !!(contact?.phone || contact?.whatsapp);
  const hasSocial = !!(contact?.socialLinks?.instagram || contact?.socialLinks?.facebook);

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
      on('[data-hero] .rx-in', (e) => tl.from(e, { yPercent: 115, duration: 1.2, stagger: 0.14 }, 0.25));
      on('[data-plate]', (e) =>
        tl.from(e, { scale: 0.6, rotation: -40, opacity: 0, duration: 1.6, ease: 'power3.out' }, 0.2)
      );
      on('[data-ring]', (e) => tl.from(e, { opacity: 0, scale: 0.85, duration: 1.2 }, 0.7));
      on('[data-hero-fade]', (e) => tl.from(e, { opacity: 0, y: 24, duration: 0.9, stagger: 0.1 }, 0.8));

      /* 2 — ring spins forever, plate turns as you scroll */
      on('[data-ring-spin]', (e) => gsap.to(e, { rotation: 360, duration: 26, ease: 'none', repeat: -1 }));
      on('[data-plate-spin]', (e) =>
        gsap.to(e, {
          rotation: 40,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero-section]', start: 'top top', end: 'bottom top', scrub: true },
        })
      );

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

      /* 5 — headline reveals */
      q('[data-title]').forEach((el) => {
        const lines = el.querySelectorAll('.rx-in');
        if (!lines.length) return;
        gsap.from(lines, {
          yPercent: 115,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      /* 6 — menu rules draw */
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
              y: 60,
              scale: 0.94,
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

      /* 9 — reservation band scales in */
      on('[data-band]', (e) =>
        gsap.from(e, {
          scale: 0.9,
          borderRadius: 120,
          ease: 'none',
          scrollTrigger: { trigger: e[0], start: 'top 95%', end: 'top 40%', scrub: true },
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

  return (
    <div
      ref={rootRef}
      className="rx min-h-screen overflow-x-clip bg-[#FFF9F0] text-[#2B1710] selection:bg-[#E5412D] selection:text-white"
      style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Outfit:wght@300;400;500;600&display=swap');

        .rx { -webkit-font-smoothing: antialiased; }
        .rx-display { font-family: 'Fraunces', Georgia, serif; }
        .rx-mask { display: block; overflow: hidden; padding-bottom: .16em; margin-bottom: -.16em; }
        .rx-in { display: block; will-change: transform; }

        .rx-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: .5rem;
          padding: .95rem 1.7rem; border-radius: 999px; font-size: .9rem; font-weight: 500;
          border: 1px solid transparent; cursor: pointer; white-space: nowrap;
          transition: background-color .3s ease, color .3s ease, border-color .3s ease;
        }
        .rx-btn-sm { padding: .62rem 1.2rem; font-size: .82rem; }
        .rx-btn-tomato { background: #E5412D; color: #fff; }
        .rx-btn-tomato:hover { background: #2B1710; }
        .rx-btn-line { border-color: rgba(43,23,16,.28); color: #2B1710; background: transparent; }
        .rx-btn-line:hover { background: #2B1710; color: #FFF9F0; border-color: #2B1710; }
        .rx-btn-paper { background: #FFF9F0; color: #2B1710; }
        .rx-btn-paper:hover { background: #FFC83D; }
        .rx-btn-line-w { border-color: rgba(255,249,240,.5); color: #FFF9F0; background: transparent; }
        .rx-btn-line-w:hover { background: #FFF9F0; color: #2B1710; border-color: #FFF9F0; }
        .rx button:focus-visible { outline: 2px solid #E5412D; outline-offset: 3px; }

        .rx-row { transition: background-color .35s ease; }
        .rx-row:hover { background: rgba(255,200,61,.22); }
        .rx-row .rx-name { transition: transform .45s cubic-bezier(.2,.8,.2,1), color .3s ease; }
        .rx-row:hover .rx-name { transform: translateX(8px); color: #E5412D; }
      `}</style>

      {/* ───────── NAV ───────── */}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <header
          data-nav
          className="pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border border-[#2B1710]/10 bg-[#FFF9F0]/80 py-2.5 pl-6 pr-2.5 backdrop-blur-xl"
        >
          <div className="rx-display truncate text-[1.4rem] font-semibold leading-none">
            {businessName}
            <span className="text-[#E5412D]">.</span>
          </div>
          <nav className="hidden items-center gap-8 text-[0.88rem] text-[#2B1710]/75 md:flex">
            {services.length > 0 && (
              <button className="transition-colors hover:text-[#E5412D]" onClick={() => scrollToId('rx-menu')}>
                Menu
              </button>
            )}
            <button className="transition-colors hover:text-[#E5412D]" onClick={() => scrollToId('rx-visit')}>
              Hours &amp; location
            </button>
          </nav>
          <div className="flex items-center gap-2">
            {contact?.phone && (
              <button onClick={() => handleContactClick('phone')} className="rx-btn rx-btn-sm rx-btn-line hidden sm:inline-flex">
                Reservation
              </button>
            )}
            {contact?.whatsapp && (
              <button onClick={() => handleContactClick('whatsapp')} className="rx-btn rx-btn-sm rx-btn-tomato">
                Order now
              </button>
            )}
          </div>
        </header>
      </div>

      {/* ───────── HERO ───────── */}
      <section data-hero-section className="relative px-5 pb-24 pt-32 sm:px-8 lg:px-14 lg:pb-32 lg:pt-40">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div data-pill className="mb-7 flex flex-wrap items-center gap-3">
              {tagline && (
                <span className="inline-flex items-center gap-2.5 rounded-full border border-[#2B1710]/15 bg-white px-4 py-2 text-[0.85rem]">
                  <span className="h-2 w-2 rounded-full bg-[#E5412D]" />
                  {tagline}
                </span>
              )}
              {todayEntry && (
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FFC83D] px-4 py-2 text-[0.85rem] font-medium">
                  {todayEntry[1]?.toLowerCase() === 'closed' ? 'Closed today' : `Open today · ${todayEntry[1]}`}
                </span>
              )}
            </div>

            <h1
              data-hero
              className="rx-display text-[clamp(3.6rem,9.5vw,9.5rem)] font-semibold leading-[0.92] tracking-[-0.03em]"
            >
              <Mask>A taste of</Mask>
              <Mask>
                <span className="text-[#E5412D]">perfection.</span>
              </Mask>
            </h1>

            {description && (
              <p data-hero-fade className="mt-9 max-w-[46ch] text-[1.08rem] font-light leading-[1.7] text-[#2B1710]/70">
                {description}
              </p>
            )}

            <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-3">
              {contact?.whatsapp && (
                <button onClick={() => handleContactClick('whatsapp')} data-magnetic className="rx-btn rx-btn-tomato">
                  Book a table
                </button>
              )}
              {contact?.address && contact?.googleMapsLink && (
                <button
                  onClick={() => contact.googleMapsLink && window.open(contact.googleMapsLink, '_blank')}
                  data-magnetic
                  className="rx-btn rx-btn-line"
                >
                  Get directions
                </button>
              )}
            </div>
          </div>

          {/* plate + rotating ring */}
          {displayGallery.length > 0 && (
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-square w-full max-w-[520px]">
                <div data-ring className="absolute inset-0">
                  <svg data-ring-spin viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
                    <defs>
                      <path id="rx-ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
                    </defs>
                    <text fontSize="9.4" letterSpacing="2.2" fill="#2B1710" fontFamily="Outfit, sans-serif" fontWeight="500">
                      <textPath href="#rx-ring">{ringText.repeat(2)}</textPath>
                    </text>
                  </svg>
                </div>
                <div data-plate className="absolute inset-[11%]">
                  <div data-plate-spin className="h-full w-full">
                    <div
                      className={`h-full w-full overflow-hidden rounded-full border-[10px] border-white shadow-[0_30px_70px_-25px_rgba(43,23,16,0.5)] ${
                        isSvg(displayGallery[0].url) ? 'bg-[#FFEFD6]' : 'bg-[#FFEFD6]'
                      }`}
                    >
                      <img
                        src={displayGallery[0].url}
                        alt={`${businessName} signature dish`}
                        className={`h-full w-full ${isSvg(displayGallery[0].url) ? 'object-contain p-10' : 'object-cover'}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ───────── MARQUEE ───────── */}
      <div className="overflow-hidden bg-[#FFC83D] py-4 md:py-5" aria-hidden="true">
        <div data-marquee className="flex w-max whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 md:gap-12 md:pr-12">
              <span className="rx-display text-[1.9rem] font-semibold md:text-[2.8rem]">{item}</span>
              <Star />
            </span>
          ))}
        </div>
      </div>

      {/* ───────── ATMOSPHERE ───────── */}
      {displayGallery.length > 1 && (
        <section className="px-5 py-20 sm:px-8 lg:px-14 lg:py-32">
          <div className="mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-2 lg:gap-24">
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              {displayGallery.slice(1, 3).map((img, i) => (
                <div
                  key={i}
                  data-clip
                  className={`relative aspect-[3/4] overflow-hidden rounded-[28px] ${
                    i % 2 === 0 ? 'mt-0' : 'mt-12'
                  } ${isSvg(img.url) ? 'bg-white' : 'bg-[#FFEFD6]'}`}
                >
                  <img
                    data-parallax
                    src={img.url}
                    alt={`Atmosphere ${i + 1}`}
                    className={`absolute inset-x-0 -top-[10%] h-[120%] w-full ${
                      isSvg(img.url) ? 'object-contain p-6' : 'object-cover'
                    }`}
                  />
                </div>
              ))}
            </div>

            <div>
              <h2
                data-title
                className="rx-display text-[clamp(2.4rem,4.6vw,4.4rem)] font-semibold leading-[1] tracking-[-0.02em]"
              >
                <Mask>An ambiance</Mask>
                <Mask>like no other.</Mask>
              </h2>
              <p className="mt-7 max-w-[46ch] text-[1.05rem] font-light leading-[1.75] text-[#2B1710]/70">
                Experience dining in a setting that engages all the senses. From carefully curated lighting to
                acoustics designed for conversation, every detail has been thoughtfully considered to elevate your
                culinary journey.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ───────── MENU ───────── */}
      {services.length > 0 && (
        <section id="rx-menu" className="scroll-mt-4 bg-[#FFEFD6] px-5 py-20 sm:px-8 lg:px-14 lg:py-32">
          <div className="mx-auto max-w-[1300px]">
            <h2
              data-title
              className="rx-display mb-14 text-[clamp(3.2rem,8vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.03em] lg:mb-20"
            >
              <Mask>Our menu</Mask>
            </h2>

            <div className="grid gap-x-16 md:grid-cols-2">
              {services.map((item, index) => (
                <div key={index} className="rx-row relative px-2 py-7 md:px-4">
                  <span data-rule className="absolute inset-x-0 top-0 h-px origin-left bg-[#2B1710]/20" />
                  <div className="flex items-baseline gap-3">
                    <h3 className="rx-name rx-display text-[1.6rem] font-semibold leading-tight md:text-[1.9rem]">
                      {item.name}
                    </h3>
                    {item.price && (
                      <>
                        <span className="mb-1.5 flex-1 border-b-2 border-dotted border-[#2B1710]/25" />
                        <span className="rx-display text-[1.4rem] font-semibold text-[#E5412D] md:text-[1.7rem]">
                          {item.price}
                        </span>
                      </>
                    )}
                  </div>
                  {(item.description || item.duration) && (
                    <p className="mt-3 max-w-[46ch] text-[0.95rem] font-light leading-[1.7] text-[#2B1710]/70">
                      {item.description}
                      {item.duration && <span className="ml-2 opacity-70">· {item.duration}</span>}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {gallery && gallery.length > 3 && (
              <div className="mt-20 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
                {gallery.slice(3).map((img, i) => (
                  <div
                    key={i}
                    data-clip
                    className={`relative aspect-square overflow-hidden rounded-[24px] ${
                      isSvg(img.url) ? 'bg-white' : 'bg-[#FFF9F0]'
                    }`}
                  >
                    <img
                      data-parallax
                      src={img.url}
                      alt={`Signature dish ${i + 1}`}
                      className={`absolute inset-x-0 -top-[10%] h-[120%] w-full ${
                        isSvg(img.url) ? 'object-contain p-6' : 'object-cover'
                      }`}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ───────── RESERVATION BAND ───────── */}
      <section className="px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div
          data-band
          className="mx-auto max-w-[1400px] rounded-[48px] bg-[#E5412D] px-7 py-16 text-center text-white md:px-16 md:py-24"
        >
          <h2
            data-title
            className="rx-display mx-auto max-w-[14ch] text-[clamp(2.8rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.03em]"
          >
            <Mask>Hungry? Reserve</Mask>
            <Mask>your table.</Mask>
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {contact?.whatsapp && (
              <button onClick={() => handleContactClick('whatsapp')} data-magnetic className="rx-btn rx-btn-paper">
                Book on WhatsApp
              </button>
            )}
            {contact?.phone && (
              <button onClick={() => handleContactClick('phone')} data-magnetic className="rx-btn rx-btn-line-w">
                Call us
              </button>
            )}
            {contact?.email && (
              <button onClick={() => handleContactClick('email')} data-magnetic className="rx-btn rx-btn-line-w">
                Email us
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ───────── FOOTER / VISIT ───────── */}
      <footer id="rx-visit" className="scroll-mt-4 bg-[#2B1710] px-5 pb-28 pt-20 text-[#FFF9F0] sm:px-8 md:pb-10 lg:px-14 lg:pt-28">
        <div className="mx-auto grid max-w-[1400px] gap-14 md:grid-cols-3 lg:gap-20">
          <div>
            <h2 className="rx-display text-[2.6rem] font-semibold leading-none">
              {businessName}
              <span className="text-[#E5412D]">.</span>
            </h2>
            {tagline && <p className="mt-5 max-w-[30ch] font-light leading-relaxed text-[#FFF9F0]/65">{tagline}</p>}
            {hasSocial && (
              <div className="mt-8 flex gap-3">
                {contact?.socialLinks?.instagram && (
                  <button onClick={() => handleSocialClick('instagram')} className="rx-btn rx-btn-sm rx-btn-line-w">
                    Instagram
                  </button>
                )}
                {contact?.socialLinks?.facebook && (
                  <button onClick={() => handleSocialClick('facebook')} className="rx-btn rx-btn-sm rx-btn-line-w">
                    Facebook
                  </button>
                )}
              </div>
            )}
          </div>

          <div>
            <h3 className="mb-6 text-[0.9rem] font-medium text-[#FFC83D]">Find us</h3>
            <ul className="space-y-4 font-light text-[#FFF9F0]/80">
              {contact?.address && <li>{contact.address}</li>}
              {contact?.phone && <li>{contact.phone}</li>}
              {contact?.email && <li className="break-all">{contact.email}</li>}
            </ul>
          </div>

          {hourEntries.length > 0 && (
            <div>
              <h3 className="mb-6 text-[0.9rem] font-medium text-[#FFC83D]">Opening hours</h3>
              <ul>
                {hourEntries.map(([day, hours]) => (
                  <li
                    key={day}
                    className={`flex justify-between gap-4 border-t border-[#FFF9F0]/10 py-3 font-light ${
                      isToday(day) ? 'text-[#FFC83D]' : 'text-[#FFF9F0]/75'
                    }`}
                  >
                    <span className="capitalize">
                      {day}
                      {isToday(day) && <span className="ml-2 text-[0.7rem] font-medium">· today</span>}
                    </span>
                    <span>{hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mx-auto mt-16 max-w-[1400px] border-t border-[#FFF9F0]/10 pt-6 text-[0.82rem] text-[#FFF9F0]/45">
          © {new Date().getFullYear()} {businessName}. All rights reserved.
        </div>
      </footer>

      {/* ───────── MOBILE BOOKING BAR ───────── */}
      {hasBookingButtons && (
        <div className="fixed inset-x-4 bottom-4 z-40 flex gap-2 rounded-full border border-[#2B1710]/10 bg-[#FFF9F0]/90 p-2 shadow-[0_10px_30px_-10px_rgba(43,23,16,0.35)] backdrop-blur-xl md:hidden">
          {contact?.phone && (
            <button onClick={() => handleContactClick('phone')} className="rx-btn rx-btn-line flex-1">
              Call us
            </button>
          )}
          {contact?.whatsapp && (
            <button onClick={() => handleContactClick('whatsapp')} className="rx-btn rx-btn-tomato flex-1">
              Book a table
            </button>
          )}
        </div>
      )}
    </div>
  );
}