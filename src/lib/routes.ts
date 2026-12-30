import { findArticle } from '../data/articles';
import { SERVICE_PAGES } from '../data/servicePages';
import { LANDING_PAGES } from '../data/landingPages';
import { LEGAL_PAGES } from '../data/legalPages';
import { SITE } from '../config/site';

export type View =
  | 'home'
  | 'services'
  | 'service'
  | 'contact'
  | 'blog'
  | 'landing'
  | 'zone'
  | 'faq'
  | 'glossaire'
  | 'legal'
  | 'rendezvous'
  | 'notfound';

export interface Route {
  view: View;
  /** Slug d'article, de page service ou de landing selon la vue. */
  slug?: string;
  /** @deprecated alias historique de slug pour le blog */
  blogSlug?: string;
}

const STATIC: Partial<Record<View, string>> = {
  home: '/',
  services: '/services',
  blog: '/blog',
  contact: '/contact',
  zone: '/zone-intervention',
  faq: '/faq',
  glossaire: '/glossaire',
  // Réservation en ligne Fleety : la page n'existe que si son adresse est renseignée.
  ...(SITE.reservationUrl ? { rendezvous: '/rendez-vous' } : {}),
};

/**
 * Anciennes URL fusionnées (301 permanentes). Source unique : utilisée par le routeur côté navigateur,
 * par le pré-rendu (qui écrit les règles dans dist/.htaccess) et par le contrôle SEO.
 */
export const REDIRECTS: Record<string, string> = {
  '/motos': '/services',
  '/controle-avant-achat-moto': '/services',
  '/remise-en-route-moto': '/services/remise-en-route',
  '/preparation-voyage': '/services/preparation-voyage-competition',
};

export function viewPath(view: string, slug?: string): string {
  if (view === 'blog' && slug) return `/blog/${slug}`;
  if (view === 'service' && slug) return `/services/${slug}`;
  if ((view === 'landing' || view === 'legal') && slug) return `/${slug}`;
  return STATIC[view as View] ?? '/';
}

export function routePath(r: Route): string {
  return viewPath(r.view, r.slug ?? r.blogSlug);
}

export function parsePath(pathname: string): Route {
  let clean = decodeURIComponent(pathname).replace(/\/+$/, '') || '/';
  if (REDIRECTS[clean]) clean = REDIRECTS[clean];
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice(6);
    return findArticle(slug) ? { view: 'blog', slug, blogSlug: slug } : { view: 'notfound' };
  }
  if (clean.startsWith('/services/')) {
    const slug = clean.slice(10);
    return SERVICE_PAGES.some((s) => s.slug === slug) ? { view: 'service', slug } : { view: 'notfound' };
  }
  const landing = LANDING_PAGES.find((l) => `/${l.slug}` === clean);
  if (landing) return { view: 'landing', slug: landing.slug };
  const legal = LEGAL_PAGES.find((l) => `/${l.slug}` === clean);
  if (legal) return { view: 'legal', slug: legal.slug };
  const match = (Object.entries(STATIC) as [View, string][]).find(([, p]) => p === clean);
  return { view: match ? match[0] : 'notfound' };
}

/** Toutes les URL à pré-rendre et à mettre dans le sitemap. */
export function allPaths(articleSlugs: string[]): string[] {
  return [
    ...Object.values(STATIC),
    ...SERVICE_PAGES.map((s) => `/services/${s.slug}`),
    ...LANDING_PAGES.map((l) => `/${l.slug}`),
    ...LEGAL_PAGES.map((l) => `/${l.slug}`),
    ...articleSlugs.map((s) => `/blog/${s}`),
  ] as string[];
}
