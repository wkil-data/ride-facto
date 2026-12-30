/**
 * Faits officiels de Ride Factory, utilisés partout sur le site.
 * Toute valeur marquée "À VALIDER" doit être confirmée par l'atelier (voir BUSINESS_CONTEXT.md).
 */
export const SITE = {
  name: 'Ride Factory',
  url: 'https://ride-factory.be',
  phoneDisplay: '0472/98.72.53',
  phoneE164: '+32472987253',
  whatsapp: '32472987253',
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
  /** Fiche Google Business Profile (identifiant CID de la fiche, relevé sur Google Maps le 2026-12-16). */
  googleBusinessUrl: 'https://maps.google.com/?cid=10777884390480990321',
  /** Point d'entrée PHP qui transmet les demandes par email (public/api/lead.php). */
  leadEndpoint: '/api/lead.php',
  /**
   * Page de réservation en ligne Fleety (https://app.fleety.solutions/reserver/<identifiant>), affichée dans /rendez-vous.
   * Vide : /rendez-vous n'existe pas et les boutons de rendez-vous ouvrent le formulaire de demande.
   */
  reservationUrl: 'https://app.fleety.solutions/reserver/4c1bca107d9b9a00' as string,
  /**
   * Les fiches motos actuelles sont des exemples générés (photos IA, annonces non confirmées).
   * Tant que le stock réel n'est pas saisi, la page Motos affiche un service d'inspection / recherche
   * au lieu d'annonces fictives. Passer à true uniquement avec de vraies motos et de vraies photos.
   */
  showBikeListings: false,
  /**
   * Outils de mesure (identifiants publics, pas des secrets).
   * umamiId : mesure d'audience sans cookie (umami.is), chargée pour tous, aucune donnée personnelle.
   * ga4Id / metaPixelId : déposent des cookies, chargés seulement après accord dans le bandeau.
   */
  analytics: {
    umamiId: '' as string, // identifiant du site dans Umami (À COMPLÉTER : compte du gérant)
    ga4Id: '' as string, // ex. G-XXXXXXXXXX
    metaPixelId: '1114718744867928' as string, // pixel « Ride Factory site », compte publicitaire act_1686010579653192
  },
} as const;
