'use client';

import { useRef, useCallback, useState, useEffect, useSyncExternalStore } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { useBusiness } from '@/hooks/useBusiness';
import Button from '@/components/ui/Button';

const subscribeToSiteOrigin = () => () => undefined;
const getSiteOrigin = () => window.location.origin;
const getServerSiteOrigin = () => 'http://localhost:3000';

const icons = {
  download: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
  ),
  share: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
  ),
  copy: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
  ),
  check: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
  ),
};

const roundedRect = (
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) => {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
};

const createShareCard = (
  qrCanvas: HTMLCanvasElement,
  username: string,
  profileUrl: string,
) => {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;

  const context = canvas.getContext('2d');
  if (!context) return null;

  const background = context.createLinearGradient(0, 0, 1080, 1350);
  background.addColorStop(0, '#172035');
  background.addColorStop(0.55, '#101724');
  background.addColorStop(1, '#090e18');
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const goldGlow = context.createRadialGradient(980, 80, 0, 980, 80, 360);
  goldGlow.addColorStop(0, 'rgba(215, 174, 112, 0.18)');
  goldGlow.addColorStop(1, 'rgba(215, 174, 112, 0)');
  context.fillStyle = goldGlow;
  context.fillRect(620, 0, 460, 460);

  const blueGlow = context.createRadialGradient(80, 1270, 0, 80, 1270, 420);
  blueGlow.addColorStop(0, 'rgba(59, 130, 246, 0.14)');
  blueGlow.addColorStop(1, 'rgba(59, 130, 246, 0)');
  context.fillStyle = blueGlow;
  context.fillRect(0, 850, 500, 500);

  context.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  context.lineWidth = 2;
  context.beginPath();
  context.arc(930, 132, 90, 0, Math.PI * 2);
  context.stroke();
  context.strokeStyle = 'rgba(215, 174, 112, 0.22)';
  context.beginPath();
  context.arc(930, 132, 58, 0, Math.PI * 2);
  context.stroke();

  context.fillStyle = '#d7ae70';
  context.font = '600 26px Arial';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText('SCAN TO VISIT', 540, 104);

  roundedRect(context, 490, 154, 100, 100, 24);
  context.fillStyle = 'rgba(215, 174, 112, 0.12)';
  context.fill();
  context.strokeStyle = 'rgba(215, 174, 112, 0.38)';
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = '#f1dfbf';
  context.font = '700 54px Arial';
  context.fillText(username.charAt(0).toUpperCase(), 540, 205);

  context.fillStyle = '#ffffff';
  context.font = '700 64px Arial';
  context.fillText(`@${username}`, 540, 312);

  context.save();
  context.shadowColor = 'rgba(0, 0, 0, 0.36)';
  context.shadowBlur = 56;
  context.shadowOffsetY = 24;
  roundedRect(context, 226, 388, 628, 628, 40);
  context.fillStyle = '#ffffff';
  context.fill();
  context.restore();

  roundedRect(context, 250, 412, 580, 580, 28);
  context.fillStyle = '#ffffff';
  context.fill();
  context.drawImage(qrCanvas, 264, 426, 552, 552);

  context.strokeStyle = 'rgba(215, 174, 112, 0.55)';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(392, 1082);
  context.lineTo(470, 1082);
  context.moveTo(610, 1082);
  context.lineTo(688, 1082);
  context.stroke();

  context.fillStyle = '#d8d9de';
  context.font = '500 30px Arial';
  context.fillText('Point your camera here', 540, 1082);

  context.fillStyle = '#7f8797';
  context.font = '500 24px Arial';
  context.fillText(profileUrl, 540, 1152);

  context.fillStyle = '#ffffff';
  context.font = '700 28px Arial';
  context.fillText('YOUR BUSINESS, ONE SCAN AWAY', 540, 1248);

  return canvas;
};

