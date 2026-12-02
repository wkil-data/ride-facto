import { BLOG_ARTICLES } from '../data/blogArticles';
import { SITE } from '../config/site';
import { Route, viewPath } from './routes';

export interface PageSeo {
  title: string;
  description: string;
  path: string;
}

const PAGES: Record<string, Omit<PageSeo, 'path'>> = {
  home: {
    title: 'Ride Factory Mons — Garage moto multimarque, ADN tout-terrain',
    description:
      'Garage moto à Mons : entretien, réparation, diagnostic, réfection moteur, pneus et préparation. Toutes motos, spécialiste enduro, motocross et trail. 0470/55.66.96.',
  },
  services: {
    title: 'Entretien, réparation et pneus moto à Mons | Ride Factory',
    description:
      'Entretien toutes marques, diagnostic, réfection moteur 2T et 4T, pneus et bib mousse, préparation voyage et compétition à Mons, Hainaut.',
  },
  motos: {
    title: 'Contrôle avant achat d’une moto d’occasion à Mons | Ride Factory',
    description:
      'Vous achetez une moto d’occasion ? Faites-la contrôler par l’atelier Ride Factory à Mons avant de signer : moteur, partie cycle, transmission, freinage.',
  },
  contact: {
    title: 'Rendez-vous et contact — garage moto Mons | Ride Factory',
    description: `Prenez rendez-vous à l’atelier Ride Factory, ${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}. Téléphone et WhatsApp ${SITE.phoneDisplay}.`,
  },
  blog: {
    title: 'Conseils mécanique moto et tout-terrain | Blog Ride Factory',
    description:
      'Guides d’atelier par Ride Factory Mons : entretien enduro, pneus et bib mousse, suspensions, préparation trail et remise en route.',
  },
};

export function seoFor(route: Route): PageSeo {
  if (route.view === 'blog' && route.blogSlug) {
    const art = BLOG_ARTICLES.find((a) => a.slug === route.blogSlug);
    if (art) {
      return { title: art.metaTitle, description: art.metaDescription, path: viewPath('blog', art.slug) };
    }
  }
  const page = PAGES[route.view] ?? PAGES.home;
  return { ...page, path: viewPath(route.view) };
}

/** Met à jour title, description, canonical et balises sociales côté navigateur. */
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
}
