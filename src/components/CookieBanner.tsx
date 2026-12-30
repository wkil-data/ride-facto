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

/** Mesure d'audience sans cookie ni donnée personnelle : chargée pour tous, sans consentement. */
function loadUmami(id: string) {
  if (!id || document.getElementById('rf-umami')) return;
  const s = document.createElement('script');
  s.id = 'rf-umami';
  s.defer = true;
  s.src = 'https://cloud.umami.is/script.js';
  s.dataset.websiteId = id;
  document.head.appendChild(s);
}

type Mesure = { umami?: { track: (n: string, d?: object) => void }; fbq?: (...a: unknown[]) => void };

/** Clics sur « Appeler » et « WhatsApp », où qu'ils soient sur le site. */
function onContactClick(e: MouseEvent) {
  const href = (e.target as Element | null)?.closest?.('a')?.getAttribute('href') || '';
  const canal = href.startsWith('tel:') ? 'Appel' : href.includes('wa.me/') ? 'WhatsApp' : '';
  if (!canal) return;
  const w = window as unknown as Mesure;
  try {
    w.umami?.track(canal, { page: window.location.pathname });
    w.fbq?.('track', 'Contact', { content_category: canal });
  } catch {
    /* mesure optionnelle */
  }
}

/**
 * Réservation aboutie dans la page Fleety intégrée (/rendez-vous, /bilan-offert) : Fleety envoie
 * { type: 'fleety:reservation', offre } à la page parente, sans donnée personnelle.
 */
function onReservation(e: MessageEvent) {
  if (!SITE.reservationUrl || e.origin !== new URL(SITE.reservationUrl).origin) return;
  const d = e.data as { type?: unknown; offre?: unknown } | null;
  if (d?.type !== 'fleety:reservation') return;
  const offre = typeof d.offre === 'string' ? d.offre.slice(0, 80) : '';
  const w = window as unknown as Mesure & { gtag?: (...a: unknown[]) => void };
  try {
    w.umami?.track('Réservation', { offre, page: window.location.pathname });
    w.gtag?.('event', 'generate_lead', { lead_type: 'reservation' });
    w.fbq?.('track', 'Schedule', { content_name: offre });
  } catch {
    /* mesure optionnelle */
  }
}

/** Retient d'où vient le visiteur (lien de publicité ou site référent) pour l'indiquer dans sa demande. */
function noterOrigine() {
  try {
    const q = new URLSearchParams(window.location.search);
    const utm = ['utm_source', 'utm_campaign', 'utm_content'].map((k) => q.get(k)).filter(Boolean).join(' / ');
    const ref = document.referrer ? new URL(document.referrer).hostname : '';
    const origine = utm || (ref && ref !== window.location.hostname ? ref : '');
    // rf_origine : relu par submitLead (src/lib/leads.ts)
    if (origine && !sessionStorage.getItem('rf_origine')) sessionStorage.setItem('rf_origine', origine);
  } catch {
    /* navigation privée */
  }
}

function apply(c: Consent) {
  if (c.analytics) loadGa4(SITE.analytics.ga4Id);
  if (c.ads) loadPixel(SITE.analytics.metaPixelId);
}

/** Mesure du site, et bannière de consentement si un outil à cookies (GA4, pixel Meta) est configuré. */
export function CookieBanner() {
  const enabled = Boolean(SITE.analytics.ga4Id || SITE.analytics.metaPixelId);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    loadUmami(SITE.analytics.umamiId);
    noterOrigine();
    document.addEventListener('click', onContactClick, true);
    window.addEventListener('message', onReservation);
    return () => {
      document.removeEventListener('click', onContactClick, true);
      window.removeEventListener('message', onReservation);
    };
  }, []);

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
      <p className="text-[#1D1D1F] font-medium mb-1">Cookies publicitaires</p>
      <p className="text-[#636366] leading-relaxed mb-4">
        Avec votre accord, nous mesurons {SITE.analytics.metaPixelId ? 'l’efficacité de nos publicités sur Facebook et Instagram (cookies Meta)' : 'la fréquentation du site'}. Aucun cookie de ce type n’est déposé si vous refusez. <a href="/confidentialite" className="underline hover:text-[#1D1D1F]">En savoir plus</a>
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