export default function QRPage() {
  const { business, fetchMyBusiness } = useBusiness();
  const qrRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const siteOrigin = useSyncExternalStore(
    subscribeToSiteOrigin,
    getSiteOrigin,
    getServerSiteOrigin
  );

  useEffect(() => {
    fetchMyBusiness();
  }, [fetchMyBusiness]);

  const username = business?.username || 'sahi';
  const profileUrl = `${siteOrigin}/${username}`;
  const monogram = username.charAt(0).toUpperCase();
  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="20" fill="#18181b"/><text x="48" y="63" text-anchor="middle" font-family="Arial,sans-serif" font-size="52" font-weight="700" fill="#fafafa">${monogram}</text></svg>`;
  const logoSrc = `data:image/svg+xml,${encodeURIComponent(logoSvg)}`;

  const handleDownload = useCallback(() => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (!canvas) return;

    const shareCard = createShareCard(canvas, username, profileUrl);
    if (!shareCard) return;

    shareCard.toBlob((blob) => {
      if (!blob) return;

      const link = document.createElement('a');
      link.download = `${username}-qr-card.png`;
      link.href = URL.createObjectURL(blob);
      link.click();
      URL.revokeObjectURL(link.href);
    }, 'image/png');
  }, [username, profileUrl]);

  const handleShare = useCallback(async () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (!canvas) return;

    const shareCard = createShareCard(canvas, username, profileUrl);
    if (!shareCard) return;

    shareCard.toBlob(async (blob) => {
      if (!blob) return;

      if (navigator.share) {
        try {
          await navigator.share({
            title: `${username} - QR Code`,
            text: `Scan this QR to visit ${username}'s page!`,
            url: profileUrl,
            files: [new File([blob], `${username}-qr-card.png`, { type: 'image/png' })],
          });
        } catch {
          // user cancelled
        }
      } else {
        await navigator.clipboard.writeText(profileUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    });
  }, [username, profileUrl]);

  const handleCopyLink = useCallback(async () => {
    await navigator.clipboard.writeText(profileUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [profileUrl]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-300/15 bg-amber-300/[0.06] px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-amber-100/80">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            Ready to share
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Professional QR code</h1>
          <p className="mt-2 max-w-xl text-gray-400">
            A clean, dependable QR card designed for storefronts, packaging, menus, and business materials.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
        <section className="relative isolate overflow-hidden rounded-2xl border border-white/10 bg-[#111216] p-5 sm:p-8">
          <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-96 w-96 rounded-full bg-amber-300/[0.07] blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-amber-200/30 to-transparent" />
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">Your share card</p>
              <p className="mt-1 text-sm text-gray-400">A little personality. One easy scan.</p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-gray-400">
              Live preview
            </span>
          </div>

          <div className="relative mx-auto max-w-[440px] overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#172035] via-[#101724] to-[#090e18] shadow-[0_28px_80px_rgba(0,0,0,0.42)]">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d7ae70]/70 to-transparent" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#d7ae70]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -left-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="pointer-events-none absolute right-7 top-7 h-20 w-20 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute right-11 top-11 h-12 w-12 rounded-full border border-[#d7ae70]/20" />
            <div className="relative px-6 pb-8 pt-7 text-center sm:px-10 sm:pb-10 sm:pt-9">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-[#d7ae70]/30 bg-[#d7ae70]/10 text-lg font-bold text-[#f1dfbf] shadow-sm">
                {monogram}
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#d7ae70]">Scan to visit</p>
              <p className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">@{username}</p>

              <div className="relative mx-auto mt-7 w-fit rounded-xl border border-white/70 bg-white p-3 shadow-[0_18px_45px_rgba(0,0,0,0.28)] sm:p-4">
                <div ref={qrRef} className="rounded-lg bg-white p-1">
                  <QRCodeCanvas
                    value={profileUrl}
                    size={216}
                    bgColor="#ffffff"
                    fgColor="#18181b"
                    level="H"
                    includeMargin
                    imageSettings={{
                      src: logoSrc,
                      width: 42,
                      height: 42,
                      excavate: true,
                    }}
                  />
                </div>
              </div>

              <div className="relative mt-6 inline-flex items-center gap-2 text-sm font-medium text-gray-300">
                <span className="h-px w-7 bg-[#d7ae70]/50" />
                Point your camera here
                <span className="h-px w-7 bg-[#d7ae70]/50" />
              </div>
              <p className="relative mt-4 break-all text-xs font-medium text-gray-500">{profileUrl}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={handleDownload} className="bg-white !text-gray-950 shadow-sm hover:bg-gray-100">
              {icons.download}
              <span className="ml-2">Download QR</span>
            </Button>

            <Button
              onClick={handleShare}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 hover:text-white"
            >
              {icons.share}
              <span className="ml-2">Share</span>
            </Button>

            <Button
              onClick={handleCopyLink}
              variant="outline"
              className={`border-white/15 text-gray-300 hover:bg-white/[0.06] hover:text-white transition-all ${
                copied ? '!border-emerald-400/40 !text-emerald-300' : ''
              }`}
            >
              {copied ? icons.check : icons.copy}
              <span className="ml-2">{copied ? 'Copied!' : 'Copy link'}</span>
            </Button>
          </div>
        </section>

        <aside className="flex flex-col gap-6">
          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-200/10 bg-amber-200/[0.06] text-amber-100/80">
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v3"/><path d="M12 18v3"/><path d="M3 12h3"/><path d="M18 12h3"/><path d="m5.64 5.64 2.12 2.12"/><path d="m16.24 16.24 2.12 2.12"/><path d="m5.64 18.36 2.12-2.12"/><path d="m16.24 7.76 2.12-2.12"/><circle cx="12" cy="12" r="4"/>
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Designed for real-world use</h2>
                <p className="mt-1 text-sm leading-6 text-gray-400">
                  A high-contrast QR, balanced spacing, and a subtle brand mark keep the code clear and professional at any size.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Your page link</p>
              <p className="mt-2 break-all font-mono text-sm text-gray-200">{profileUrl}</p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              {[
                { label: 'Download', detail: 'Print-ready' },
                { label: 'Share', detail: 'Send anywhere' },
                { label: 'Copy link', detail: 'Paste in bio' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-white/[0.04] px-2 py-3">
                  <p className="text-xs font-semibold text-white">{item.label}</p>
                  <p className="mt-1 text-[10px] text-gray-500">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">From scan to hello</h2>
            <div className="mt-5 space-y-4">
              {[
                { step: '01', text: 'Put your QR on a counter, card, or post.' },
                { step: '02', text: 'Customers point their phone camera at it.' },
                { step: '03', text: 'Your page opens. They are right where you want them.' },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-amber-200/15 bg-amber-200/[0.05] text-[10px] font-bold text-amber-100/80">{item.step}</span>
                  <p className="pt-1 text-sm leading-5 text-gray-400">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
