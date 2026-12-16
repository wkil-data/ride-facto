import { LandingPage } from './contentTypes';
import { BRAND_PAGES } from './brandPages';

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
  ...BRAND_PAGES,
];
