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
  {
    slug: 'offres',
    metaTitle: "Offres de l'atelier moto à Mons : bilan reprise offert",
    metaDescription:
      "Bilan de reprise offert, révision d'hiver, forfaits d'entretien enduro et trail, parrainage : les offres de l'atelier moto RIDE FACTORY à Mons.",
    kicker: 'Offres',
    h1: "Les offres de l'atelier\u00a0: bilan reprise offert, révision d'hiver et forfaits",
    intro:
      "Cinq façons de faire entretenir votre moto à Mons au bon moment, sans surprise sur la facture. Toutes les offres se font sur rendez-vous ; les conditions et les disponibilités vous sont précisées à la prise de rendez-vous, et aucun travail n'est réalisé sans devis accepté.",
    bullets: [
      'Bilan de reprise de saison offert, sans engagement',
      "Révision d'hiver : l'entretien complet pendant la période calme",
      "Forfait d'entretien enduro, 2 temps et 4 temps",
      "Forfait d'entretien trail, avant vos sorties et vos voyages",
      'Parrainage : une prestation offerte à vous et à votre proche',
    ],
    sections: [
      {
        title: 'Bilan de reprise de saison offert',
        text: "Avant de reprendre la route ou les pistes, nous contrôlons les points essentiels : pneus, freinage, batterie, transmission, niveaux et éclairage. Le contrôle est offert. Si des travaux sont nécessaires, vous recevez un devis et vous décidez librement. [Réservez votre bilan offert en ligne](/bilan-offert).",
      },
      {
        title: "Révision d'hiver",
        text: "L'hiver est le moment idéal pour l'entretien complet : vous n'êtes pas privé de votre moto pendant la saison et vous repartez au printemps avec une moto prête. Le contenu de la révision suit le carnet de votre constructeur ; le devis vous est remis avant toute intervention.",
      },
      {
        title: "Forfait d'entretien enduro",
        text: "Vidange, filtre à air, transmission, freinage, roues, commandes et serrage général, selon une liste de contrôle complète. La main-d'œuvre est forfaitaire, les pièces sont facturées au réel. Une enduro s'use en heures : un entretien à temps coûte bien moins qu'une casse moteur.",
      },
      {
        title: "Forfait d'entretien trail",
        text: "Une révision complète avant vos sorties et vos voyages, du moteur aux suspensions. Main-d'œuvre forfaitaire selon le type de moto, pièces au réel, devis avant toute intervention.",
      },
      {
        title: 'Parrainage',
        text: "Vous recommandez l'atelier à un proche : à sa première intervention, une prestation est offerte à chacun de vous deux. Il suffit qu'il indique votre nom lors de sa demande. La prestation offerte et les conditions vous sont précisées à l'atelier.",
      },
    ],
    faq: [
      {
        q: 'Le bilan de reprise est-il vraiment offert ?',
        a: "Oui, le contrôle est offert et sans engagement. Si des travaux sont nécessaires, vous recevez un devis et vous décidez librement.",
      },
      {
        q: 'Quel est le prix des forfaits enduro et trail ?',
        a: "La main-d'œuvre est forfaitaire et dépend du type de moto (2 temps ou 4 temps, monocylindre ou bicylindre). Le prix vous est communiqué lors de votre demande ; les pièces sont facturées au réel.",
      },
      {
        q: 'Jusqu’à quand les offres sont-elles valables ?',
        a: "Les dates et les places disponibles vous sont précisées lors de la prise de rendez-vous.",
      },
      {
        q: 'Comment profiter d’une offre ?',
        a: "Indiquez l'offre dans votre demande : formulaire du site, appel ou WhatsApp au 0472 98 72 53. Nous vous proposons un créneau à l'atelier de Mons.",
      },
    ],
    cta: 'Profiter d’une offre',
    bookingLabel: 'Offre atelier',
    relatedService: 'entretien',
  },
  {
    // Page d'arrivée des publicités « bilan offert » : réservation Fleety intégrée.
    slug: 'bilan-offert',
    metaTitle: 'Bilan moto offert à Mons : réservez votre créneau en ligne',
    metaDescription:
      "Bilan de reprise offert et sans engagement à l'atelier RIDE FACTORY à Mons : pneus, freins, batterie, transmission, niveaux, éclairage. Réservez en ligne.",
    kicker: 'Bilan offert',
    h1: 'Bilan de reprise offert : votre moto contrôlée avant de rouler',
    intro:
      "Pneus, freinage, batterie, transmission, niveaux, éclairage : l'atelier RIDE FACTORY à Mons contrôle les points essentiels de votre moto, gratuitement et sans engagement. Choisissez votre créneau en ligne, l'atelier vous confirme le rendez-vous par e-mail.",
    bullets: [
      'Contrôle offert et sans engagement',
      'Les points essentiels : pneus, freins, batterie, transmission, niveaux, éclairage',
      'Un devis si des travaux sont nécessaires : vous décidez librement',
      'Toutes motos et toutes marques, spécialité tout-terrain',
      'Réservation en ligne, confirmation par e-mail',
      'Atelier au centre de Mons, accès E19/E42, stationnement remorque',
    ],
    checks: [
      { title: 'Pneus et freinage', items: ['Usure et état des pneus', 'Pression des pneus', 'Plaquettes et disques de frein', 'Liquide de frein'] },
      { title: 'Batterie et éclairage', items: ['Charge de la batterie', 'Phare, feux et clignotants'] },
      { title: 'Transmission', items: ['Tension de la chaîne', 'Usure de la chaîne, de la couronne et du pignon'] },
      { title: 'Niveaux', items: ['Huile moteur', 'Liquide de refroidissement', 'Liquide de frein et d’embrayage'] },
    ],
    sections: [
      {
        title: 'Pourquoi un bilan avant de reprendre',
        text: "Après quelques semaines ou quelques mois à l'arrêt, une moto perd un peu de tout : la batterie se décharge, les pneus perdent de la pression, la chaîne sèche et le liquide de frein vieillit. Rien de spectaculaire, mais ce sont ces détails qui gâchent une première sortie, ou la rendent dangereuse. Le bilan les repère avant vous.",
      },
      {
        title: 'Comment se passe le bilan',
        text: "Vous choisissez votre créneau en ligne et l'atelier vous confirme le rendez-vous par e-mail. Le jour venu, vous déposez votre moto à Mons : le mécanicien contrôle chaque point et vous explique ce qu'il a constaté. Si des travaux sont nécessaires, vous recevez un devis et vous décidez librement : rien n'est fait sans votre accord.",
      },
      {
        title: 'Spécialité tout-terrain, toutes motos acceptées',
        text: "Enduro, motocross, trail, rallye raid : le tout-terrain est notre spécialité, mais l'atelier accueille toutes les motos et toutes les marques, de KTM, Husqvarna, GasGas, Sherco et Beta à Honda, Yamaha, Kawasaki et Suzuki.",
      },
    ],
    faq: [
      {
        q: 'Le bilan est-il vraiment offert ?',
        a: "Oui. Le contrôle est offert et sans engagement. Si des travaux sont nécessaires, vous recevez un devis et vous décidez librement.",
      },
      {
        q: 'Quelles motos acceptez-vous ?',
        a: 'Toutes les motos et toutes les marques. Le tout-terrain est notre spécialité : enduro, motocross, trail et rallye raid.',
      },
      {
        q: 'Comment réserver ?',
        a: "Choisissez le bilan, puis le jour et l'heure dans le calendrier de cette page. L'atelier vous confirme le rendez-vous par e-mail. Vous préférez en parler ? Appelez-nous ou écrivez-nous sur WhatsApp au 0472 98 72 53.",
      },
      {
        q: 'Puis-je annuler mon rendez-vous ?',
        a: "Oui. L'e-mail de réservation contient un lien pour l'annuler. Pour changer de jour, annulez puis choisissez un autre créneau, ou appelez-nous.",
      },
      {
        q: 'Jusqu’à quand l’offre est-elle valable ?',
        a: 'Les créneaux disponibles s’affichent dans le calendrier. Les conditions de l’offre vous sont précisées par l’atelier à la confirmation du rendez-vous.',
      },
    ],
    cta: 'Réserver mon bilan offert',
    bookingLabel: 'Bilan reprise offert',
    relatedService: 'remise-en-route',
    reservation: true,
  },
  ...BRAND_PAGES,
];
