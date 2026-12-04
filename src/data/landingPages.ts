import { LandingPage } from './contentTypes';

/**
 * Pages d'atterrissage saisonnières et thématiques.
 * Aucune promesse chiffrée : délais et tarifs sont toujours à confirmer par l'atelier.
 */
export const LANDING_PAGES: LandingPage[] = [
  {
    slug: 'hivernage',
    metaTitle: 'Hivernage moto à Mons : préparer le remisage',
    metaDescription:
      "Préparer votre moto pour l'hiver à Mons : nettoyage, carburant, batterie, pneus, révision avant remisage. Atelier moto multimarque, sur rendez-vous.",
    kicker: 'Hivernage',
    h1: "Hivernage moto : préparer votre moto avant l'hiver",
    intro:
      "Une moto bien remisée repart sans mauvaise surprise au printemps. L'atelier RIDE FACTORY à Mons vous aide à préparer le remisage et à profiter de la période plus calme pour faire l'entretien.",
    bullets: [
      'Nettoyage et protection contre la corrosion avant le remisage',
      'Conseils sur le carburant et le circuit d\'alimentation',
      'Batterie contrôlée et conseils de maintien en charge',
      'Révision réalisée hors saison, avant la reprise',
      'Liste des pièces à prévoir pour le printemps',
    ],
    sections: [
      {
        title: 'Rouler l\'hiver ou remiser',
        text: "Si vous roulez l'hiver, le sel et l'humidité exigent un nettoyage régulier et une protection des parties métalliques. Si vous remisez, quelques précautions évitent l'essentiel des pannes de printemps : carburant, batterie, pneus et protection anticorrosion.",
      },
      {
        title: 'Faire l\'entretien maintenant',
        text: "L'hiver est un bon moment pour la révision, la transmission, les pneus ou une réfection moteur sur une moto de tout-terrain. Vous repartez au printemps avec une moto prête, sans attendre la reprise de saison.",
      },
      {
        title: 'Vidanger avant ou après',
        text: "Une huile usagée contient des résidus de combustion. Beaucoup de mécaniciens préfèrent vidanger avant le remisage. Le bon choix dépend de votre moto et de l'échéance d'entretien : nous en discutons avec vous.",
      },
    ],
    faq: [
      {
        q: 'Faut-il vidanger avant de remiser sa moto ?',
        a: "C'est souvent conseillé pour ne pas laisser une huile usagée dans le moteur pendant des mois. La décision dépend de l'échéance d'entretien de votre moto.",
      },
      {
        q: 'Que faire de la batterie pendant l\'hiver ?',
        a: "La maintenir en charge avec un chargeur de maintien adapté, ou la stocker chargée au sec et la recharger périodiquement, selon les recommandations du fabricant.",
      },
      {
        q: 'Gardez-vous les motos pendant l\'hiver ?',
        a: "Le gardiennage n'est pas confirmé à ce jour. Renseignez-vous lors de la prise de rendez-vous.",
      },
      {
        q: 'Quand prendre rendez-vous pour une révision d\'hiver ?',
        a: "Dès que vous arrêtez de rouler. Les disponibilités sont à confirmer lors de la prise de rendez-vous.",
      },
    ],
    cta: 'Prendre rendez-vous pour l\'hivernage',
    bookingLabel: 'Hivernage / révision d\'hiver',
    relatedService: 'entretien',
  },
  {
    slug: 'preparation-printemps',
    metaTitle: 'Préparation moto printemps à Mons : reprise de saison',
    metaDescription:
      "Préparer votre moto pour la reprise : révision, pneus, freins, batterie, transmission. Atelier moto multimarque à Mons, route et tout-terrain, sur rendez-vous.",
    kicker: 'Reprise de saison',
    h1: 'Préparer votre moto pour le printemps',
    intro:
      "Après l'hiver, une moto mérite un contrôle avant de reprendre la route ou les pistes. Nous vérifions les points essentiels pour que la reprise se fasse en sécurité.",
    bullets: [
      'Contrôle des pneus : usure, âge, pression',
      'Freinage vérifié : plaquettes, disques, liquide',
      'Batterie et démarrage contrôlés',
      'Transmission inspectée et réglée',
      'Entretien réalisé si l\'échéance du constructeur est atteinte',
    ],
    sections: [
      {
        title: 'Les points à contrôler',
        text: "Pneus, freins, batterie, transmission, niveaux et éclairage sont les premiers postes affectés par une période d'arrêt. Une moto remisée sans préparation peut aussi souffrir d'un carburant dégradé.",
      },
      {
        title: 'Anticiper la reprise',
        text: "Au printemps, beaucoup de motards reprennent en même temps. Prendre rendez-vous tôt vous laisse le temps de commander les pièces nécessaires avant les premières sorties.",
      },
      {
        title: 'Après une longue immobilisation',
        text: "Si la moto n'a pas roulé depuis longtemps, une remise en route complète est plus adaptée qu'un simple contrôle. Voir notre service de remise en route.",
      },
    ],
    faq: [
      {
        q: 'Ma moto a passé l\'hiver au garage, faut-il la faire contrôler ?',
        a: "Un contrôle des pneus, des freins, de la batterie et de la transmission est recommandé avant la reprise, surtout si le remisage n'a pas été préparé.",
      },
      {
        q: 'Combien de temps faut-il prévoir ?',
        a: "Cela dépend du contrôle et des éventuelles pièces à remplacer. Les délais sont à confirmer lors de la prise de rendez-vous.",
      },
      {
        q: 'Le contrôle remplace-t-il l\'entretien ?',
        a: "Non. Si l'échéance du carnet constructeur est atteinte, l'entretien prévu doit être réalisé.",
      },
    ],
    cta: 'Préparer ma reprise',
    bookingLabel: 'Préparation printemps',
    relatedService: 'entretien',
  },
  {
    slug: 'controle-avant-achat-moto',
    metaTitle: 'Contrôle avant achat moto d\'occasion à Mons',
    metaDescription:
      "Vous achetez une moto d'occasion, route ou tout-terrain ? Faites-la contrôler à l'atelier à Mons avant de signer : moteur, partie cycle, transmission, freins.",
    kicker: 'Achat d\'occasion',
    h1: 'Faire contrôler une moto d\'occasion avant de l\'acheter',
    intro:
      "Une moto d'occasion, surtout tout-terrain, peut cacher une usure importante. Un contrôle en 32 points à l'atelier, avant l'achat, vous donne un avis technique pour décider en connaissance de cause.",
    bullets: [
      'Avis technique indépendant sur l\'état de la moto',
      'Contrôle du moteur, de la partie cycle et de la transmission',
      'Repérage des pièces d\'usure à prévoir à court terme',
      'Vérification de la cohérence entre historique et état constaté',
      'Une base concrète pour discuter avec le vendeur',
    ],
    sections: [
      {
        title: 'Ce que nous contrôlons',
        text: "Moteur (démarrage, bruits, fuites, compression selon le modèle), partie cycle (roulements, direction, bras oscillant, biellettes), suspensions, freinage, transmission, pneus et électricité. Le contrôle se fait sans démontage lourd.",
      },
      {
        title: 'Ce que le contrôle ne peut pas garantir',
        text: "Un contrôle avant achat donne un état à un instant donné. Il ne remplace pas une garantie et ne peut pas révéler tout ce qui demanderait un démontage complet.",
      },
      {
        title: 'Organiser le contrôle',
        text: "Envoyez-nous la marque, le modèle, l'année et le lien de l'annonce. Le contrôle nécessite l'accord du vendeur et la présence de la moto à l'atelier : nous convenons d'un créneau avec vous et, si possible, avec le vendeur. Demandez toujours les factures d'entretien, le contrôle ne remplace pas l'historique.\n\nPour préparer la visite, lisez notre [guide d'achat d'une moto tout-terrain d'occasion](/blog/guide-achat-moto-occasion-tout-terrain-32-points-controle-atelier).",
      },
    ],
    checks: [
      { title: 'Moteur', items: ['Démarrage à froid et à chaud', 'Bruits, fumées et fuites', 'Compression selon le type de moteur', "Historique d'entretien présenté"] },
      { title: 'Partie cycle', items: ['Fourche et amortisseur : fuites, jeu, fonctionnement', 'Roulements de roues, de colonne et de biellettes', 'Cadre et bras oscillant : traces de choc ou de réparation'] },
      { title: 'Transmission et freinage', items: ['Chaîne, pignon et couronne', 'Embrayage', 'Disques, plaquettes et liquide de frein'] },
      { title: 'Électricité et usage', items: ["Démarreur, charge et éclairage", "Compteur d'heures ou kilométrage cohérent", 'Pneus et état général'] },
    ],
    faq: [
      {
        q: 'Le vendeur doit-il être présent ?',
        a: "Ce n'est pas obligatoire, mais son accord est nécessaire pour que la moto soit amenée et contrôlée. Les modalités sont à convenir lors de la prise de rendez-vous.",
      },
      {
        q: 'Combien de temps dure le contrôle ?',
        a: "Cela dépend de la moto. La durée est à confirmer lors de la prise de rendez-vous.",
      },
      {
        q: 'Recevrai-je un compte rendu ?',
        a: "Oui, nous vous expliquons ce que nous avons constaté et les points à prévoir. La forme du compte rendu est à confirmer avec l'atelier.",
      },
      {
        q: 'Contrôlez-vous aussi les motos de route ?',
        a: "Oui, route comme tout-terrain.",
      },
    ],
    cta: 'Faire contrôler une moto',
    bookingLabel: 'Contrôle avant achat',
    relatedService: 'reparation-diagnostic',
  },
];
