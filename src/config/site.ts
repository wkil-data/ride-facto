/**
 * Faits officiels de Ride Factory, utilisés partout sur le site.
 * Toute valeur marquée "À VALIDER" doit être confirmée par l'atelier (voir BUSINESS_CONTEXT.md).
 */
export const SITE = {
  name: 'Ride Factory',
  url: 'https://ride-factory.be',
  phoneDisplay: '0470/55.66.96',
  phoneE164: '+32470556696',
  whatsapp: '32470556696',
  email: 'info@ride-factory.be',
  address: {
    street: 'Petite Rue des Prés 1',
    postalCode: '7000',
    city: 'Mons',
    region: 'Hainaut',
    country: 'BE',
  },
  /** À VALIDER : horaires affichés depuis la première version du site. */
  hoursDisplay: 'Lun – Sam · 09:00 – 18:00',
  /**
   * Réseaux sociaux. Seuls les profils non démentis sont listés :
   * YouTube (@ridefactorymons) renvoyait une 404 le 2026-12-03, LinkedIn et X n'ont pas pu être confirmés.
   * Instagram et Facebook confirmés le 2026-12-15 par l'API Meta (compte relié à la page du garage).
   */
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/ride_factory.be' },
    { label: 'Facebook', url: 'https://www.facebook.com/1362881350245787' },
  ],
  /** Point d'entrée PHP qui transmet les demandes par email (public/api/lead.php). */
  leadEndpoint: '/api/lead.php',
  /**
   * Les fiches motos actuelles sont des exemples générés (photos IA, annonces non confirmées).
   * Tant que le stock réel n'est pas saisi, la page Motos affiche un service d'inspection / recherche
   * au lieu d'annonces fictives. Passer à true uniquement avec de vraies motos et de vraies photos.
   */
  showBikeListings: false,
  /**
   * Outils de mesure. Vides = rien n'est chargé et aucune bannière cookies n'apparaît (pas de cookie déposé).
   * Renseigner les identifiants pour activer la bannière de consentement et le chargement après accord.
   */
  analytics: {
    ga4Id: '' as string, // ex. G-XXXXXXXXXX
    metaPixelId: '' as string, // ex. 123456789012345
  },
} as const;
