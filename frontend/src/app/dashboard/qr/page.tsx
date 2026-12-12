'use client';

import { useRef, useCallback, useState, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { useBusiness } from '@/hooks/useBusiness';
import Button from '@/components/ui/Button';

const SITE_URL = 'http://localhost:3000';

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

export default function QRPage() {
  const { business, fetchMyBusiness } = useBusiness();
  const qrRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchMyBusiness();
  }, [fetchMyBusiness]);

  const username = business?.username || 'sahi';
  const profileUrl = `${SITE_URL}/${username}`;

  const handleDownload = useCallback(() => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `${username}-qr.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, [username]);

  const handleShare = useCallback(async () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (!canvas) return;

    canvas.toBlob(async (blob) => {
      if (!blob) return;

      if (navigator.share) {
        try {
          await navigator.share({
            title: `${username} - QR Code`,
            text: `Scan this QR to visit ${username}'s page!`,
            url: profileUrl,
            files: [new File([blob], `${username}-qr.png`, { type: 'image/png' })],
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
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Shareable QR</h1>
        <p className="mt-2 text-gray-400">
          Share this QR code — anyone who scans it will land directly on your page.
        </p>
      </div>

      <div className="max-w-md mx-auto">
        {/* QR Card */}
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 sm:p-10 flex flex-col items-center text-center">
          {/* Decorative glow */}
          <div className="absolute -inset-1 bg-indigo-500/10 rounded-3xl blur-xl -z-10" />

          {/* Brand label */}
          <div className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
            <span className="inline-block w-8 h-px bg-gray-700" />
            SCAN TO VISIT
            <span className="inline-block w-8 h-px bg-gray-700" />
          </div>

          {/* QR Code with decorative frame */}
          <div className="relative">
            {/* Outer decorative rings */}
            <div className="absolute -inset-4 rounded-2xl border border-white/5" />
            <div className="absolute -inset-2 rounded-xl border border-white/[0.03]" />

            {/* QR */}
            <div
              ref={qrRef}
              className="relative bg-white rounded-xl p-3 shadow-2xl shadow-indigo-500/5"
            >
              <QRCodeCanvas
                value={profileUrl}
                size={200}
                bgColor="#ffffff"
                fgColor="#000000"
                level="H"
                includeMargin
              />
            </div>
          </div>

          {/* Business tag */}
          <p className="mt-5 text-sm font-medium text-white/80">
            {username}
          </p>

          {/* URL */}
          <p className="mt-1 text-xs text-gray-500 font-mono break-all">{profileUrl}</p>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap gap-3 justify-center">
            <Button onClick={handleDownload} className="bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/20">
              {icons.download}
              <span className="ml-2">Download</span>
            </Button>

            <Button
              onClick={handleShare}
              variant="outline"
              className="border-indigo-500/40 text-indigo-400 hover:bg-indigo-500/10 hover:text-indigo-300"
            >
              {icons.share}
              <span className="ml-2">Share</span>
            </Button>

            <Button
              onClick={handleCopyLink}
              variant="outline"
              className={`border-gray-700 text-gray-400 hover:bg-white/5 hover:text-white transition-all ${
                copied ? '!border-emerald-500 !text-emerald-400' : ''
              }`}
            >
              {copied ? icons.check : icons.copy}
              <span className="ml-2">{copied ? 'Copied!' : 'Copy Link'}</span>
            </Button>
          </div>
        </div>

        {/* How it works */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-500 mb-5">
            How it works
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { step: '01', text: 'Display this QR at your business or share it online.' },
              { step: '02', text: 'Customers scan it with their phone camera.' },
              { step: '03', text: 'They land directly on your business page.' },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-3 sm:flex-col sm:text-center">
                <span className="text-indigo-400 font-bold text-sm min-w-[2ch]">{item.step}</span>
                <p className="text-sm text-gray-400 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
