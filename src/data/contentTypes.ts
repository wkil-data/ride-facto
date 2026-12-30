/** Types des contenus éditoriaux du site. Le texte long est en Markdown simple : ## titre, ### sous-titre, - liste, **gras**, [lien](/chemin). */

export interface FaqItem {
  q: string;
  a: string;
}

export interface ServicePage {
  slug: 'entretien' | 'reparation-diagnostic' | 'refection-moteur' | 'pneus-bib-mousse' | 'preparation-voyage-competition' | 'remise-en-route';
  navTitle: string;
  metaTitle: string; // <= 60 caractères
  metaDescription: string; // 140-160 caractères
  kicker: string;
  h1: string;
  intro: string; // 2-3 phrases
  forWho: string[]; // 3-5 profils de motards / motos
  included: { title: string; text: string }[]; // 4-8 opérations
  signs: string[]; // quand venir : symptômes, échéances (sans intervalle universel)
  process: { title: string; text: string }[]; // 3-5 étapes
  body: string; // Markdown, 300-600 mots, conseils utiles
  faq: FaqItem[]; // 4-6
  relatedArticles: string[]; // slugs d'articles de blog
  bookingLabel: string; // libellé pré-rempli dans le formulaire de rendez-vous
}

export interface LandingPage {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  intro: string;
  bullets: string[]; // 4-6 bénéfices concrets, sans promesse chiffrée
  sections: { title: string; text: string }[]; // 2-4
  /** Points contrôlés, regroupés par famille (affichés en cartes). */
  checks?: { title: string; items: string[] }[];
  faq: FaqItem[]; // 3-5
  cta: string; // texte du bouton
  bookingLabel: string;
  /** Réservation Fleety intégrée dans la page (si SITE.reservationUrl) : les boutons y descendent. */
  reservation?: boolean;
  relatedService: ServicePage['slug'];
}

export interface ZoneArea {
  name: string; // ville
  note: string; // 1-2 phrases utiles : accès, axe, distance approximative à vérifier
}

export interface GlossaryEntry {
  term: string;
  definition: string; // 1-3 phrases
  related?: string; // chemin interne optionnel (/services/... ou /blog/...)
}
