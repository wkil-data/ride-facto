import { SITE } from '../config/site';

export type LeadKind = 'rendez-vous' | 'message';

export interface LeadPayload {
  kind: LeadKind;
  nom: string;
  prenom?: string;
  telephone?: string;
  email: string;
  sujet?: string;
  motoMarque?: string;
  motoModele?: string;
  motoAnnee?: string;
  kilometrage?: string;
  heuresMoteur?: string;
  typeIntervention?: string;
  description?: string;
  dateSouhaitee?: string;
  /** Champ piège anti-spam : doit rester vide. */
  website?: string;
}

export type LeadResult = { ok: true; reference: string } | { ok: false; error: string };

/** Heure d'ouverture de la page : un envoi en moins de 3 secondes est le fait d'un robot. */
const LOADED_AT = typeof performance !== 'undefined' ? performance.timeOrigin : Date.now();

const MAX_FILES = 5;
const MAX_FILE_BYTES = 8 * 1024 * 1024;

export function filterPhotos(files: File[]): { kept: File[]; rejected: string[] } {
  const kept: File[] = [];
  const rejected: string[] = [];
  for (const f of files) {
    if (!f.type.startsWith('image/') || f.size > MAX_FILE_BYTES || kept.length >= MAX_FILES) {
      rejected.push(f.name);
    } else {
      kept.push(f);
    }
  }
  return { kept, rejected };
}

/** Réponse à « Comment nous avez-vous connus ? » (champ ChampConnu, commun aux formulaires). */
let connu = '';
export const setConnu = (v: string) => {
  connu = v;
};
export const getConnu = () => connu;

export async function submitLead(payload: LeadPayload, photos: File[] = []): Promise<LeadResult> {
  const body = new FormData();
  body.append('connu', connu);
  try {
    body.append('origine', sessionStorage.getItem('rf_origine') || '');
  } catch {
    /* navigation privée */
  }
  Object.entries(payload).forEach(([k, v]) => {
    if (v !== undefined && v !== null) body.append(k, String(v));
  });
  body.append('page', typeof window !== 'undefined' ? window.location.pathname : '');
  body.append('elapsed', String(Math.round(Date.now() - LOADED_AT)));
  photos.slice(0, MAX_FILES).forEach((f) => body.append('photos[]', f, f.name));

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    const res = await fetch(SITE.leadEndpoint, { method: 'POST', body, signal: controller.signal });
    clearTimeout(timer);
    const data = await res.json().catch(() => null);
    if (res.ok && data && data.ok) {
      trackLead(payload.kind);
      return { ok: true, reference: String(data.reference || '') };
    }
    return { ok: false, error: (data && data.error) || `Erreur serveur (${res.status})` };
  } catch {
    return { ok: false, error: 'Connexion impossible' };
  }
}

/** Message WhatsApp pré-rempli, utilisé comme solution de repli si l'envoi échoue. */
export function whatsappFallbackUrl(p: LeadPayload): string {
  const lines = [
    p.kind === 'rendez-vous' ? 'Bonjour, je souhaite prendre rendez-vous.' : 'Bonjour,',
    p.typeIntervention ? `Intervention : ${p.typeIntervention}` : '',
    p.motoMarque ? `Moto : ${[p.motoMarque, p.motoModele, p.motoAnnee].filter(Boolean).join(' ')}` : '',
    p.description ? `Détails : ${p.description}` : '',
    p.dateSouhaitee ? `Date souhaitée : ${p.dateSouhaitee}` : '',
    `${[p.prenom, p.nom].filter(Boolean).join(' ')}${p.telephone ? ` — ${p.telephone}` : ''}`,
  ].filter(Boolean);
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/** Envoie un événement de conversion aux outils de mesure s'ils sont installés (après consentement). */
function trackLead(kind: LeadKind) {
  const w = window as unknown as {
    gtag?: (...a: unknown[]) => void;
    fbq?: (...a: unknown[]) => void;
    umami?: { track: (n: string, d?: object) => void };
  };
  try {
    w.umami?.track('Demande', { type: kind });
    w.gtag?.('event', 'generate_lead', { lead_type: kind });
    w.fbq?.('track', 'Lead', { content_category: kind });
  } catch {
    /* mesure optionnelle */
  }
}
