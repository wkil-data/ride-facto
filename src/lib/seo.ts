import { findArticle } from '../data/articles';
import { SERVICE_PAGES } from '../data/servicePages';
import { LANDING_PAGES } from '../data/landingPages';
import { LEGAL_PAGES } from '../data/legalPages';
import { FAQ_GROUPS } from '../data/faq';
import { ZONE_FAQ } from '../data/zone';
import { FaqItem } from '../data/contentTypes';
import { SITE } from '../config/site';
import { Route, routePath } from './routes';

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  /** Données structurées propres à la page (en plus de MotorcycleRepair et WebSite). */
  jsonLd?: object[];
  breadcrumb?: { name: string; path: string }[];
}

const PAGES: Record<string, Omit<PageSeo, 'path'>> = {
  home: {
    title: 'Garage moto à Mons : mécanicien toutes marques | Ride Factory',
    description:
      'Garage et mécanicien moto à Mons : entretien, réparation, diagnostic, réfection moteur, pneus. Toutes marques, spécialiste enduro, motocross et trail.',
  },
  services: {
    title: 'Entretien, réparation et pneus moto à Mons | Ride Factory',
    description:
      'Entretien toutes marques, diagnostic, réfection moteur 2T et 4T, pneus et bib mousse, préparation voyage et compétition, remise en route à Mons, Hainaut.',
  },
  contact: {
    title: 'Rendez-vous et contact — garage moto Mons | Ride Factory',
    description: `Prenez rendez-vous à l’atelier Ride Factory, ${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}. Téléphone et WhatsApp ${SITE.phoneDisplay}.`,
  },
  blog: {
    title: 'Conseils mécanique moto et tout-terrain | Blog Ride Factory',
    description:
      'Guides d’atelier par Ride Factory Mons : entretien enduro et motocross, pneus et bib mousse, suspensions, préparation trail et remise en route.',
  },
  zone: {
    title: 'Garage moto pour le Hainaut : Mons, Tournai, Charleroi | Ride Factory',
    description:
      'Motards de Mons, Saint-Ghislain, Ath, Tournai, La Louvière, Binche, Charleroi ou Soignies : comment déposer votre moto à l’atelier Ride Factory à Mons.',
  },
  faq: {
    title: 'Questions fréquentes — atelier moto Ride Factory Mons',
    description:
      'Rendez-vous, dépôt de la moto, entretien, pneus, préparation voyage, devis : les réponses aux questions les plus posées à l’atelier Ride Factory à Mons.',
  },
  rendezvous: {
    title: 'Prendre rendez-vous en ligne — garage moto Mons | Ride Factory',
    description:
      'Choisissez la prestation, le jour et l’heure de votre passage à l’atelier Ride Factory à Mons : entretien, révision, pneus, bilan. Réponse par e-mail.',
  },
  glossaire: {
    title: 'Glossaire de la mécanique moto tout-terrain | Ride Factory',
    description:
      'Bib mousse, segmentation, SAG, power valve, jeu aux soupapes : les termes de la mécanique moto enduro, motocross et trail expliqués simplement.',
  },
  notfound: {
    title: 'Page introuvable | Ride Factory',
    description: 'Cette page n’existe pas ou a été déplacée.',
    noindex: true,
  },
};

const faqLd = (items: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const garageRef = { '@id': `${SITE.url}/#garage` };

export function seoFor(route: Route): PageSeo {
  const path = routePath(route);
  const slug = route.slug ?? route.blogSlug;

  if (route.view === 'blog' && slug) {
    const art = findArticle(slug);
    if (art) {
      return {
        title: art.metaTitle,
        description: art.metaDescription,
        path,
        breadcrumb: [{ name: 'Blog', path: '/blog' }, { name: art.title, path }],
      };
    }
  }
  if (route.view === 'service' && slug) {
    const s = SERVICE_PAGES.find((x) => x.slug === slug);
    if (s) {
      return {
        title: s.metaTitle,
        description: s.metaDescription,
        path,
        breadcrumb: [{ name: 'Services', path: '/services' }, { name: s.navTitle, path }],
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: s.h1,
            serviceType: s.navTitle,
            description: s.metaDescription,
            provider: garageRef,
            areaServed: { '@type': 'AdministrativeArea', name: 'Hainaut' },
            url: SITE.url + path,
          },
          faqLd(s.faq),
        ],
      };
    }
  }
  if (route.view === 'landing' && slug) {
    const l = LANDING_PAGES.find((x) => x.slug === slug);
    if (l) {
      return {
        title: l.metaTitle,
        description: l.metaDescription,
        path,
        breadcrumb: [{ name: l.kicker, path }],
        jsonLd: [faqLd(l.faq)],
      };
    }
  }
  if (route.view === 'legal' && slug) {
    const p = LEGAL_PAGES.find((x) => x.slug === slug);
    if (p) {
      return { title: p.metaTitle, description: p.metaDescription, path, breadcrumb: [{ name: p.title, path }] };
    }
  }
  const base = PAGES[route.view] ?? PAGES.notfound;
  const seo: PageSeo = { ...base, path };
  if (route.view === 'faq') seo.jsonLd = [faqLd(FAQ_GROUPS.flatMap((g) => g.items))];
  if (route.view === 'zone') seo.jsonLd = [faqLd(ZONE_FAQ)];
  if (route.view !== 'home' && route.view !== 'notfound') {
    seo.breadcrumb = [{ name: base.title.split(/ [|—] /)[0], path }];
  }
  return seo;
}

/** Met à jour title, description, canonical, robots et balises sociales côté navigateur. */
export function applySeo(seo: PageSeo) {
  document.title = seo.title;
  const url = SITE.url + seo.path;
  const set = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };
  set('meta[name="description"]', 'content', seo.description);
  set('meta[property="og:title"]', 'content', seo.title);
  set('meta[property="og:description"]', 'content', seo.description);
  set('meta[property="og:url"]', 'content', url);
  set('meta[name="twitter:title"]', 'content', seo.title);
  set('meta[name="twitter:description"]', 'content', seo.description);
  set('link[rel="canonical"]', 'href', url);
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.setAttribute('href', url));
  set('meta[name="robots"]', 'content', seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
}
