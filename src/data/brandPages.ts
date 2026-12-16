import { LandingPage } from './contentTypes';

/**
 * Pages par marque (recherches « garage KTM Mons », « entretien Husqvarna »…).
 * Atelier indépendant : jamais présenté comme concessionnaire ou agréé. Aucune prestation hors CLAUDE.md section 0
 * (pas de suspensions tant que l'atelier ne l'a pas confirmé), aucun prix, aucun délai.
 */
const INDEPENDANT = (marque: string) => ({
  title: 'Un atelier indépendant',
  text: `Ride Factory n'est pas concessionnaire ${marque} : nous sommes un atelier multimarque spécialisé tout-terrain. Chaque intervention fait l'objet d'un devis ou d'un ordre de réparation validé par vous avant le début des travaux, et les pièces d'usure remplacées vous sont rendues.`,
});

const FAQ_CONCESSION = (marque: string) => ({
  q: `Êtes-vous concessionnaire ${marque} ?`,
  a: `Non. Ride Factory est un atelier indépendant multimarque. Nous entretenons et réparons les ${marque} comme toutes les motos, avec une spécialité tout-terrain.`,
});

const FAQ_GARANTIE = (marque: string) => ({
  q: `Ma ${marque} est sous garantie : puis-je la faire entretenir chez vous ?`,
  a: "Les conditions de garantie dépendent du constructeur et de votre contrat : vérifiez-les avant l'entretien. Nous suivons le plan d'entretien du constructeur et vous remettons une facture détaillée de chaque intervention.",
});

