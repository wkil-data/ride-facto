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
    slug: 'preparation-voyage',
    metaTitle: 'Préparation moto voyage à Mons : trail et pistes',
    metaDescription:
      "Préparer votre trail ou maxi-trail avant un voyage : révision, pneus, transmission, protections, kit de secours. Atelier moto à Mons, sur rendez-vous.",
    kicker: 'Voyage',
    h1: 'Préparer votre moto avant un voyage',
    intro:
      "Un voyage à moto, sur route ou sur pistes, se prépare en amont. Nous faisons le point sur votre moto en fonction de votre itinéraire et nous réalisons les opérations nécessaires avant le départ.",
    bullets: [
      'Bilan de la moto selon votre itinéraire et votre chargement',
      'Révision anticipée si l\'échéance tombe pendant le voyage',
      'Pneus et transmission évalués pour la distance prévue',
      'Montage de protections adaptées à votre moto',
      'Conseils pour un kit d\'outils et de pièces de secours',
    ],
    sections: [
      {
        title: 'Partir de votre itinéraire',
        text: "Distance, type de pistes, autonomie, charge : ces éléments déterminent la préparation. Un voyage sur route et un parcours de pistes n'appellent pas les mêmes choix de pneus ni les mêmes protections.",
      },
      {
        title: 'Ce que nous vérifions',
        text: "Entretien constructeur, transmission, freinage, roulements, suspensions, électricité et serrages. Nous distinguons ce qui est indispensable de ce qui est conseillé.",
      },
      {
        title: 'Anticiper',
        text: "Certaines pièces doivent être commandées. Prévoir la préparation tôt laisse le temps de rouler un peu avant le départ pour valider le tout.",
      },
    ],
    faq: [
      {
        q: 'Combien de temps avant le départ faut-il venir ?',
        a: "Le plus tôt possible, surtout si des pièces sont à commander. Le délai est à confirmer lors de la prise de rendez-vous.",
      },
      {
        q: 'Préparez-vous les maxi-trails ?',
        a: "Oui, trails et maxi-trails font partie de nos motos de prédilection. Indiquez le modèle lors de la prise de rendez-vous.",
      },
      {
        q: 'Pouvez-vous monter mes bagages et protections ?',
        a: "C'est à confirmer selon les pièces et leur compatibilité avec votre moto.",
      },
      {
        q: 'Que mettre dans le kit de secours ?',
        a: "Cela dépend de la moto et du parcours. Nous vous aidons à le constituer lors de la préparation.",
      },
    ],
    cta: 'Préparer mon voyage',
    bookingLabel: 'Préparation voyage',
    relatedService: 'preparation-voyage-competition',
  },
  {
    slug: 'remise-en-route-moto',
    metaTitle: 'Remise en route moto immobilisée à Mons',
    metaDescription:
      "Votre moto dort depuis des mois ou des années ? Remise en route méthodique à Mons : carburant, batterie, freins, pneus, fluides. Dépôt sur remorque possible.",
    kicker: 'Moto immobilisée',
    h1: 'Votre moto dort depuis longtemps ? Remettons-la en route correctement',
    intro:
      "Démarrer une moto restée longtemps à l'arrêt sans préparation peut causer des dégâts. Nous la remettons en route dans le bon ordre, après une inspection complète.",
    bullets: [
      'Inspection complète avant tout démarrage',
      'Circuit de carburant vidangé et nettoyé si nécessaire',
      'Fluides remplacés selon leur état',
      'Freins et pneus contrôlés avant l\'essai',
      'Dépôt sur remorque possible, sur rendez-vous',
    ],
    sections: [
      {
        title: 'Pourquoi ne pas la démarrer tout de suite',
        text: "Un carburant dégradé encrasse le carburateur ou les injecteurs, un moteur longtemps arrêté manque de lubrification au premier démarrage, et des freins grippés rendent l'essai dangereux.",
      },
      {
        title: 'Ce que nous faisons',
        text: "État des lieux, circuit de carburant, batterie et électricité, huiles et liquides, freinage, pneus et transmission, puis premier démarrage contrôlé et essai.",
      },
      {
        title: 'Motos anciennes',
        text: "Pour une moto ancienne, nous évaluons avec vous la disponibilité des pièces avant de lancer les travaux.",
      },
    ],
    faq: [
      {
        q: 'Ma moto n\'a pas roulé depuis cinq ans, est-ce récupérable ?',
        a: "Souvent, oui, mais seule une inspection permet de le dire. Évitez de la démarrer avant.",
      },
      {
        q: 'Combien coûte une remise en route ?',
        a: "Cela dépend de l'état de la moto. Un devis est établi après inspection.",
      },
      {
        q: 'Puis-je amener la moto sur remorque ?',
        a: "Oui, sur rendez-vous.",
      },
    ],
    cta: 'Faire remettre ma moto en route',
    bookingLabel: 'Remise en route',
    relatedService: 'remise-en-route',
  },
  {
    slug: 'controle-avant-achat-moto',
    metaTitle: 'Contrôle avant achat moto d\'occasion à Mons',
    metaDescription:
      "Vous achetez une moto d'occasion, route ou tout-terrain ? Faites-la contrôler à l'atelier à Mons avant de signer : moteur, partie cycle, transmission, freins.",
    kicker: 'Achat d\'occasion',
    h1: 'Faire contrôler une moto d\'occasion avant de l\'acheter',
    intro:
      "Une moto d'occasion, surtout tout-terrain, peut cacher une usure importante. Un contrôle à l'atelier avant l'achat vous donne un avis technique pour décider en connaissance de cause.",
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
        text: "Le contrôle nécessite l'accord du vendeur et la présence de la moto à l'atelier. Les modalités sont à convenir lors de la prise de rendez-vous.",
      },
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
