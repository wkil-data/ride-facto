import { useEffect, useState } from 'react';
import { SITE } from '../config/site';

const KEY = 'rf_consent_v1';
type Consent = { analytics: boolean; ads: boolean; date: string };

function loadGa4(id: string) {
  if (!id || document.getElementById('rf-ga4')) return;
  const s = document.createElement('script');
  s.id = 'rf-ga4';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', id, { anonymize_ip: true });
}

function loadPixel(id: string) {
  if (!id || document.getElementById('rf-pixel')) return;
  const w = window as unknown as { fbq?: ((...a: unknown[]) => void) & { queue?: unknown[]; callMethod?: unknown }; _fbq?: unknown };
  const fbq = function (...args: unknown[]) {
    (fbq.queue = fbq.queue || []).push(args);
  } as ((...a: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
  w.fbq = fbq;
  w._fbq = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  const s = document.createElement('script');
  s.id = 'rf-pixel';
  s.async = true;
  s.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(s);
  fbq('init', id);
  fbq('track', 'PageView');
}

function apply(c: Consent) {
  if (c.analytics) loadGa4(SITE.analytics.ga4Id);
  if (c.ads) loadPixel(SITE.analytics.metaPixelId);
}

/** Bannière de consentement : n'apparaît que si un outil de mesure est configuré dans SITE.analytics. */
export function CookieBanner() {
  const enabled = Boolean(SITE.analytics.ga4Id || SITE.analytics.metaPixelId);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) apply(JSON.parse(raw));
      else setOpen(true);
    } catch {
      setOpen(true);
    }
    const reopen = () => setOpen(true);
    window.addEventListener('rf:cookies', reopen);
    return () => window.removeEventListener('rf:cookies', reopen);
  }, [enabled]);

  if (!enabled || !open) return null;

  const save = (analytics: boolean, ads: boolean) => {
    const c = { analytics, ads, date: new Date().toISOString() };
    try {
      localStorage.setItem(KEY, JSON.stringify(c));
    } catch {
      /* navigation privée */
    }
    apply(c);
    setOpen(false);
  };

  return (
    <div role="dialog" aria-label="Cookies" className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-[90] bg-white border border-[#E0E0E5] rounded-2xl shadow-2xl p-5 text-sm">
      <p className="text-[#1D1D1F] font-medium mb-1">Mesure d’audience</p>
      <p className="text-[#636366] leading-relaxed mb-4">
        Avec votre accord, nous mesurons la fréquentation du site{SITE.analytics.metaPixelId ? ' et l’efficacité de nos publicités' : ''}. Aucun cookie de ce type n’est déposé si vous refusez.
      </p>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => save(false, false)} className="px-4 py-2 rounded-lg border border-[#E0E0E5] hover:border-[#1D1D1F] cursor-pointer">Refuser</button>
        <button onClick={() => save(true, true)} className="px-4 py-2 rounded-lg bg-[#1D1D1F] hover:bg-[#C2410C] text-white cursor-pointer">Accepter</button>
      </div>
    </div>
  );
}

/** Rouvre la bannière (lien « Gérer les cookies » du pied de page). */
export function openCookieSettings() {
  window.dispatchEvent(new Event('rf:cookies'));
}