export const BRAND_PAGES: LandingPage[] = [
  {
    slug: 'garage-ktm',
    metaTitle: 'Garage KTM à Mons : entretien et réparation | Ride Factory',
    metaDescription:
      'Entretien, réparation et préparation de KTM à Mons : EXC, SX, Freeride, 690 Enduro, Adventure. Atelier moto indépendant spécialisé tout-terrain.',
    kicker: 'KTM',
    h1: 'Entretien et réparation KTM à Mons',
    intro:
      "Enduro, cross ou voyage : les KTM sont au cœur de notre activité tout-terrain. Ride Factory, atelier indépendant à Mons, entretient et répare votre KTM selon le plan d'entretien du constructeur, avec le soin qu'exige une moto de compétition.",
    bullets: [
      "Révisions au kilométrage ou aux heures moteur, selon le plan d'entretien KTM",
      'Moteurs 2 temps et 4 temps : piston, segmentation, embrayage, distribution',
      'Injection 2 temps (TPI, TBI) et injection 4 temps : diagnostic et réglages',
      'Transmission, freins, roulements et biellettes contrôlés',
      "Pneus, bib mousse et tubeless montés à l'atelier",
      'Préparation enduro, rallye raid et voyage (690 Enduro R, Adventure)',
    ],
    sections: [
      {
        title: 'Des EXC aux Adventure',
        text: "Nous intervenons sur toute la gamme tout-terrain de KTM : EXC et EXC-F en enduro, SX et SX-F en cross, Freeride, 690 Enduro R, et les trails Adventure pour le voyage. Chaque modèle a ses points de vigilance : nous les connaissons et nous les contrôlons.",
      },
      {
        title: 'Le bon entretien au bon moment',
        text: "Sur une KTM de compétition, l'entretien se compte souvent en heures moteur plutôt qu'en kilomètres. Nous partons du plan d'entretien du constructeur et de votre usage réel (balade, compétition, voyage) pour décider de ce qui doit être fait maintenant et de ce qui peut attendre.",
      },
      INDEPENDANT('KTM'),
    ],
    faq: [
      FAQ_CONCESSION('KTM'),
      FAQ_GARANTIE('KTM'),
      {
        q: 'Quand refaire le haut moteur de mon EXC ?',
        a: "Cela dépend du modèle, de la cylindrée et de votre usage. Le manuel du constructeur donne les intervalles en heures moteur ; un compteur d'heures et un contrôle régulier permettent de décider au bon moment.",
      },
      {
        q: 'Travaillez-vous aussi sur les KTM routières ?',
        a: "Oui, l'atelier accepte toutes les motos. Notre spécialité reste le tout-terrain : enduro, cross, trail et rallye.",
      },
    ],
    cta: 'Prendre rendez-vous pour ma KTM',
    bookingLabel: 'Entretien / réparation KTM',
    relatedService: 'entretien',
  },
  {
    slug: 'garage-husqvarna',
    metaTitle: 'Entretien Husqvarna à Mons : TE, FE, TC, FC | Ride Factory',
    metaDescription:
      'Entretien et réparation de Husqvarna à Mons : TE, FE, TC, FC, 701 Enduro, Norden. Atelier moto indépendant spécialisé enduro, cross et trail.',
    kicker: 'Husqvarna',
    h1: 'Entretien et réparation Husqvarna à Mons',
    intro:
      "Les Husqvarna tout-terrain partagent une grande partie de leur technique avec KTM et GasGas, mais chaque modèle a ses réglages et ses points d'usure. Ride Factory, atelier indépendant à Mons, entretient votre Husqvarna selon le plan du constructeur.",
    bullets: [
      'TE et FE en enduro, TC et FC en cross : révisions selon les heures moteur',
      'Haut moteur 2 temps, distribution 4 temps, embrayage',
      'Injection 2 temps et 4 temps : diagnostic électronique',
      'Kit chaîne, freins, roulements de roues et de direction',
      'Pneus, bib mousse et tubeless',
      'Préparation enduro, rallye et voyage (701 Enduro, Norden)',
    ],
    sections: [
      {
        title: 'Toute la gamme tout-terrain',
        text: "TE et FE en enduro, TC et FC en cross, 701 Enduro, et le trail Norden pour le voyage. Nous intervenons aussi sur les modèles plus anciens, selon la disponibilité des pièces.",
      },
      {
        title: 'Une moto de compétition à suivre de près',
        text: "Une enduro ou une cross s'entretient au rythme de son usage. Nous vérifions les points qui s'usent vite en tout-terrain (filtre à air, transmission, freins, roulements) et nous vous disons ce qui peut attendre.",
      },
      INDEPENDANT('Husqvarna'),
    ],
    faq: [
      FAQ_CONCESSION('Husqvarna'),
      FAQ_GARANTIE('Husqvarna'),
      {
        q: 'Les pièces Husqvarna et KTM sont-elles les mêmes ?',
        a: "Beaucoup de pièces moteur et de partie-cycle sont communes entre les modèles équivalents des deux marques, mais pas toutes. Nous vérifions la référence exacte pour votre modèle et votre année.",
      },
    ],
    cta: 'Prendre rendez-vous pour ma Husqvarna',
    bookingLabel: 'Entretien / réparation Husqvarna',
    relatedService: 'entretien',
  },
  {
    slug: 'garage-gasgas',
    metaTitle: 'Entretien GasGas à Mons : EC, MC, EX | Ride Factory',
    metaDescription:
      'Entretien et réparation de GasGas à Mons : EC en enduro, MC en cross, EX en cross-country. Atelier moto indépendant spécialisé tout-terrain.',
    kicker: 'GasGas',
    h1: 'Entretien et réparation GasGas à Mons',
    intro:
      "Depuis son entrée dans le groupe KTM, GasGas propose des enduros EC, des cross MC et des EX pour le cross-country. Ride Factory entretient et répare votre GasGas, récente ou plus ancienne, avec une spécialité tout-terrain.",
    bullets: [
      'EC, MC et EX : révisions selon les heures moteur',
      'Moteurs 2 temps et 4 temps : piston, embrayage, distribution',
      "Diagnostic de l'injection et du circuit électrique",
      'Kit chaîne, freins, roulements, biellettes',
      'Pneus, bib mousse et tubeless',
      'Préparation enduro et rallye',
    ],
    sections: [
      {
        title: 'Récentes et plus anciennes',
        text: "Les GasGas récentes partagent leur base technique avec KTM et Husqvarna. Les modèles plus anciens, conçus en Espagne, ont leur propre technique : nous les entretenons aussi, selon la disponibilité des pièces.",
      },
      {
        title: 'Le bon entretien au bon moment',
        text: "Nous partons du plan d'entretien du constructeur et de votre pratique (balade, enduro, compétition) pour fixer avec vous ce qui doit être fait tout de suite et ce qui peut attendre la prochaine révision.",
      },
      INDEPENDANT('GasGas'),
    ],
    faq: [
      FAQ_CONCESSION('GasGas'),
      FAQ_GARANTIE('GasGas'),
      {
        q: 'Entretenez-vous les anciennes GasGas ?',
        a: "Oui. Indiquez le modèle et l'année lors de la prise de rendez-vous : nous vérifions la disponibilité des pièces avant l'intervention.",
      },
    ],
    cta: 'Prendre rendez-vous pour ma GasGas',
    bookingLabel: 'Entretien / réparation GasGas',
    relatedService: 'entretien',
  },
  {
    slug: 'garage-beta',
    metaTitle: 'Entretien Beta à Mons : RR, Xtrainer, RX | Ride Factory',
    metaDescription:
      'Entretien et réparation de motos Beta à Mons : RR 2 temps et 4 temps, Xtrainer, RX. Atelier moto indépendant spécialisé enduro et tout-terrain.',
    kicker: 'Beta',
    h1: 'Entretien et réparation Beta à Mons',
    intro:
      "Marque italienne reconnue en enduro, Beta propose des RR 2 temps et 4 temps, l'Xtrainer plus accessible et des RX pour le cross. Ride Factory entretient et répare votre Beta à Mons, de la révision à la réfection moteur.",
    bullets: [
      'Révisions des RR 2 temps et 4 temps, Xtrainer et RX',
      'Haut moteur 2 temps, distribution et embrayage 4 temps',
      'Carburation et injection : réglages et diagnostic',
      'Transmission, freins, roulements, biellettes',
      'Pneus, bib mousse et tubeless',
      'Préparation enduro et hard enduro',
    ],
    sections: [
      {
        title: "Une moto d'enduro qui se prépare",
        text: "Une Beta bien réglée est une moto facile et endurante. Avant une saison ou une épreuve, nous contrôlons le moteur, la transmission, les freins et les pneus, et nous adaptons l'équipement à votre terrain.",
      },
      {
        title: "Entretien au rythme de l'usage",
        text: "Balade, randonnée ou compétition : l'usure n'est pas la même. Nous partons du plan d'entretien du constructeur et des heures moteur réelles pour décider avec vous des interventions.",
      },
      INDEPENDANT('Beta'),
    ],
    faq: [
      FAQ_CONCESSION('Beta'),
      FAQ_GARANTIE('Beta'),
      {
        q: 'Entretenez-vous les Beta 2 temps comme les 4 temps ?',
        a: "Oui. Les deux techniques s'entretiennent différemment (haut moteur et mélange d'un côté, distribution et vidanges plus fréquentes de l'autre) : nous suivons le plan prévu pour votre modèle.",
      },
    ],
    cta: 'Prendre rendez-vous pour ma Beta',
    bookingLabel: 'Entretien / réparation Beta',
    relatedService: 'entretien',
  },
  {
    slug: 'garage-sherco',
    metaTitle: 'Entretien Sherco à Mons : SE, SEF | Ride Factory',
    metaDescription:
      'Entretien et réparation de Sherco à Mons : SE 2 temps, SEF 4 temps, préparation enduro et rallye. Atelier moto indépendant spécialisé tout-terrain.',
    kicker: 'Sherco',
    h1: 'Entretien et réparation Sherco à Mons',
    intro:
      "Conçues et fabriquées en France, les Sherco SE (2 temps) et SEF (4 temps) sont taillées pour l'enduro. Ride Factory, à Mons, entretient et répare votre Sherco et la prépare pour l'enduro ou le rallye raid.",
    bullets: [
      'Révisions des SE et SEF selon les heures moteur',
      'Haut moteur 2 temps, distribution 4 temps, embrayage',
      'Diagnostic électronique et réglages',
      'Transmission, freins, roulements, biellettes',
      'Pneus, bib mousse et tubeless',
      'Préparation enduro et rallye raid',
    ],
    sections: [
      {
        title: "L'enduro avant tout",
        text: "Les Sherco sont pensées pour le terrain difficile. Nous contrôlons en priorité ce qui souffre le plus en enduro : embrayage, transmission, freins, roulements et filtre à air.",
      },
      {
        title: 'Préparer une épreuve ou un rallye',
        text: "Avant une course ou un rallye raid, nous faisons le point complet sur la moto et préparons avec vous la liste des interventions et des pièces à prévoir.",
      },
      INDEPENDANT('Sherco'),
    ],
    faq: [
      FAQ_CONCESSION('Sherco'),
      FAQ_GARANTIE('Sherco'),
      {
        q: 'Préparez-vous les Sherco pour le rallye raid ?',
        a: "Oui, la préparation rallye raid fait partie de nos services. Le détail des travaux est fixé avec vous dans le devis.",
      },
    ],
    cta: 'Prendre rendez-vous pour ma Sherco',
    bookingLabel: 'Entretien / réparation Sherco',
    relatedService: 'preparation-voyage-competition',
  },
  {
    slug: 'garage-moto-japonaise',
    metaTitle: 'Garage Honda, Yamaha, Kawasaki, Suzuki à Mons',
    metaDescription:
      'Entretien et réparation de motos japonaises à Mons : Honda CRF et Africa Twin, Yamaha WR, YZ et Ténéré 700, Kawasaki KX, Suzuki RM-Z et DR.',
    kicker: 'Motos japonaises',
    h1: 'Honda, Yamaha, Kawasaki, Suzuki : entretien et réparation à Mons',
    intro:
      "Les motos japonaises sont réputées pour leur fiabilité, à condition d'être entretenues. Ride Factory, atelier indépendant à Mons, s'occupe de vos Honda, Yamaha, Kawasaki et Suzuki, sur route comme en tout-terrain.",
    bullets: [
      'Honda : CRF de cross et d’enduro, CRF300L, Africa Twin',
      'Yamaha : YZ, WR, Ténéré 700',
      'Kawasaki : KX, KLX',
      'Suzuki : RM-Z, DR, V-Strom',
      'Révision, réparation, diagnostic, pneus et préparation voyage',
    ],
    sections: [
      {
        title: 'Fiables, à condition de les entretenir',
        text: "Une moto japonaise bien suivie tient très longtemps. Nous suivons le plan d'entretien du constructeur et contrôlons les points qui s'usent en tout-terrain : transmission, freins, roulements, filtre à air.",
      },
      {
        title: 'Du cross au grand voyage',
        text: "Des YZ et CRF de cross aux Ténéré 700 et Africa Twin préparées pour le voyage, nous adaptons l'entretien et la préparation à votre usage.",
      },
      INDEPENDANT('Honda, Yamaha, Kawasaki ou Suzuki'),
    ],
    faq: [
      {
        q: 'Êtes-vous concessionnaire Honda, Yamaha, Kawasaki ou Suzuki ?',
        a: "Non. Ride Factory est un atelier indépendant multimarque. Nous entretenons et réparons les motos japonaises comme toutes les motos, avec une spécialité tout-terrain.",
      },
      FAQ_GARANTIE('moto'),
      {
        q: "Préparez-vous la Ténéré 700 ou l'Africa Twin pour le voyage ?",
        a: "Oui, la préparation voyage fait partie de nos services : révision complète, pneus et contrôle avant le départ. Le détail est fixé avec vous dans le devis.",
      },
    ],
    cta: 'Prendre rendez-vous',
    bookingLabel: 'Entretien / réparation moto japonaise',
    relatedService: 'preparation-voyage-competition',
  },
];
