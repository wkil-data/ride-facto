import { ServicePage } from './contentTypes';

/**
 * Pages services détaillées (/services/<slug>).
 * Aucune donnée tarifaire, aucun délai garanti, aucun intervalle universel :
 * les valeurs techniques renvoient toujours aux préconisations constructeur et à l'usage réel.
 */
export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'entretien',
    navTitle: 'Entretien',
    metaTitle: 'Entretien moto à Mons : enduro, cross, trail, route',
    metaDescription:
      "Entretien moto à Mons selon les préconisations constructeur et votre usage réel : vidange, filtres, transmission, freins. Atelier multimarque, sur rendez-vous.",
    kicker: 'Entretien périodique',
    h1: 'Entretien moto à Mons, toutes motos, ADN tout-terrain',
    intro:
      "Un entretien sérieux se cale sur deux références : le carnet du constructeur et la façon dont vous roulez réellement. Enduro, motocross, trail ou route, l'atelier RIDE FACTORY à Mons suit cette logique et vous explique ce qui a été fait, pièce par pièce.",
    forWho: [
      'Pilotes enduro et motocross qui suivent leur moto aux heures moteur',
      'Propriétaires de trails et maxi-trails qui alternent route et pistes',
      'Motards route qui veulent un entretien fait dans les règles du constructeur',
      'Motos multimarques, 2 temps comme 4 temps',
      'Motards du Hainaut qui préfèrent un interlocuteur technique unique',
    ],
    included: [
      {
        title: 'Vidange et filtration',
        text: "Huile moteur et, selon la moto, huile de boîte, filtre à huile et filtre à air, avec les grades et capacités prévus par le constructeur.",
      },
      {
        title: 'Filtre à air',
        text: "Nettoyage ou remplacement et huilage du filtre, contrôle de l'étanchéité du boîtier : un poste critique en tout-terrain.",
      },
      {
        title: 'Transmission',
        text: "Contrôle de l'usure de la chaîne, des pignons et de la couronne, réglage de la tension selon la valeur prévue pour votre modèle.",
      },
      {
        title: 'Freinage',
        text: "Contrôle des plaquettes, des disques et de l'état du liquide de frein, purge si nécessaire.",
      },
      {
        title: 'Refroidissement et niveaux',
        text: "Contrôle du liquide de refroidissement, des durites et du radiateur, ainsi que des autres niveaux.",
      },
      {
        title: 'Jeux et serrages',
        text: "Contrôle des roulements de roue, du jeu de direction, de la visserie sensible et des commandes.",
      },
      {
        title: 'Allumage',
        text: "Contrôle ou remplacement de la bougie selon les préconisations du constructeur.",
      },
      {
        title: 'Compte rendu',
        text: "Vous savez ce qui a été remplacé, ce qui est à surveiller et ce qui pourra attendre la prochaine intervention.",
      },
    ],
    signs: [
      "L'échéance du carnet d'entretien approche, en kilomètres ou en heures moteur",
      'Vous préparez une saison, une compétition ou un voyage',
      'Une chaîne qui se détend vite, des pignons aux dents en crochet',
      'Un freinage moins mordant ou un levier qui devient spongieux',
      "Vous ne savez plus quand l'entretien précédent a été fait",
      'La moto a beaucoup roulé dans la boue, le sable ou sous la pluie',
    ],
    process: [
      {
        title: 'Prise de rendez-vous',
        text: "Vous indiquez le modèle, le kilométrage ou les heures moteur et votre usage. Le dépôt se fait sur rendez-vous.",
      },
      {
        title: 'Contrôle à la réception',
        text: "Tour de la moto avec vous si possible, relevé des points à surveiller avant de commencer.",
      },
      {
        title: 'Intervention',
        text: "Opérations prévues au carnet, adaptées à votre usage. Tout travail supplémentaire vous est proposé avant d'être réalisé.",
      },
      {
        title: 'Restitution',
        text: "Explication de ce qui a été fait et des points à prévoir pour la suite.",
      },
    ],
    body: `## Un entretien calé sur le constructeur et sur votre usage

Le carnet d'entretien de votre moto fixe les opérations et les échéances de référence. Il ne connaît pas votre usage : une enduro qui roule chaque week-end dans les sous-bois du Hainaut ne vit pas la même chose qu'un trail qui fait surtout de la route. Notre rôle est de partir des préconisations du constructeur et de les appliquer avec bon sens, sans ajouter d'opérations inutiles ni en oublier d'essentielles.

### Route, trail, enduro, cross : des logiques différentes

- **Route et trail** : l'entretien se suit généralement au kilométrage et au temps, selon le carnet.
- **Enduro et motocross** : la référence est souvent le nombre d'heures moteur, et l'intensité d'utilisation compte autant que la durée.
- **2 temps et 4 temps** : les postes critiques ne sont pas les mêmes. Le détail est expliqué dans notre [guide d'entretien enduro 2T et 4T](/blog/guide-entretien-revision-moto-enduro-2t-4t-belgique).

## Les postes qui ne pardonnent pas en tout-terrain

### Le filtre à air

La poussière et la boue sont les premiers ennemis d'un moteur tout-terrain. Un filtre mal entretenu ou un boîtier qui n'est plus étanche laisse passer des particules qui usent le haut moteur. C'est l'un des contrôles que nous faisons systématiquement.

### La transmission

Chaîne, pignon et couronne s'usent ensemble. Remplacer seulement la chaîne sur des pignons fatigués accélère son usure. Nous vous disons franchement si le kit complet est à prévoir. Pour aller plus loin : [transmission, freinage et biellettes après une sortie boueuse](/blog/transmission-freinage-biellettes-points-critiques-usure-sortie-boueuse).

### Les suspensions

L'huile de fourche et les joints vieillissent, même sur une moto qui roule peu. Nous contrôlons l'état apparent (fuites, cache-poussières, jeu) et vous orientons si une révision est nécessaire. Voir notre article sur [l'entretien des suspensions tout-terrain](/blog/suspensions-tout-terrain-reglage-vidange-revalving-fourche-amortisseur).

## Tenir un historique

Pour une moto d'enduro ou de cross, un carnet d'heures simple (date, heures, opérations) évite bien des oublis. Pour une moto de route, conservez les factures. Cet historique facilite chaque intervention et compte aussi à la revente.

## Et si un problème apparaît pendant l'entretien ?

Il arrive qu'un entretien révèle une usure ou une anomalie. Dans ce cas, nous vous contactons avant toute intervention supplémentaire. Si une panne est suspectée, la suite se passe côté [réparation et diagnostic](/services/reparation-diagnostic).`,
    faq: [
      {
        q: "À quelle fréquence faut-il faire l'entretien de ma moto ?",
        a: "La référence est le carnet d'entretien du constructeur, en kilomètres, en heures moteur ou en temps selon les modèles. Un usage intensif en tout-terrain peut justifier des contrôles plus rapprochés : nous en parlons ensemble selon votre pratique.",
      },
      {
        q: 'Entretenez-vous toutes les marques ?',
        a: "L'atelier est multimarque, route comme tout-terrain, 2 temps comme 4 temps. Pour un modèle très spécifique, indiquez-le lors de la prise de rendez-vous afin que nous confirmions la prise en charge.",
      },
      {
        q: "Puis-je fournir mes propres pièces ou mon huile ?",
        a: "C'est à confirmer lors de la prise de rendez-vous. Dans tous les cas, les pièces et lubrifiants doivent correspondre aux spécifications du constructeur.",
      },
      {
        q: "Combien de temps la moto reste-t-elle à l'atelier ?",
        a: "Cela dépend de l'intervention, de la charge de l'atelier et de la disponibilité des pièces. Une estimation vous est donnée lors de la prise de rendez-vous.",
      },
      {
        q: "Mon entretien est-il compatible avec la garantie constructeur ?",
        a: "C'est une question qui dépend des conditions de garantie de votre constructeur. Parlez-en lors de la prise de rendez-vous et conservez toutes les factures d'entretien.",
      },
    ],
    relatedArticles: [
      'guide-entretien-revision-moto-enduro-2t-4t-belgique',
      'transmission-freinage-biellettes-points-critiques-usure-sortie-boueuse',
      'suspensions-tout-terrain-reglage-vidange-revalving-fourche-amortisseur',
    ],
    bookingLabel: 'Entretien périodique',
  },
  {
    slug: 'reparation-diagnostic',
    navTitle: 'Réparation et diagnostic',
    metaTitle: 'Réparation et diagnostic moto à Mons | RIDE FACTORY',
    metaDescription:
      "Panne, bruit suspect, problème électrique ou d'injection : diagnostic et réparation moto à Mons. Cause identifiée avant toute pièce remplacée. Sur rendez-vous.",
    kicker: 'Réparation et diagnostic',
    h1: 'Réparation et diagnostic moto à Mons',
    intro:
      "Remplacer des pièces au hasard coûte cher et ne règle rien. À l'atelier RIDE FACTORY, nous cherchons d'abord la cause réelle d'une panne, puis nous vous proposons une réparation chiffrée avant d'intervenir.",
    forWho: [
      'Moto qui refuse de démarrer ou cale sans raison apparente',
      "Problème électrique : batterie qui se vide, charge, faisceau, commodos",
      "Moto à injection avec défaut, voyant ou fonctionnement irrégulier",
      'Partie cycle fatiguée après une saison de tout-terrain ou une chute',
      'Toutes marques, route et tout-terrain',
    ],
    included: [
      {
        title: 'Écoute et essai',
        text: "Vous décrivez les symptômes, dans quelles conditions ils apparaissent. Si c'est possible et sûr, nous les reproduisons.",
      },
      {
        title: 'Diagnostic électrique',
        text: "Batterie, circuit de charge, démarreur, masses, connecteurs et faisceau, contrôlés méthodiquement.",
      },
      {
        title: 'Diagnostic injection et allumage',
        text: "Lecture des codes défaut lorsque la moto le permet et que l'outil adapté est disponible, contrôle des capteurs et de l'alimentation.",
      },
      {
        title: 'Diagnostic mécanique',
        text: "Compression, bruits, fuites, jeux : identification de l'organe en cause.",
      },
      {
        title: 'Partie cycle',
        text: "Roulements, direction, bras oscillant, biellettes, freinage : contrôle et remplacement des pièces usées.",
      },
      {
        title: 'Devis avant réparation',
        text: "Une fois la cause identifiée, vous recevez une proposition de réparation. Rien n'est engagé sans votre accord.",
      },
    ],
    signs: [
      'Démarrage difficile, ratés, calages ou trous à l\'accélération',
      'Voyant moteur allumé ou code défaut affiché',
      'Batterie qui se décharge alors qu\'elle est récente',
      'Bruit nouveau : claquement, cognement, sifflement, grattement',
      'Jeu dans la direction, les roues ou le bras oscillant',
      'Fuite d\'huile, de liquide de refroidissement ou de carburant',
    ],
    process: [
      {
        title: 'Description de la panne',
        text: "Par téléphone ou WhatsApp, vous décrivez les symptômes. Une vidéo ou un enregistrement du bruit aide beaucoup.",
      },
      {
        title: 'Dépôt sur rendez-vous',
        text: "Moto roulante ou sur remorque. Si elle ne roule plus, précisez-le lors de la prise de rendez-vous.",
      },
      {
        title: 'Diagnostic',
        text: "Recherche méthodique de la cause, du plus simple au plus complexe.",
      },
      {
        title: 'Proposition et accord',
        text: "Nous vous expliquons ce que nous avons trouvé et ce que nous proposons. Vous décidez.",
      },
      {
        title: 'Réparation et contrôle',
        text: "Intervention, puis vérification que le symptôme a disparu avant restitution.",
      },
    ],
    body: `## Diagnostiquer avant de remplacer

Une panne de moto a rarement une seule explication possible. Un démarrage difficile peut venir de la batterie, du démarreur, d'une masse oxydée, de l'alimentation en carburant ou d'une compression insuffisante. Remplacer la première pièce suspecte revient souvent à payer deux fois. Notre méthode consiste à éliminer les causes une par une, avec des mesures, pour arriver à la cause réelle.

### Ce qui nous aide à aller vite

- **Le contexte** : à froid, à chaud, sous la pluie, après un lavage, après une chute.
- **L'historique** : derniers entretiens, pièces récemment changées, accessoires électriques ajoutés.
- **Une vidéo ou un son** : un bruit moteur enregistré au téléphone est souvent très parlant.

## Électricité et injection

Les motos récentes, y compris en tout-terrain, embarquent de plus en plus d'électronique : injection, capteurs, cartographies. Un connecteur oxydé ou un faisceau pincé peut suffire à provoquer des défauts intermittents. Nous contrôlons l'alimentation, les masses et les connexions avant de mettre en cause un calculateur ou un capteur. Pour comprendre ces systèmes, lisez notre article sur [le diagnostic électronique des motos à injection](/blog/diagnostic-electronique-pannes-injection-motos-modernes-tpi-tbi-efi).

## Partie cycle : l'usure silencieuse

Roulements de roue, jeu de direction, biellettes de suspension et axe de bras oscillant s'usent progressivement, surtout en tout-terrain où l'eau et la boue s'infiltrent. Le pilote s'y habitue et ne le remarque plus. Un contrôle sur béquille permet de détecter ces jeux avant qu'ils ne dégradent la tenue de route ou n'endommagent d'autres pièces. Voir aussi [les points critiques de transmission, freinage et biellettes](/blog/transmission-freinage-biellettes-points-critiques-usure-sortie-boueuse).

## Quand le diagnostic mène au moteur

Si le diagnostic montre une perte de compression, une consommation d'huile anormale ou un bruit interne, une ouverture du moteur peut être nécessaire. Dans ce cas, la suite se discute côté [réfection moteur](/services/refection-moteur), avec un devis séparé.

## Transparence

Le diagnostic prend parfois du temps, en particulier pour les pannes intermittentes. Nous vous tenons informé de l'avancement et nous ne lançons aucune réparation sans votre accord.`,
    faq: [
      {
        q: 'Le diagnostic est-il payant ?',
        a: "Les conditions du diagnostic sont à confirmer lors de la prise de rendez-vous, selon le type de panne et le temps de recherche nécessaire.",
      },
      {
        q: 'Ma moto ne roule plus, comment l\'amener ?',
        a: "Le dépôt sur remorque est possible, sur rendez-vous. Précisez que la moto ne roule pas pour que nous organisions sa réception.",
      },
      {
        q: 'Pouvez-vous lire les codes défaut de ma moto ?',
        a: "Cela dépend de la marque, du modèle et de l'outil nécessaire. Indiquez le modèle exact et l'année lors de la prise de rendez-vous pour que nous vous le confirmions.",
      },
      {
        q: 'Combien de temps prend une réparation ?',
        a: "Cela dépend de la cause trouvée et de la disponibilité des pièces. Une estimation vous est donnée avec la proposition de réparation.",
      },
      {
        q: 'Réparez-vous les motos après une chute ?',
        a: "Oui, pour la partie mécanique et cycle. Après une chute importante, un contrôle complet est recommandé avant de reprendre la route ou la piste.",
      },
    ],
    relatedArticles: [
      'diagnostic-electronique-pannes-injection-motos-modernes-tpi-tbi-efi',
      'transmission-freinage-biellettes-points-critiques-usure-sortie-boueuse',
      'verifier-roulements-moto',
    ],
    bookingLabel: 'Diagnostic / réparation',
  },
  {
    slug: 'refection-moteur',
    navTitle: 'Réfection moteur',
    metaTitle: 'Réfection moteur moto 2T et 4T à Mons | RIDE FACTORY',
    metaDescription:
      "Réfection moteur 2 temps et 4 temps à Mons : piston, segments, embiellage, culasse, soupapes. Mesures avant décision, devis après diagnostic. Sur rendez-vous.",
    kicker: 'Moteur 2T et 4T',
    h1: 'Réfection moteur 2T et 4T à Mons',
    intro:
      "Un moteur d'enduro ou de cross s'use avec les heures, et un moteur de route peut aussi arriver en fin de cycle. Nous mesurons avant de décider, puis nous vous proposons la réfection adaptée : partielle ou complète.",
    forWho: [
      'Enduro et motocross 2 temps : haut moteur, embiellage',
      'Enduro et motocross 4 temps : piston, soupapes, distribution',
      'Moteurs qui ont perdu de la compression ou de la puissance',
      'Motos anciennes dont le moteur doit être remis en état',
      'Moteurs ayant subi une casse ou une prise d\'eau',
    ],
    included: [
      {
        title: 'Diagnostic préalable',
        text: "Mesure de compression ou test d'étanchéité selon le moteur, écoute, recherche de fuites : on évite d'ouvrir sans raison.",
      },
      {
        title: 'Démontage et expertise',
        text: "Contrôle visuel et mesures des pièces selon les tolérances du constructeur : cylindre, piston, segments, soupapes.",
      },
      {
        title: 'Haut moteur',
        text: "Remplacement du piston et des segments, contrôle ou remise en état du cylindre selon les mesures.",
      },
      {
        title: 'Culasse et distribution (4T)',
        text: "Contrôle et réglage du jeu aux soupapes, remplacement des soupapes ou des pièces de distribution si nécessaire.",
      },
      {
        title: 'Bas moteur',
        text: "Embiellage, roulements, joints et boîte de vitesses selon l'état constaté.",
      },
      {
        title: 'Remontage et rodage',
        text: "Remontage avec les couples de serrage du constructeur et consignes de rodage expliquées.",
      },
    ],
    signs: [
      'Perte de puissance ou de reprise par rapport à d\'habitude',
      'Démarrage de plus en plus difficile, surtout à chaud',
      'Bruit de claquement ou de cognement moteur',
      'Fumée anormale ou consommation d\'huile qui augmente',
      'Le nombre d\'heures moteur approche des préconisations du constructeur',
      'Après une prise d\'eau ou une surchauffe',
    ],
    process: [
      {
        title: 'Échange et historique',
        text: "Heures moteur, entretiens réalisés, symptômes : ces informations orientent le diagnostic.",
      },
      {
        title: 'Diagnostic',
        text: "Mesures avant ouverture lorsque c'est possible, pour décider en connaissance de cause.",
      },
      {
        title: 'Expertise et devis',
        text: "Après démontage, nous vous montrons l'état des pièces et vous proposons la réfection adaptée.",
      },
      {
        title: 'Réfection',
        text: "Intervention après votre accord, avec des pièces conformes aux spécifications du constructeur.",
      },
      {
        title: 'Restitution et rodage',
        text: "Consignes de rodage et premier contrôle conseillé expliqués à la remise de la moto.",
      },
    ],
    body: `## Mesurer avant d'ouvrir

Un moteur qui « tire moins » n'a pas forcément besoin d'une réfection complète. Avant de démonter, nous faisons les mesures possibles moteur fermé. Elles permettent de savoir s'il faut ouvrir, et souvent quelle partie du moteur est en cause.

## 2 temps et 4 temps : deux logiques

### Moteur 2 temps

Sur un 2 temps, le haut moteur (piston, segments, cylindre) est sollicité en permanence et se remplace à des échéances fixées par le constructeur en heures moteur. L'embiellage et les roulements de vilebrequin suivent un cycle plus long. Un filtre à air mal entretenu ou un mélange inadapté accélère fortement l'usure.

### Moteur 4 temps

Sur un 4 temps de cross ou d'enduro, le piston, les segments et la distribution (soupapes, ressorts, chaîne) font l'objet de contrôles et de remplacements selon le constructeur. Le jeu aux soupapes est un indicateur précieux : son évolution renseigne sur l'état de la culasse.

Pour le détail des intervalles et des tolérances, consultez notre article sur [la réfection moteur motocross : piston, soupapes et tolérances](/blog/entretien-refection-moteur-motocross-piston-soupapes-tolerances) et celui sur [les signes qu'une réfection moteur s'impose](/blog/signes-refection-moteur-moto).

## Réfection partielle ou complète

- **Partielle** : remplacement du piston et des segments, réglage ou remplacement de pièces de distribution. Adaptée quand le reste du moteur est dans les tolérances.
- **Complète** : bas moteur inclus (embiellage, roulements, joints, éventuellement boîte). Pertinente quand les mesures ou l'historique le justifient.

La décision se prend sur les mesures, pas sur une habitude. Nous vous expliquons pourquoi nous recommandons l'une ou l'autre.

## Le carnet d'heures, votre meilleur allié

Noter les heures moteur et les interventions permet d'anticiper la réfection au lieu de la subir, par exemple en la planifiant hors saison. C'est aussi un argument précieux à la revente.

## Après la réfection

Un moteur refait demande un rodage et un premier contrôle. Nous vous donnons les consignes du constructeur ou celles adaptées aux pièces montées. Respecter cette étape conditionne la durée de vie de la réfection.

Si vous n'êtes pas sûr que le moteur soit en cause, commencez par un [diagnostic](/services/reparation-diagnostic).`,
    faq: [
      {
        q: 'Combien de temps dure une réfection moteur ?',
        a: "Cela dépend de l'étendue de la réfection et de la disponibilité des pièces. Une estimation vous est donnée après le diagnostic, à confirmer une fois les pièces commandées.",
      },
      {
        q: 'Quand faut-il changer le piston de ma moto d\'enduro ?',
        a: "Le constructeur indique des échéances en heures moteur, qui varient selon les modèles. Votre usage et l'entretien du filtre à air comptent aussi. Une mesure de compression aide à situer l'état réel.",
      },
      {
        q: 'Pouvez-vous me donner un prix sans voir la moto ?',
        a: "Non, une réfection dépend de l'état réel des pièces. Le devis est établi après diagnostic et, si nécessaire, après démontage.",
      },
      {
        q: 'Refaites-vous les moteurs de motos anciennes ?',
        a: "Oui, selon le modèle et la disponibilité des pièces. Parlez-en lors de la prise de rendez-vous pour que nous évaluions la faisabilité.",
      },
      {
        q: 'Faut-il roder un moteur après réfection ?',
        a: "Oui, un rodage est recommandé. Les consignes dépendent du moteur et des pièces montées : nous vous les expliquons à la restitution.",
      },
    ],
    relatedArticles: [
      'entretien-refection-moteur-motocross-piston-soupapes-tolerances',
      'quand-changer-piston-moto-enduro',
      'signes-refection-moteur-moto',
    ],
    bookingLabel: 'Réfection moteur (diagnostic préalable)',
  },
  {
    slug: 'pneus-bib-mousse',
    navTitle: 'Pneus et bib mousse',
    metaTitle: 'Pneus moto et montage bib mousse à Mons | RIDE FACTORY',
    metaDescription:
      "Montage pneus moto route et tout-terrain à Mons, bib mousse enduro, chambres renforcées, équilibrage. Conseil selon votre terrain et votre usage.",
    kicker: 'Pneus et bib mousse',
    h1: 'Pneus moto et bib mousse à Mons',
    intro:
      "Le pneu est le seul contact entre la moto et le terrain. Nous vous aidons à choisir une monte adaptée à votre pratique et au sol que vous roulez, puis nous la montons correctement, bib mousse compris.",
    forWho: [
      'Enduristes qui veulent rouler en bib mousse',
      'Pilotes motocross qui adaptent leur monte au terrain',
      'Trails et maxi-trails, usage route et pistes',
      'Motos de route',
      'Pilotes qui préparent une compétition ou un voyage',
    ],
    included: [
      {
        title: 'Conseil de monte',
        text: "Homologué ou non, terrain gras, sec ou rocheux, usage route et pistes : nous vous orientons selon votre pratique.",
      },
      {
        title: 'Démontage et montage',
        text: "Montage avec l'outillage adapté, contrôle de la jante, du fond de jante et du sens de rotation.",
      },
      {
        title: 'Bib mousse',
        text: "Montage de bib mousse avec lubrifiant adapté, contrôle de la compatibilité entre bib, pneu et jante.",
      },
      {
        title: 'Chambres à air',
        text: "Chambres standard ou renforcées selon l'usage, avec contrôle des blocs de sécurité (cuvettes).",
      },
      {
        title: 'Équilibrage',
        text: "Équilibrage des roues lorsque l'usage le requiert, notamment sur route.",
      },
      {
        title: 'Contrôles associés',
        text: "Roulements de roue, rayons, disques et pignon contrôlés pendant que la roue est démontée.",
      },
    ],
    signs: [
      "Crampons arrondis, arrachés ou usés jusqu'à la base",
      'Gomme craquelée ou pneu ancien même peu utilisé',
      'Crevaisons répétées en tout-terrain',
      'Bib mousse qui s\'est affaissée et ne soutient plus le pneu',
      'Changement de pratique ou de terrain (saison, voyage, compétition)',
      'Témoins d\'usure atteints sur un pneu route',
    ],
    process: [
      {
        title: 'Votre pratique',
        text: "Type de moto, terrains roulés, usage route ou non : nous en discutons pour choisir la monte.",
      },
      {
        title: 'Rendez-vous',
        text: "Moto complète ou roues seules, selon ce qui vous arrange : à préciser lors de la prise de rendez-vous.",
      },
      {
        title: 'Montage et contrôles',
        text: "Montage, contrôle de la roue, équilibrage si nécessaire.",
      },
      {
        title: 'Conseils de pression',
        text: "Rappel des recommandations du manufacturier et du constructeur pour votre usage.",
      },
    ],
    body: `## Choisir la bonne monte

Il n'existe pas de pneu idéal pour tout. Un pneu efficace dans la boue grasse d'un sous-bois en hiver ne sera pas forcément le meilleur sur un terrain sec et caillouteux. Plusieurs critères entrent en jeu :

- **Homologation** : indispensable si vous roulez sur route ouverte.
- **Terrain** : gras, sablonneux, sec, rocheux, mixte.
- **Dureté de gomme et carcasse** : compromis entre adhérence, longévité et résistance aux chocs.
- **Votre pratique** : balade, randonnée, compétition, voyage.

Notre article sur [le choix des pneus tout-terrain et les gommes adaptées au sol belge](/blog/pneumatiques-moto-tout-terrain-choisir-gommes-dimensions-sol-belge) détaille ces critères.

## Bib mousse ou chambre à air

### La bib mousse

La bib mousse remplace la chambre à air par un insert en mousse. Son principal avantage : elle supprime la crevaison classique, ce qui est précieux en enduro et en randonnée tout-terrain. Elle demande un montage soigné, un lubrifiant adapté et une compatibilité correcte entre bib, pneu et jante. Elle s'affaisse avec le temps et la chaleur, et doit donc être contrôlée et remplacée lorsqu'elle ne soutient plus le pneu.

### La chambre à air

La chambre à air, standard ou renforcée, permet d'ajuster la pression selon le terrain. Elle reste exposée au pincement et à la crevaison. Le choix dépend de votre pratique, de votre terrain et de votre tolérance au risque de crevaison.

Tout est expliqué dans notre [guide complet de la bib mousse en enduro](/blog/guide-complet-bib-mousse-enduro-avantages-montage-pression-duree-vie).

## La pression : des principes, pas une valeur universelle

La pression correcte dépend du pneu, de la moto, du poids, du terrain et de la température. Pour la route, référez-vous aux valeurs du constructeur. En tout-terrain avec chambre, les pilotes ajustent selon le sol, en restant dans les limites recommandées par le manufacturier du pneu. Nous vous donnons des repères pour votre usage, pas une valeur toute faite.

## Profiter du démontage

Une roue démontée est l'occasion de contrôler les roulements, la tension des rayons, l'état du disque et du pignon. Si un jeu ou une usure apparaît, nous vous le signalons avant toute intervention. Voir aussi [l'entretien périodique](/services/entretien).`,
    faq: [
      {
        q: 'Bib mousse ou chambre à air en enduro ?',
        a: "La bib mousse supprime la crevaison classique, la chambre à air permet d'ajuster la pression. Le choix dépend de votre terrain et de votre pratique : nous en parlons ensemble avant le montage.",
      },
      {
        q: 'Puis-je venir avec les roues seules ?',
        a: "C'est souvent possible. Précisez-le lors de la prise de rendez-vous.",
      },
      {
        q: 'Puis-je apporter mes propres pneus ?',
        a: "C'est à confirmer lors de la prise de rendez-vous. Les pneus doivent être adaptés à la moto et en bon état.",
      },
      {
        q: 'Quelle pression utiliser en tout-terrain ?',
        a: "Il n'y a pas de valeur universelle. Elle dépend du pneu, du terrain, du poids et du système (chambre ou bib mousse). Référez-vous aux recommandations du manufacturier : nous vous donnons des repères selon votre usage.",
      },
      {
        q: 'Quand faut-il remplacer une bib mousse ?',
        a: "Lorsqu'elle s'est affaissée et ne soutient plus correctement le pneu. L'usage, la chaleur et le temps jouent : nous la contrôlons à chaque démontage.",
      },
    ],
    relatedArticles: [
      'guide-complet-bib-mousse-enduro-avantages-montage-pression-duree-vie',
      'pneumatiques-moto-tout-terrain-choisir-gommes-dimensions-sol-belge',
      'choisir-pneu-enduro',
    ],
    bookingLabel: 'Pneus / bib mousse',
  },
  {
    slug: 'preparation-voyage-competition',
    navTitle: 'Préparation voyage et compétition',
    metaTitle: 'Préparation moto voyage, rallye et enduro à Mons',
    metaDescription:
      "Préparation moto trail pour le voyage, enduro et rallye pour la compétition à Mons : révision, protections, pneus, fiabilisation. Atelier sur rendez-vous.",
    kicker: 'Voyage et compétition',
    h1: 'Préparation moto voyage et compétition à Mons',
    intro:
      "Un voyage au long cours ou une épreuve tout-terrain ne laissent pas de place à l'improvisation. Nous préparons votre moto selon votre projet : révision complète, fiabilisation, protections et choix des pneus, avec une liste claire de ce qui a été fait.",
    forWho: [
      'Trails et maxi-trails qui partent en voyage, pistes comprises',
      'Participants à des randonnées tout-terrain de plusieurs jours',
      'Pilotes enduro qui préparent une épreuve ou une saison',
      'Pilotes de rallye et de raids amateurs',
      'Motards qui veulent fiabiliser une moto avant un long trajet',
    ],
    included: [
      {
        title: 'Révision complète',
        text: "Toutes les opérations prévues par le constructeur, anticipées si l'échéance tombe pendant le voyage ou la saison.",
      },
      {
        title: 'Transmission et freinage',
        text: "Contrôle de l'usure, remplacement si la marge est insuffisante pour la distance prévue.",
      },
      {
        title: 'Pneus',
        text: "Choix d'une monte adaptée au parcours, chambres renforcées ou bib mousse selon le projet.",
      },
      {
        title: 'Protections',
        text: "Montage de sabot, protège-mains, crash-bars ou protections spécifiques selon votre moto et votre parcours.",
      },
      {
        title: 'Fiabilisation',
        text: "Contrôle des serrages, des connexions électriques, des durites et des points faibles connus du modèle.",
      },
      {
        title: 'Conseil autonomie',
        text: "Aide à constituer un kit d'outils et de pièces de secours adapté à votre moto.",
      },
    ],
    signs: [
      'Un voyage ou une épreuve est prévu dans les semaines ou mois à venir',
      "L'échéance d'entretien tombera pendant le voyage",
      'Pneus ou transmission à mi-usure avant un long parcours',
      'Moto récemment achetée dont l\'historique est incomplet',
      'Première participation à une randonnée ou un rallye',
    ],
    process: [
      {
        title: 'Définir le projet',
        text: "Destination, type de pistes, distance, durée, autonomie nécessaire, chargement : tout cela oriente la préparation.",
      },
      {
        title: 'Bilan de la moto',
        text: "État des lieux et liste des opérations recommandées, en distinguant l'indispensable du conseillé.",
      },
      {
        title: 'Planification',
        text: "Prévoir la préparation suffisamment tôt laisse le temps de commander les pièces et de rouler un peu avant le départ.",
      },
      {
        title: 'Préparation',
        text: "Réalisation des opérations validées avec vous.",
      },
      {
        title: 'Restitution',
        text: "Liste des opérations réalisées et conseils pour le voyage ou l'épreuve.",
      },
    ],
    body: `## Partir de votre projet

Une préparation pertinente commence par des questions simples : où allez-vous, sur quel type de pistes, combien de kilomètres ou d'heures, avec quel chargement et quelle autonomie entre deux points de ravitaillement ? Un trail qui part sur les pistes d'Afrique du Nord ne se prépare pas comme une enduro pour une épreuve d'un jour.

## Préparer un trail pour le voyage

### Révision avant départ

Si l'échéance d'entretien tombe pendant le voyage, il est plus simple de l'anticiper. Nous vérifions aussi les points qui lâchent loin de l'atelier : roulements, câbles, connecteurs, durites.

### Pneus et transmission

Un kit chaîne ou des pneus à mi-usure peuvent suffire pour la route, pas forcément pour plusieurs milliers de kilomètres de pistes. Nous évaluons la marge restante au regard de votre parcours.

### Protections et charge

Sabot, protège-mains et crash-bars évitent qu'une simple chute à l'arrêt mette fin au voyage. La répartition des bagages influence aussi la tenue de route et la sollicitation des suspensions. Notre article sur [la préparation d'un trail ou maxi-trail pour le voyage](/blog/preparer-sa-moto-trail-maxi-trail-voyage-aventure-tet-trans-euro-trail) détaille ces points.

## Préparer une moto pour la compétition

En enduro ou en rallye, la préparation vise la fiabilité avant tout : moteur dans ses tolérances, transmission saine, freins efficaces, serrages contrôlés, suspensions adaptées au pilote. Selon votre niveau et le règlement de l'épreuve, nous vous conseillons sur les protections et les pièces d'usure à prévoir. Pour les suspensions, voir [réglage et entretien des suspensions tout-terrain](/blog/suspensions-tout-terrain-reglage-vidange-revalving-fourche-amortisseur).

Le respect du règlement technique de l'épreuve reste sous la responsabilité du pilote : apportez-le, nous en tiendrons compte.

## Anticiper

Les pièces spécifiques ne sont pas toujours disponibles immédiatement. Prévoir la préparation bien avant le départ permet de commander sereinement et de faire quelques kilomètres pour valider le tout avant de partir loin.

## Le kit de secours

Nous vous aidons à constituer un kit d'outils et de pièces adapté à votre moto : de quoi réparer une crevaison, retendre une chaîne, resserrer ce qui se desserre. Avant chaque sortie, quelques contrôles simples restent indispensables : voir [les vérifications avant une sortie enduro](/blog/controles-avant-sortie-enduro).`,
    faq: [
      {
        q: 'Préparez-vous les maxi-trails ?',
        a: "Oui, trails et maxi-trails font partie de nos motos de prédilection. Indiquez le modèle lors de la prise de rendez-vous.",
      },
      {
        q: 'Combien de temps à l\'avance faut-il prévoir la préparation ?',
        a: "Le plus tôt possible, surtout si des pièces spécifiques sont à commander. Le délai dépend de la préparation et de la charge de l'atelier : à confirmer lors de la prise de rendez-vous.",
      },
      {
        q: 'Montez-vous les protections et accessoires que j\'ai achetés ?',
        a: "C'est à confirmer lors de la prise de rendez-vous, selon les pièces et leur compatibilité avec votre moto.",
      },
      {
        q: 'Préparez-vous des motos pour des rallyes ou des raids ?',
        a: "Oui, pour la partie mécanique et fiabilisation. Apportez le règlement technique de l'épreuve pour que nous en tenions compte.",
      },
      {
        q: 'Pouvez-vous me conseiller sur les pièces de secours à emporter ?',
        a: "Oui, nous vous aidons à constituer un kit adapté à votre moto et à votre parcours.",
      },
    ],
    relatedArticles: [
      'preparer-sa-moto-trail-maxi-trail-voyage-aventure-tet-trans-euro-trail',
      'suspensions-tout-terrain-reglage-vidange-revalving-fourche-amortisseur',
      'controles-avant-sortie-enduro',
    ],
    bookingLabel: 'Préparation voyage / compétition',
  },
  {
    slug: 'remise-en-route',
    navTitle: 'Remise en route',
    metaTitle: 'Remise en route moto ancienne ou immobilisée à Mons',
    metaDescription:
      "Moto immobilisée depuis des mois ou des années, moto ancienne, sortie d'hivernage : remise en route méthodique à Mons, sans démarrage forcé. Sur rendez-vous.",
    kicker: 'Remise en route',
    h1: 'Remise en route de motos immobilisées et anciennes à Mons',
    intro:
      "Une moto qui a dormi longtemps ne se démarre pas comme si de rien n'était. Carburant dégradé, joints secs, freins grippés, pneus vieillis : nous la remettons en route dans l'ordre, sans forcer.",
    forWho: [
      'Motos immobilisées plusieurs mois ou plusieurs années',
      'Motos anciennes ou de collection à remettre en circulation',
      'Motos héritées ou achetées « dans son jus »',
      'Sortie d\'hivernage après un remisage plus ou moins préparé',
      'Motos tout-terrain oubliées au fond d\'un garage',
    ],
    included: [
      {
        title: 'État des lieux',
        text: "Inspection avant toute tentative de démarrage : corrosion, fuites, état des durites et des pneus.",
      },
      {
        title: 'Circuit de carburant',
        text: "Vidange du carburant ancien, contrôle du réservoir, du robinet, des durites, nettoyage du carburateur ou contrôle de l'injection selon la moto.",
      },
      {
        title: 'Batterie et électricité',
        text: "Contrôle ou remplacement de la batterie, contrôle des connexions, des masses et du circuit de charge.",
      },
      {
        title: 'Huiles et liquides',
        text: "Vidange moteur, liquide de frein, liquide de refroidissement selon l'état et les préconisations du constructeur.",
      },
      {
        title: 'Freinage',
        text: "Contrôle des étriers, pistons, flexibles et maîtres-cylindres, souvent affectés par une longue immobilisation.",
      },
      {
        title: 'Pneus et transmission',
        text: "Contrôle de l'âge et de l'état des pneus, de la chaîne et des pignons.",
      },
      {
        title: 'Premier démarrage et essai',
        text: "Démarrage contrôlé, vérification du fonctionnement, puis essai si tout est conforme.",
      },
    ],
    signs: [
      'La moto n\'a pas roulé depuis plusieurs mois ou plusieurs années',
      'Le carburant est resté dans le réservoir et le carburateur',
      'Les freins collent ou le levier est dur',
      'Les pneus sont craquelés ou déformés',
      'La batterie ne tient plus la charge',
      'Vous ne connaissez pas l\'historique de la moto',
    ],
    process: [
      {
        title: 'Prise de contact',
        text: "Modèle, année, durée d'immobilisation et conditions de stockage : ces informations orientent le travail.",
      },
      {
        title: 'Dépôt',
        text: "Sur rendez-vous, sur remorque si la moto ne roule pas.",
      },
      {
        title: 'Inspection et devis',
        text: "Bilan complet avant de démarrer, puis proposition des opérations nécessaires.",
      },
      {
        title: 'Remise en route',
        text: "Opérations validées avec vous, dans le bon ordre, puis premier démarrage contrôlé.",
      },
      {
        title: 'Essai et restitution',
        text: "Essai, compte rendu et points à surveiller pendant les premiers kilomètres.",
      },
    ],
    body: `## Ne pas démarrer tout de suite

Le réflexe est de brancher une batterie et d'appuyer sur le démarreur. C'est souvent la pire option. Un carburant dégradé peut avoir encrassé le carburateur ou les injecteurs, un moteur resté longtemps à l'arrêt manque de lubrification au premier tour, et des freins grippés rendent l'essai dangereux. La remise en route se fait dans l'ordre.

## Les étapes d'une remise en route sérieuse

### Carburant et alimentation

Le carburant vieillit. Il peut laisser des dépôts dans le réservoir, le robinet, les durites et le carburateur. Nous vidangeons le carburant ancien, contrôlons le circuit et nettoyons ce qui doit l'être.

### Batterie et faisceau

Une batterie restée déchargée longtemps est souvent à remplacer. Les connecteurs et les masses peuvent s'être oxydés, et les rongeurs s'en prennent parfois au faisceau.

### Huiles, liquides et joints

L'huile moteur et le liquide de frein se dégradent avec le temps, même sans rouler. Les joints peuvent sécher et fuir à la remise en service. Nous remplaçons les fluides selon leur état et les préconisations du constructeur.

### Freins et pneus

Les pistons d'étriers grippent, les flexibles vieillissent. Les pneus durcissent et se craquellent, même avec beaucoup de gomme. Un pneu ancien peut sembler correct et ne plus offrir d'adhérence suffisante.

## Motos anciennes

Une moto ancienne demande parfois des pièces devenues rares. Nous évaluons avec vous ce qui est faisable et ce qui doit être recherché, avant de lancer les travaux. Si le moteur a besoin de plus qu'une remise en route, voyez la [réfection moteur](/services/refection-moteur).

## Après la remise en route

Les premiers kilomètres servent à valider le travail. Nous vous indiquons ce qu'il faut surveiller : fuites, freinage, comportement du moteur. Pour les démarches administratives et le contrôle technique, renseignez-vous auprès des organismes compétents selon votre situation.

Pour aller plus loin, lisez notre [protocole d'hivernage et de remise en route](/blog/hivernage-remise-en-route-moto-protocole-anti-pannes-ride-factory-mons).`,
    faq: [
      {
        q: 'Ma moto n\'a pas roulé depuis des années, puis-je la démarrer ?',
        a: "Mieux vaut ne pas la démarrer sans inspection. Le carburant, la lubrification et les freins doivent être contrôlés avant le premier démarrage.",
      },
      {
        q: 'Combien coûte une remise en route ?',
        a: "Cela dépend entièrement de l'état de la moto et de la durée d'immobilisation. Un devis est établi après inspection.",
      },
      {
        q: 'Ma moto ne roule pas, comment l\'amener ?',
        a: "Le dépôt sur remorque est possible, sur rendez-vous.",
      },
      {
        q: 'Travaillez-vous sur les motos anciennes ?',
        a: "Oui, selon le modèle et la disponibilité des pièces. Décrivez la moto lors de la prise de rendez-vous pour que nous évaluions la faisabilité.",
      },
      {
        q: 'Faut-il changer les pneus après une longue immobilisation ?',
        a: "Souvent oui, même si l'usure paraît faible : la gomme vieillit avec le temps. Nous contrôlons leur âge et leur état et vous conseillons.",
      },
    ],
    relatedArticles: [
      'hivernage-remise-en-route-moto-protocole-anti-pannes-ride-factory-mons',
      'remettre-en-route-moto-apres-plusieurs-annees',
      'preparer-moto-hiver',
    ],
    bookingLabel: 'Remise en route',
  },
];
