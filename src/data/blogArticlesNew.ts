import type { BlogArticle } from './blogArticles';

/**
 * Série de 12 articles techniques (plan SEO_STRATEGY.md §4).
 * Aucune valeur chiffrée n'est présentée comme universelle : se référer au manuel constructeur.
 */
export const NEW_BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'art-11',
    slug: 'quand-changer-piston-moto-enduro',
    title: 'Quand changer le piston de sa moto d\'enduro (2T et 4T) ?',
    metaTitle: 'Quand changer le piston d\'une moto enduro 2T ou 4T ?',
    metaDescription: 'Heures moteur, signes d\'usure, mesures de compression et de jeu : comment savoir quand changer le piston de votre moto d\'enduro 2 temps ou 4 temps.',
    category: 'Enduro',
    readTime: '6 min de lecture',
    publishedDate: '03 Décembre 2026',
    author: 'Atelier Ride Factory',
    keywords: [
      'quand changer piston enduro',
      'changement piston moto cross',
      'piston 2 temps heures',
      'segmentation moto enduro',
      'réfection moteur enduro Mons',
    ],
    summary: 'Le piston est la pièce d\'usure majeure d\'un moteur d\'enduro. Intervalles constructeur, signes d\'alerte, mesures à faire : voici comment décider du bon moment pour le remplacer, avant que la casse ne décide à votre place.',
    content: `
Sur une moto d'enduro, le piston ne se change pas « quand il casse ». Il se remplace selon un nombre d'heures moteur défini par le constructeur, ajusté à votre usage et confirmé par des mesures. Attendre la panne, c'est souvent transformer un remplacement de piston en [réfection moteur complète](/services/refection-moteur).

## Pourquoi le piston s'use

Le piston fait des allers-retours dans le cylindre des milliers de fois par minute. À chaque cycle, il subit la pression de combustion, la chaleur et le frottement contre la paroi du cylindre. Trois zones s'usent en priorité :

- **La jupe**, qui guide le piston et frotte contre le cylindre. Son usure augmente le jeu piston/cylindre et provoque un claquement à froid.
- **Les segments**, qui assurent l'étanchéité. Usés, ils laissent passer les gaz (perte de compression) et l'huile.
- **L'axe et son logement**, ainsi que la cage à aiguilles de pied de bielle sur un 2T.

En tout-terrain, la poussière est l'ennemi numéro un : quelques grains de silice passés par un filtre à air mal entretenu rayent le cylindre et accélèrent l'usure de tout l'ensemble.

## 2T et 4T : des logiques différentes

Sur un **moteur 2 temps**, le piston travaille plus dur : il ouvre et ferme lui-même les lumières du cylindre, et chaque tour de vilebrequin comporte une combustion. Les segments passent devant les lumières en permanence. Les intervalles de remplacement sont donc plus courts, et le remplacement est une opération relativement simple : cylindre déposé, piston, segments, axe et clips neufs, joints.

Sur un **moteur 4 temps**, le piston dure généralement plus longtemps, mais son remplacement implique de déposer la culasse et la distribution. On en profite alors pour contrôler les soupapes, les sièges et la chaîne de distribution. L'opération est plus longue et doit être planifiée.

Dans les deux cas, plus la cylindrée est petite et plus le moteur tourne haut, plus les intervalles sont courts.

## Les intervalles constructeur en heures moteur

Les constructeurs (KTM, Husqvarna, GasGas, Beta, Sherco, Yamaha, Honda...) indiquent dans le manuel d'entretien un intervalle de contrôle et de remplacement du piston, exprimé en heures de fonctionnement. Ces valeurs varient selon le modèle, la cylindrée, l'année et l'usage prévu (compétition ou loisir). Il n'existe pas de chiffre universel valable pour toutes les motos.

Quelques principes pour lire ces intervalles :

- Ils correspondent à un usage « normal ». Un usage intensif (compétition, sable, boue, régime élevé) justifie de les raccourcir.
- Ils supposent un entretien suivi : filtre à air propre, bon mélange ou bonne huile, carburation correcte.
- Ils s'appliquent aussi à une moto d'occasion dont on ne connaît pas l'historique : dans le doute, on mesure.

Pour connaître la valeur exacte, consultez le manuel d'atelier de votre modèle.

## Les signes d'usure

Avant même l'échéance, certains symptômes doivent vous alerter :

- perte de puissance, surtout en bas et mi-régime ;
- démarrage plus difficile, à froid comme à chaud ;
- claquement métallique à froid qui s'atténue en chauffant (jeu de jupe) ;
- consommation d'huile anormale ou fumée inhabituelle sur un 4T ;
- huile de boîte qui sent l'essence ou résidus anormaux sur un 2T ;
- moteur qui « pousse » moins en montée ou cale plus facilement.

Ces signes ne désignent pas forcément le piston : un joint d'admission, une boîte à clapets, une soupape ou une carburation peuvent produire des effets proches. C'est pourquoi on mesure avant de démonter. Le détail des symptômes est développé dans notre article sur les [signes qu'une réfection moteur s'impose](/blog/signes-refection-moteur-moto).

## Mesurer : compression, jeu, segment

### Test de compression

Un compressiomètre vissé à la place de la bougie donne une valeur à comparer avec celle du manuel, toujours dans les mêmes conditions (moteur chaud ou froid selon la procédure, papillon ouvert, décompresseur réglé si présent). La tendance compte autant que la valeur : une compression qui baisse d'une mesure à l'autre indique une usure en cours.

### Test de fuite (leak-down)

Plus précis, il consiste à mettre le cylindre sous pression d'air au point mort haut et à mesurer le pourcentage de fuite. L'endroit où l'air s'échappe (échappement, admission, carter) aide à localiser le problème : segments, soupapes ou joint.

### Mesures au démontage

Une fois le cylindre déposé, on mesure :

- le diamètre du piston, à l'endroit indiqué par le constructeur ;
- l'alésage du cylindre, à plusieurs hauteurs et dans deux directions pour détecter ovalisation et conicité ;
- le jeu à la coupe des segments, segment placé dans le cylindre ;
- l'état du revêtement du cylindre (rayures, écaillage) ;
- le jeu de l'axe et l'état du pied de bielle.

Toutes ces valeurs ont des tolérances propres à chaque moteur, indiquées dans le manuel d'atelier. Certains constructeurs proposent plusieurs cotes de piston pour s'adapter au cylindre.

## Ce que comprend un remplacement piston à l'atelier

Un remplacement de piston sérieux ne se limite pas à poser une pièce neuve :

- nettoyage et contrôle du cylindre, de la culasse et des lumières ;
- mesures et choix de la cote de piston adaptée ;
- remplacement du piston, des segments, de l'axe, des clips et des joints ;
- sur un 2T, contrôle de la cage à aiguilles et de la boîte à clapets ;
- sur un 4T, contrôle du jeu aux soupapes et de la distribution ;
- serrages au couple prescrit par le constructeur ;
- conseils de rodage, à respecter selon les recommandations du fabricant.

Si les mesures révèlent un cylindre hors tolérance, une bielle avec du jeu ou des roulements de vilebrequin fatigués, l'intervention devient une réfection moteur plus complète. Mieux vaut le savoir avant de remonter.

## Tenir un carnet d'heures

La meilleure protection pour votre moteur est un suivi précis :

- installez un compteur d'heures si la moto n'en a pas ;
- notez chaque intervention : date, heures, pièces changées, valeurs mesurées ;
- notez aussi le type d'usage (sable, boue, compétition) qui peut justifier un intervalle plus court ;
- conservez les factures de pièces.

Ce carnet sert aussi à la revente : un acheteur averti regarde l'historique avant la moto. Pour l'entretien courant qui conditionne la durée de vie du piston, voir notre guide sur l'[entretien d'une moto 2 temps](/blog/entretien-moto-2-temps).

## En résumé

Le piston se change selon les heures moteur prescrites par le constructeur, ajustées à votre usage, et se vérifie par des mesures. Si votre moteur a des heures et que vous ne savez pas où il en est, une mesure de compression est un bon point de départ. Vous pouvez [nous contacter](/contact) pour faire le point sur votre moteur.
`,
  },
  {
    id: 'art-12',
    slug: 'entretien-moto-2-temps',
    title: 'Entretien d\'une moto 2 temps : le guide pratique',
    metaTitle: 'Entretien moto 2 temps : mélange, filtre, bougie, clapets',
    metaDescription: 'Mélange, filtre à air, bougie, carburation, boîte à clapets et échappement : les points clés de l\'entretien d\'une moto 2 temps d\'enduro ou de cross.',
    category: 'Mécanique & Atelier',
    readTime: '6 min de lecture',
    publishedDate: '11 Décembre 2026',
    author: 'Atelier Ride Factory',
    keywords: [
      'entretien moto 2 temps',
      'mélange huile 2 temps',
      'filtre à air 2 temps',
      'boîte à clapets',
      'entretien enduro 2T Mons',
    ],
    summary: 'Un moteur 2 temps est simple, léger et vif, mais il pardonne peu les négligences. Mélange, filtre à air, bougie, carburation, clapets et échappement : les points à surveiller pour qu\'il dure.',
    content: `
Le moteur 2 temps reste une référence en enduro : léger, simple, puissant pour sa cylindrée. Cette simplicité a une contrepartie : il tolère mal un filtre à air négligé, un mauvais mélange ou une carburation approximative. Voici les points qui font la différence entre un moteur qui dure et un moteur qui serre.

## Ce qui distingue un 2T

Dans un moteur 2 temps, le cycle complet se fait en un tour de vilebrequin. Le mélange air-essence-huile transite par le carter avant d'arriver dans le cylindre par les transferts. Conséquences pratiques :

- **le haut moteur est lubrifié par l'huile mélangée à l'essence** (prémélange ou injection d'huile séparée selon les modèles) ;
- **la boîte de vitesses a sa propre huile**, séparée, à vidanger à part ;
- **le carter doit rester étanche** : un joint spi de vilebrequin fatigué perturbe la carburation ;
- le piston ouvre et ferme les lumières : son état conditionne directement les performances.

## Mélange et huile

### L'huile moteur

Sur un 2T à prémélange, utilisez une huile 2 temps de qualité, de préférence synthétique, prévue pour les moteurs de moto tout-terrain. Le taux de mélange est indiqué par le constructeur de la moto et parfois par le fabricant de l'huile : il n'y a pas de taux universel. Respectez la préconisation du manuel et ne modifiez pas le taux sans adapter la carburation.

Bonnes pratiques :

- préparez le mélange dans un bidon propre et gradué, en mesurant précisément ;
- agitez avant de remplir le réservoir ;
- évitez de stocker un mélange trop longtemps : l'essence vieillit ;
- sur les modèles à injection d'huile séparée, surveillez le niveau du réservoir d'huile.

### L'huile de boîte

Elle lubrifie la boîte et l'embrayage. Elle se dégrade avec la chaleur et les patinages d'embrayage, surtout en franchissement lent. Utilisez la viscosité et la norme indiquées par le constructeur, et vidangez selon l'intervalle du manuel, plus souvent en usage intensif. Une huile qui sent l'essence ou change d'aspect mérite un contrôle.

## Filtre à air : le poste critique

C'est le point d'entretien le plus important sur un moteur tout-terrain. Un grain de poussière qui passe le filtre finit dans le cylindre, raye le revêtement et use piston et segments.

- nettoyez la mousse avec un produit adapté, sans la tordre ;
- laissez-la sécher complètement ;
- huilez-la uniformément avec une huile de filtre spécifique ;
- graissez le bord d'appui pour garantir l'étanchéité ;
- vérifiez le montage : un filtre mal positionné laisse passer la poussière par le côté.

La fréquence dépend des conditions : poussière, sable et boue imposent un nettoyage très fréquent, parfois après chaque sortie. Avoir un second filtre prêt à l'emploi simplifie beaucoup l'entretien.

## Bougie et carburation

La bougie renseigne sur le fonctionnement du moteur. Sa couleur et son état (encrassement, dépôts, électrode usée) donnent une indication sur la richesse, même si la lecture est délicate avec les carburants actuels. Remplacez-la selon le manuel et au moindre doute : elle ne coûte pas cher comparée à une panne en pleine sortie.

Sur un 2T à carburateur, la carburation influence directement la longévité du moteur :

- **trop pauvre** : risque de surchauffe et de serrage ;
- **trop riche** : encrassement, calamine, perte de vivacité.

Altitude, température et humidité modifient le réglage idéal. Si vous changez d'échappement, de filtre ou de taux de mélange, la carburation doit être revue. Les modèles à injection (TPI, TBI selon les marques) s'adaptent en partie automatiquement, mais demandent des capteurs propres et un diagnostic adapté en cas de problème.

## Boîte à clapets et échappement

### La boîte à clapets

Les clapets (lamelles) laissent entrer le mélange dans le carter et l'empêchent de ressortir. Des lamelles ébréchées, fendues ou qui ne plaquent plus provoquent une perte de couple, des reprises molles et une carburation instable. Un contrôle visuel régulier suffit souvent à détecter le problème. Un clapet cassé peut endommager le moteur s'il est aspiré : ne le négligez pas.

### La valve d'échappement

La plupart des 2T modernes ont une valve d'échappement (power valve) qui adapte la hauteur de la lumière au régime. Elle se calamine avec le temps et peut gripper, ce qui fait perdre soit le bas, soit le haut régime. Son nettoyage fait partie de l'entretien périodique indiqué par le constructeur.

### Le silencieux

Le silencieux d'un 2T contient une laine de verre ou de roche qui se dégrade. Une laine usée rend la moto plus bruyante, ce qui peut poser problème en balade comme en contrôle. Le remplacement est simple et peu coûteux.

## Calendrier d'entretien type

Chaque constructeur publie un tableau d'entretien en heures moteur. À titre d'organisation, on distingue :

- **à chaque sortie** : filtre à air, chaîne, serrages, contrôle visuel, niveau d'huile de boîte, purge de fourche ;
- **périodiquement** : vidange de boîte, bougie, contrôle des clapets, nettoyage de la valve d'échappement, laine de silencieux ;
- **à échéance plus longue** : piston et segments, contrôle du cylindre, roulements et joints spi de vilebrequin, embiellage.

Les valeurs exactes sont dans le manuel de votre modèle. Pour le piston, voir notre article [quand changer le piston d'une moto d'enduro](/blog/quand-changer-piston-moto-enduro). Pour une moto de cross, le rythme est plus soutenu : voir l'[entretien d'une moto de cross](/blog/entretien-moto-cross).

## Ce que l'atelier contrôle en plus

Certains contrôles demandent du matériel ou de l'expérience :

- test de compression et, si besoin, test d'étanchéité du carter ;
- contrôle de la carburation et des gicleurs ;
- inspection du piston et du cylindre par la lumière d'échappement ;
- état des roulements de vilebrequin et du jeu de bielle ;
- contrôle des circuits de refroidissement.

Un [entretien complet à l'atelier](/services/entretien) permet de faire un bilan précis et d'anticiper les pièces à prévoir.

## En résumé

Un 2T bien entretenu est fiable. Les priorités : un filtre à air irréprochable, le bon mélange, une carburation correcte et un suivi aux heures. Le reste se planifie avec le manuel constructeur.
`,
  },
  {
    id: 'art-13',
    slug: 'preparer-moto-trail-voyage',
    title: 'Préparer sa moto trail pour un voyage : la méthode complète',
    metaTitle: 'Préparer sa moto trail pour un voyage : check-list complète',
    metaDescription: 'Révision, pneus, protections, bagagerie, outils et papiers : comment préparer une moto trail pour un voyage sur route et pistes, étape par étape.',
    category: 'Trail & Adventure',
    readTime: '6 min de lecture',
    publishedDate: '18 Décembre 2026',
    author: 'Atelier Ride Factory',
    keywords: [
      'préparer moto trail voyage',
      'préparation moto voyage',
      'moto trail Maroc préparation',
      'kit outils moto voyage',
      'préparation trail Mons',
    ],
    summary: 'Un voyage en trail se prépare des semaines avant le départ. Révision, pneus, protections, charge, outils et papiers : la méthode pour partir avec une moto fiable et adaptée à votre itinéraire.',
    content: `
Un voyage à moto trail, qu'il s'agisse des Pyrénées, des pistes marocaines ou d'un tour des Balkans, met la machine à l'épreuve : kilomètres enchaînés, charge, chaleur, poussière, pistes cassantes. Une panne loin de chez soi coûte cher en temps et en logistique. La préparation commence plusieurs semaines avant le départ.

## Définir le voyage

Avant de toucher à la moto, posez le cadre :

- **distance totale** et kilométrage journalier, pour anticiper les entretiens à faire avant ou pendant le voyage ;
- **part de piste** et type de terrain (sable, cailloux, boue, gués) ;
- **autonomie nécessaire** entre deux points de ravitaillement ;
- **climat** : chaleur, altitude, pluie ;
- **pays traversés** : disponibilité des pièces, qualité du carburant, formalités.

Ces réponses déterminent le choix des pneus, des protections, de la bagagerie et du kit de pièces.

## Révision avant départ

Faites la révision suffisamment tôt pour pouvoir rouler quelques centaines de kilomètres après, et détecter un éventuel défaut de remontage. Points à couvrir :

- vidange moteur et filtre à huile, filtre à air neuf ;
- bougies et jeu aux soupapes si l'échéance tombe pendant le voyage ;
- liquide de refroidissement et liquide de frein selon leur âge ;
- plaquettes de frein, disques ;
- kit chaîne : s'il est à mi-vie, remplacez-le avant de partir (voir notre guide sur l'[entretien de la chaîne](/blog/entretien-chaine-moto)) ;
- roulements de roue, de direction et de bras oscillant (voir [vérifier les roulements](/blog/verifier-roulements-moto)) ;
- état des suspensions : fuites, réglage adapté à la charge ;
- batterie, connectique, éclairage.

Si une échéance d'entretien tombe en plein voyage, mieux vaut l'avancer que de chercher un atelier sur place.

## Pneus et chambres

Le choix dépend du ratio route/piste :

- **pneus mixtes orientés route** pour un voyage majoritairement goudronné ;
- **pneus à crampons homologués** si les pistes dominent ;
- tenez compte de la longévité : un pneu tout-terrain s'use vite sur route chargé.

Partez avec des pneus neufs ou à faible usure si le voyage est long. Vérifiez l'âge des pneus (code DOT sur le flanc). Pour une moto à chambres, emportez une chambre de rechange et apprenez à la changer avant le départ. Pour une moto tubeless, un kit de réparation à mèches et un moyen de regonfler sont indispensables. Le choix des pneus est détaillé dans notre article [choisir son pneu enduro](/blog/choisir-pneu-enduro).

## Protection

En piste, une chute à basse vitesse est fréquente. Les protections évitent qu'elle tourne à l'arrêt du voyage :

- **sabot moteur** robuste ;
- **crash-bars** pour protéger moteur et radiateurs ;
- **protège-mains** à armature, qui préservent leviers et mains ;
- protection de radiateur et de feu avant selon les modèles ;
- protection du maître-cylindre arrière et du sélecteur si exposés.

Vérifiez que les fixations sont sérieuses : une protection mal fixée peut abîmer ce qu'elle doit protéger.

## Bagagerie et répartition des charges

La charge modifie le comportement de la moto. Quelques règles :

- placez le poids **bas et près du centre** de la moto ;
- les éléments lourds (outils, pièces, eau) le plus bas possible ;
- respectez la charge maximale admise par le constructeur et par le porte-bagages ;
- adaptez la précharge de l'amortisseur et la pression des pneus à la charge, selon le manuel ;
- vérifiez que la bagagerie ne touche ni l'échappement ni la roue en débattement complet.

Faites un essai chargé avant le départ, sur route et si possible sur piste. Sur piste, une moto lourde et haute devient vite difficile à relever : entraînez-vous à la relever chargée, et allégez au maximum. Chaque kilo superflu se paie en fatigue, en consommation et en usure des pneus et de la transmission. Pensez enfin à l'autonomie : un réservoir additionnel ou un jerrican homologué peut être nécessaire sur certains itinéraires, avec un impact sur la répartition des masses.

## Kit outils et pièces de secours

L'outillage de bord d'origine est rarement suffisant. Constituez un kit adapté à votre moto :

- clés et embouts correspondant à toutes les vis importantes (axes de roue, étriers, sabot) ;
- démonte-pneus, rustines, chambre ou kit tubeless, gonfleur ;
- maillon de chaîne, dérive-chaîne compact selon la chaîne ;
- levier d'embrayage et de frein, câble si applicable ;
- fusibles, ruban adhésif, colliers, fil de fer, colle époxy ;
- filtre à air de rechange pour un long trajet poussiéreux ;
- huile pour un appoint.

Entraînez-vous à utiliser chaque outil sur votre moto avant de partir.

## Papiers et assurance

- permis, certificat d'immatriculation, attestation d'assurance valable dans les pays traversés ;
- assistance rapatriement de la moto et du pilote : lisez les conditions, notamment pour la piste ;
- formalités douanières pour la moto selon les pays ;
- copies numériques et papier des documents.

## Check-list J-7

- révision faite et moto testée sur plusieurs centaines de kilomètres ;
- pneus et chambres conformes, pressions notées ;
- serrages vérifiés après la révision ;
- bagagerie montée et essai chargé effectué ;
- kit outils complet et testé ;
- papiers rassemblés et copies faites.

Pendant le voyage, prenez chaque matin quelques minutes pour contrôler pression des pneus, tension de chaîne, niveaux, serrages et fixations de bagagerie. Le soir, un coup d'œil au filtre à air après une journée de piste poussiéreuse évite bien des soucis.

## En résumé

Un voyage réussi tient en grande partie à ce qui a été fait avant de partir. Si vous souhaitez une vérification complète de votre trail avant un départ, l'atelier propose une [préparation voyage et compétition](/services/preparation-voyage-competition).
`,
  },
  {
    id: 'art-14',
    slug: 'remettre-en-route-moto-apres-plusieurs-annees',
    title: 'Remettre en route une moto après plusieurs années d\'immobilisation',
    metaTitle: 'Remettre en route une moto après plusieurs années',
    metaDescription: 'Carburant, batterie, huiles, freins, pneus : les étapes pour remettre en route une moto restée immobilisée plusieurs années, sans abîmer le moteur.',
    category: 'Mécanique & Atelier',
    readTime: '6 min de lecture',
    publishedDate: '26 Décembre 2026',
    author: 'Atelier Ride Factory',
    keywords: [
      'remettre en route une moto après plusieurs années',
      'moto restée longtemps sans rouler',
      'remise en route moto ancienne',
      'redémarrer moto immobilisée',
      'remise en route moto Mons',
    ],
    summary: 'Une moto restée plusieurs années au fond d\'un garage ne se démarre pas comme si de rien n\'était. Carburant, batterie, huiles, freins et pneus : les étapes pour la réveiller sans dégâts.',
    content: `
Une moto qui a dormi plusieurs années n'est pas une moto en panne, mais c'est une moto dont plusieurs éléments ont vieilli sans rouler. Essence dégradée, joints secs, huile acide, freins grippés, pneus durcis : la tentation de mettre la batterie en charge et d'appuyer sur le démarreur peut coûter cher. Voici la méthode.

## Ne pas démarrer tout de suite

C'est la règle la plus importante. Avant toute tentative de démarrage :

- vérifiez que le moteur tourne librement à la main (au kick ou en poussant la moto en prise, bougies déposées) ;
- contrôlez le niveau et l'aspect de l'huile ;
- inspectez les durites et le circuit d'essence ;
- vérifiez l'absence de nids de rongeurs dans la boîte à air et l'échappement.

Un moteur bloqué ne doit jamais être forcé au démarreur. La corrosion dans le cylindre ou un piston collé demandent un démontage. Quelques gouttes d'huile par le trou de bougie, laissées agir, permettent de lubrifier le haut moteur avant les premiers tours.

Faites également un inventaire visuel complet : câbles d'accélérateur et d'embrayage qui doivent coulisser librement, chaîne rouillée ou figée, embrayage dont les disques ont pu se coller entre eux, roues qui tournent sans frotter. Notez tout ce que vous constatez : cette liste servira à commander les pièces en une fois plutôt qu'au fil des mauvaises surprises.

## Carburant et circuit d'essence

L'essence actuelle se dégrade en quelques mois : elle perd ses fractions légères, s'oxyde et, avec l'éthanol, attire l'humidité. Après plusieurs années, elle forme des vernis et des dépôts.

- vidangez entièrement le réservoir et inspectez-le (rouille, dépôts) ;
- remplacez le filtre à essence s'il y en a un ;
- vérifiez le robinet et les durites, qui durcissent et se fendillent ;
- sur une moto à carburateurs, un démontage et un nettoyage complet sont presque toujours nécessaires : gicleurs bouchés, pointeaux collés, membranes durcies ;
- sur une moto à injection, la pompe et les injecteurs peuvent souffrir d'une essence très ancienne.

Un réservoir rouillé intérieurement continuera d'envoyer des particules dans le circuit : il doit être traité ou remplacé.

## Batterie et faisceau

Une batterie restée déchargée plusieurs années est très probablement hors d'usage, même si elle semble reprendre une charge. Prévoyez son remplacement par le modèle préconisé. Avant de brancher une batterie neuve, vérifiez l'absence de court-circuit évident et l'état des fusibles. Contrôlez ensuite :

- les cosses et connecteurs (oxydation) ;
- le faisceau, notamment là où des rongeurs ont pu passer ;
- la masse moteur et châssis ;
- fusibles, relais, éclairage et commandes.

## Huiles et liquides

Tous les liquides vieillissent, même sans rouler :

- **huile moteur et filtre** : à remplacer avant le premier démarrage prolongé, l'huile usagée contient des acides ;
- **liquide de refroidissement** : à remplacer, il perd ses propriétés anticorrosion ;
- **liquide de frein et d'embrayage hydraulique** : il absorbe l'humidité avec le temps, à remplacer systématiquement ;
- **huile de fourche** : souvent dégradée, à prévoir selon l'état des joints ;
- **huile de transmission finale** sur les motos à cardan.

## Freins et durites

Les freins sont un point de sécurité. Après une longue immobilisation :

- les pistons d'étriers peuvent être grippés ou corrodés ;
- les joints de maître-cylindre durcissent ;
- les durites en caoutchouc vieillissent et peuvent gonfler sous pression ;
- les disques peuvent être oxydés.

Une révision complète du système de freinage (démontage, nettoyage, joints si nécessaire, purge) est indispensable avant de reprendre la route. Ne roulez pas avec des freins dont vous n'êtes pas certain.

## Pneus vieillis

Un pneu vieillit même sans s'user. Le caoutchouc durcit, se craquelle et perd son adhérence. Regardez le code DOT sur le flanc : les quatre derniers chiffres indiquent la semaine et l'année de fabrication. Des pneus de plusieurs années, craquelés ou déformés après un long stationnement, doivent être remplacés. Vérifiez aussi les chambres à air et les fonds de jante.

## Premier démarrage et essais

Une fois les étapes précédentes faites :

- démarrez et laissez chauffer en surveillant température, fuites et bruits ;
- vérifiez le fonctionnement du ralenti, de l'embrayage, des vitesses ;
- contrôlez l'éclairage, les clignotants, le klaxon ;
- faites un premier essai court et prudent, à proximité, en testant les freins à basse vitesse ;
- recontrôlez les niveaux et l'absence de fuites après l'essai.

Ne prévoyez pas une longue sortie tout de suite : quelques trajets progressifs permettent de détecter ce qui a été oublié. Après les premières dizaines de kilomètres, refaites un tour des serrages, de la tension de chaîne et des niveaux, et surveillez le comportement des freins et de l'embrayage.

## Contrôle technique et papiers

En Belgique, selon la situation de la moto (changement de propriétaire, réimmatriculation, véhicule ancêtre), un passage au contrôle technique et des démarches administratives peuvent être nécessaires. Renseignez-vous auprès des organismes compétents avant de reprendre la route, et vérifiez que l'assurance est active.

## En résumé

Remettre une moto en route après des années, c'est d'abord ne rien forcer, puis remplacer méthodiquement ce que le temps a dégradé. Si vous préférez confier cette étape, l'atelier propose une [remise en route complète](/services/remise-en-route). Pour éviter d'en arriver là la prochaine fois, voir comment [préparer sa moto pour l'hiver](/blog/preparer-moto-hiver).
`,
  },
  {
    id: 'art-15',
    slug: 'choisir-pneu-enduro',
    title: 'Quel pneu enduro choisir selon votre terrain ?',
    metaTitle: 'Quel pneu enduro choisir ? Terrain, gomme, bib mousse',
    metaDescription: 'Homologué ou non, terrain gras ou sec, gomme tendre ou dure, bib mousse ou chambre : les critères pour choisir le bon pneu enduro et savoir quand le changer.',
    category: 'Pneumatiques',
    readTime: '6 min de lecture',
    publishedDate: '02 Janvier 2027',
    author: 'Atelier Ride Factory',
    keywords: [
      'quel pneu enduro choisir',
      'pneu enduro terrain gras',
      'bib mousse ou chambre à air',
      'pression pneu enduro',
      'montage pneu moto Mons',
    ],
    summary: 'Le pneu est le seul lien entre votre moto et le terrain. Homologation, type de sol, dureté de gomme, pression, bib mousse ou chambre : les critères concrets pour faire le bon choix.',
    content: `
En enduro, le pneu change plus le comportement de la moto que la plupart des accessoires. Un bon pneu adapté au terrain donne de la motricité, de la confiance et de la sécurité. Un mauvais choix fatigue le pilote et use la mécanique. Voici les critères à considérer.

## Homologué ou non

La première question est réglementaire. Si votre moto est immatriculée et que vous roulez sur la voie publique, y compris pour rejoindre une piste ou un terrain, elle doit être équipée de pneus homologués pour la route (marquage DOT et/ou E selon les marchés, indices de charge et de vitesse compatibles).

Les pneus marqués « NHS » (not for highway service) ou destinés à la compétition ne sont pas homologués route. Ils sont réservés aux terrains privés, aux circuits et aux épreuves où le règlement les autorise. Le règlement de chaque compétition précise d'ailleurs le type de pneus admis : vérifiez-le avant d'acheter.

## Terrain gras, sec, rocheux

### Terrain gras et boueux

Il faut des crampons espacés qui s'auto-nettoient, et une carcasse assez souple pour que le pneu « morde ». Un pneu dont les crampons se remplissent de boue devient un slick.

### Terrain sec et dur

Les crampons plus rapprochés offrent plus de surface de contact et s'usent moins vite. Sur sol dur, un pneu trop tendre s'use rapidement et les crampons peuvent s'arracher.

### Terrain rocheux et racines

On recherche une carcasse robuste qui résiste aux pincements et aux coupures, et une gomme qui accroche sur la pierre mouillée. Les pneus de type « extrême » ou hard enduro, à gomme très tendre, sont conçus pour ces conditions.

### Terrain mixte

C'est la situation la plus fréquente en balade. Un pneu intermédiaire polyvalent est souvent le meilleur compromis.

## Dureté de gomme

La gomme (le mélange) influence l'accroche et la longévité :

- **gomme tendre** : excellente adhérence sur pierre et racines, mais usure rapide, surtout sur route ;
- **gomme médium** : compromis le plus courant ;
- **gomme dure** : pour sols durs et abrasifs, longévité supérieure.

Le « gripster » est une catégorie de pneus arrière à gomme très tendre et crampons bas, prisée en hard enduro et en trial-enduro : très efficace en franchissement, il s'use vite et n'est pas adapté à tous les usages.

## Pression : principes

La pression conditionne l'accroche, le confort et la résistance aux crevaisons. Il n'existe pas de bonne pression universelle : elle dépend du pneu, de la moto, du poids du pilote, du terrain et du type de montage (chambre ou mousse).

Les principes :

- une pression basse augmente la surface de contact et l'accroche, mais expose au pincement et à la crevaison, et peut endommager la jante ;
- une pression plus élevée protège la jante et réduit les pincements, au prix d'une accroche moindre ;
- sur route, respectez les pressions indiquées par le constructeur de la moto ou du pneu ;
- mesurez à froid avec un manomètre précis adapté aux basses pressions.

Faites des essais progressifs et notez vos réglages selon les terrains. Un pilote léger sur un terrain gras et un pilote lourd sur un sol caillouteux n'utiliseront pas la même pression avec le même pneu. Le fabricant du pneu publie souvent des recommandations d'usage : c'est un bon point de départ. Contrôlez la pression avant chaque sortie, car une chambre à air perd naturellement un peu de pression avec le temps.

## Bib mousse ou chambre à air

La **bib mousse** remplace la chambre à air par un anneau de mousse : plus de crevaison possible, ce qui est un vrai avantage en enduro. Ses contraintes :

- montage plus physique, qui demande méthode et outillage ;
- lubrification spécifique entre mousse et pneu ;
- comportement qui évolue avec l'usure de la mousse, qui se tasse avec le temps et la chaleur ;
- usage réservé au tout-terrain : les bib mousse ne sont pas prévues pour une utilisation routière à vitesse soutenue, vérifiez les préconisations du fabricant.

La **chambre à air renforcée** reste plus simple, moins chère et permet d'ajuster la pression, mais elle peut crever. Le choix dépend de votre pratique : balade mixte avec liaisons routières, randonnée tout-terrain, compétition.

## Quand changer

Changez votre pneu quand :

- les crampons sont arrondis ou usés au point de perdre leur efficacité ;
- des crampons sont arrachés ou fendus ;
- la carcasse présente des coupures, hernies ou déformations ;
- le pneu a vieilli (craquelures, gomme durcie), même peu usé ;
- sur route, l'usure atteint les témoins ou la limite légale.

Le pneu arrière s'use généralement beaucoup plus vite que l'avant. Le contrôle des pneus fait partie de nos [vérifications avant sortie enduro](/blog/controles-avant-sortie-enduro).

## Montage à l'atelier

Un montage soigné, c'est aussi contrôler la jante, le fond de jante, les rayons, le bloque-pneu et les roulements de roue pendant que la roue est déposée. Pour un montage de pneu ou de bib mousse, voir notre service [pneus et bib mousse](/services/pneus-bib-mousse). Si vous préparez un voyage, le choix des pneus fait partie de la [préparation d'un trail pour le voyage](/blog/preparer-moto-trail-voyage).

## En résumé

Le bon pneu dépend d'abord de votre terrain et de votre usage, puis de la réglementation. Choisissez la gomme et le montage en conséquence, et ajustez la pression par essais.
`,
  },
  {
    id: 'art-16',
    slug: 'entretien-chaine-moto',
    title: 'Entretien de la chaîne moto : nettoyer, graisser, régler, changer',
    metaTitle: 'Entretien chaîne moto : nettoyage, graissage, tension',
    metaDescription: 'Nettoyer, graisser, régler la tension et mesurer l\'allongement : la méthode pour entretenir la chaîne de votre moto et savoir quand changer le kit.',
    category: 'Mécanique & Atelier',
    readTime: '6 min de lecture',
    publishedDate: '09 Janvier 2027',
    author: 'Atelier Ride Factory',
    keywords: [
      'entretien chaîne moto',
      'tension chaîne moto',
      'graisser chaîne moto',
      'changer kit chaîne',
      'usure pignon moto',
    ],
    summary: 'Une chaîne bien entretenue transmet mieux la puissance, dure plus longtemps et protège les pignons. Nettoyage, graissage, tension, mesure d\'usure : la méthode complète, avec les spécificités du tout-terrain.',
    content: `
La chaîne transmet toute la puissance du moteur à la roue arrière. Mal entretenue, elle s'use vite, use les pignons, fait perdre du rendement et peut casser, avec des conséquences sérieuses pour le carter, le cadre ou le pilote. Son entretien est simple et régulier.

## Nettoyer

Une chaîne sale mélange graisse et poussière en une pâte abrasive qui use rouleaux et dents de pignon.

- utilisez un nettoyant chaîne compatible avec les joints toriques (O-ring, X-ring...) ;
- frottez avec une brosse adaptée ;
- évitez les solvants agressifs (essence, diluants) qui attaquent les joints ;
- évitez le jet haute pression dirigé sur la chaîne, qui chasse la graisse interne au-delà des joints ;
- essuyez et laissez sécher avant de graisser.

En tout-terrain, un nettoyage après chaque sortie boueuse est une bonne habitude.

## Graisser

Une chaîne à joints a une graisse interne enfermée entre les maillons. Le lubrifiant extérieur protège les joints, les rouleaux et limite la corrosion.

- graissez une chaîne propre et sèche, idéalement encore tiède après un roulage ;
- visez l'intérieur de la chaîne, côté rouleaux et joints ;
- laissez le produit pénétrer avant de rouler pour limiter les projections ;
- essuyez l'excédent.

En tout-terrain, un lubrifiant peu collant évite que la poussière et le sable s'accumulent. Sur route, la fréquence dépend du kilométrage et de la météo : la pluie impose un graissage plus fréquent.

## Régler la tension

Une chaîne trop tendue charge les roulements de sortie de boîte et de roue et s'use plus vite. Une chaîne trop lâche peut sauter, frapper le bras oscillant ou abîmer le guide-chaîne.

La tension (ou flèche) se mesure à l'endroit et dans les conditions indiquées par le constructeur : moto sur béquille ou sur ses roues, avec ou sans pilote, roue arrière libre ou non. Les valeurs varient beaucoup selon les modèles, surtout entre une moto de route et une moto d'enduro à grand débattement. Consultez le manuel de votre moto.

Bonnes pratiques :

- tournez la roue et mesurez à plusieurs endroits : la chaîne s'use parfois de façon irrégulière, réglez sur le point le plus tendu ;
- utilisez les repères des tendeurs des deux côtés pour garder la roue alignée ;
- vérifiez l'alignement par une autre méthode si possible, les repères n'étant pas toujours fiables ;
- serrez l'axe de roue au couple prescrit et contrôlez à nouveau la tension.

## Mesurer l'allongement

Une chaîne ne « s'allonge » pas parce que l'acier s'étire, mais parce que les axes et les douilles s'usent : le pas augmente. Pour juger l'usure :

- mesurez la longueur d'un nombre défini de maillons sous tension et comparez avec la limite du manuel ;
- utilisez une jauge d'usure de chaîne adaptée ;
- essayez de soulever la chaîne à l'arrière de la couronne : si elle s'écarte nettement des dents, elle est usée ;
- repérez les maillons raides qui ne s'articulent plus librement.

Si la tension doit être refaite très souvent, ou si les tendeurs arrivent en butée, le kit approche de sa fin.

## Usure des pignons

Les pignons s'usent avec la chaîne. Signes d'usure :

- dents pointues, en forme de crochet ou de vague ;
- dents ébréchées ou déformées ;
- couronne voilée ou fixations desserrées.

Le pignon de sortie de boîte, plus petit, s'use souvent plus vite que la couronne. Une couronne en aluminium, fréquente en tout-terrain pour son poids, s'use aussi plus vite qu'une couronne en acier. Le choix du matériau dépend donc de l'usage : compétition, où le poids compte, ou balade et voyage, où la longévité prime. Un pignon usé produit souvent un bruit de transmission plus fort et des à-coups à la remise des gaz.

## Changer le kit complet

On remplace chaîne, pignon et couronne ensemble. Monter une chaîne neuve sur des pignons usés, ou l'inverse, accélère l'usure de la pièce neuve.

Points d'attention au remplacement :

- respectez le pas, la largeur et le nombre de maillons d'origine, ou la configuration calculée si vous modifiez la démultiplication ;
- le maillon d'attache doit être correctement monté : rivé avec l'outil adapté pour un maillon à river, ou attache rapide orientée dans le bon sens pour un maillon à clip ;
- contrôlez le guide-chaîne, le patin de bras oscillant et le tendeur, qui s'usent aussi ;
- serrez la couronne et le pignon au couple prescrit, avec le frein-filet ou la rondelle-frein prévus.

Un maillon mal monté est un risque réel de casse. En cas de doute, confiez l'opération à un atelier dans le cadre d'un [entretien](/services/entretien).

## Spécificités en tout-terrain

- **la boue et le sable** usent la chaîne très vite : nettoyage et graissage fréquents ;
- **le débattement** des suspensions modifie la tension : c'est pour cela que les motos d'enduro et de cross demandent plus de flèche au repos ;
- **le patin et le guide-chaîne** sont soumis aux chocs et à l'abrasion : à contrôler régulièrement ;
- **les chocs** sur la couronne (pierres, souches) peuvent la voiler ou casser des dents.

Le contrôle de la chaîne fait partie de la routine de nos [contrôles avant sortie enduro](/blog/controles-avant-sortie-enduro) et de l'[entretien d'une moto de cross](/blog/entretien-moto-cross).

## En résumé

Nettoyer, graisser, régler et mesurer : quatre gestes simples qui multiplient la durée de vie de la transmission. Quand l'usure est là, on remplace le kit complet avec un montage soigné.
`,
  },
  {
    id: 'art-17',
    slug: 'entretien-suspensions-moto',
    title: 'Entretien des suspensions moto : fourche et amortisseur',
    metaTitle: 'Entretien suspension moto : fourche, amortisseur, réglages',
    metaDescription: 'Huile de fourche, joints spi, révision d\'amortisseur, SAG, compression et détente : comprendre l\'entretien des suspensions de votre moto tout-terrain.',
    category: 'Enduro',
    readTime: '6 min de lecture',
    publishedDate: '17 Janvier 2027',
    author: 'Atelier Ride Factory',
    keywords: [
      'entretien suspension moto',
      'révision fourche moto',
      'joint spi fourche fuite',
      'réglage SAG moto',
      'révision amortisseur enduro',
    ],
    summary: 'Les suspensions travaillent en permanence, surtout en tout-terrain. Huile qui se dégrade, joints qui fuient, réglages oubliés : comment entretenir fourche et amortisseur et reconnaître les signes d\'usure.',
    content: `
Les suspensions conditionnent la motricité, le freinage, la précision et la fatigue du pilote. Elles s'usent progressivement, si bien qu'on s'habitue à une fourche fatiguée sans s'en rendre compte. Un entretien régulier et des réglages adaptés changent la moto.

## Pourquoi l'huile de fourche se dégrade

L'huile de fourche ne sert pas qu'à lubrifier : elle produit l'amortissement en passant par des orifices et des clapets calibrés. Avec le temps et les cycles :

- elle se charge de particules métalliques issues des bagues de friction ;
- elle se cisaille et perd ses propriétés ;
- elle peut se mélanger à de l'eau ou de la poussière entrée par les joints ;
- elle s'échauffe et s'émulsionne sur un usage intensif.

Résultat : un amortissement moins constant, plus mou ou au contraire plus sec selon les cas, et une usure accélérée des pièces internes.

## Joints spi et cache-poussières

Le joint spi assure l'étanchéité entre le tube plongeur et le fourreau. Le cache-poussières, placé au-dessus, l'en protège. Une fuite (film d'huile sur le tube, coulures sur le fourreau) a souvent une cause simple :

- de la terre ou du sable coincé sous la lèvre du joint ;
- un tube rayé ou piqué, qui abîmera tout joint neuf ;
- un joint simplement usé.

Un nettoyage sous le cache-poussières avec un outil adapté peut parfois suffire. Si la fuite persiste, le remplacement des joints s'impose. **Point de sécurité** : de l'huile qui coule sur l'étrier ou le disque avant compromet le freinage. Ne roulez pas avec une fourche qui fuit abondamment.

Nettoyer les tubes après chaque sortie et purger l'air des fourreaux sur les fourches qui en sont équipées, selon le manuel, aide à préserver les joints.

## Intervalles indicatifs (selon constructeur)

Les constructeurs donnent des intervalles de vidange de fourche et de révision d'amortisseur, en heures pour les motos tout-terrain, en kilomètres pour les motos de route. Ces intervalles varient selon le modèle, la technologie de fourche et l'usage. Le manuel d'entretien de votre moto est la référence.

Un usage intensif (compétition, sable, boue, pilote lourd) justifie des intervalles plus courts. À l'inverse, une moto qui roule peu mérite quand même une révision périodique, car l'huile et les joints vieillissent aussi avec le temps.

## Amortisseur : entretien et révision

L'amortisseur arrière contient de l'huile sous pression d'azote, séparée par un piston flottant ou une vessie selon la conception. Son entretien courant se limite à :

- nettoyer le corps et la tige ;
- vérifier l'absence de fuite au niveau du joint de tige ;
- contrôler les rotules et silentblocs de fixation.

La révision (vidange, remplacement des joints, contrôle de la tige et de la pression d'azote) demande un démontage et un outillage spécifique. **L'amortisseur est sous pression de gaz : son démontage par un non-spécialiste est dangereux.**

Les biellettes de suspension arrière et l'axe de bras oscillant font partie du système : leurs roulements doivent être nettoyés et graissés régulièrement (voir [vérifier les roulements](/blog/verifier-roulements-moto)).

## Réglages de base (SAG, compression, détente)

### Le SAG

Le SAG est l'enfoncement de la suspension sous le poids de la moto (SAG statique) puis avec le pilote en tenue (SAG dynamique ou de course). Il se règle par la précharge du ressort de l'amortisseur. C'est le premier réglage à faire : sans un SAG correct, les autres réglages n'ont pas de sens. Les valeurs cibles sont indiquées par le constructeur. Si la précharge nécessaire sort de la plage normale, le ressort n'est peut-être pas adapté à votre poids.

### La compression

Elle freine l'enfoncement de la suspension. Trop fermée, la moto est dure et rebondit sur les chocs ; trop ouverte, elle talonne et plonge.

### La détente

Elle freine le retour de la suspension. Trop ouverte, la moto rebondit et l'arrière « pompe » ; trop fermée, la suspension n'a pas le temps de revenir entre deux chocs et s'enfonce progressivement.

Partez des réglages d'origine indiqués dans le manuel, notez-les, puis modifiez un réglage à la fois, par petits pas, sur un terrain connu.

## Signes d'usure

- fuite d'huile au joint spi ou à l'amortisseur ;
- talonnages fréquents alors que les réglages n'ont pas changé ;
- fourche qui plonge excessivement au freinage ;
- arrière qui rebondit ou manque de motricité ;
- bruits de clapet, de cognement ou grincements ;
- jeu dans les bagues ou les fixations ;
- réglages qui ne produisent plus d'effet perceptible.

## Ce que fait l'atelier

Une révision de suspension comprend le démontage, le nettoyage, le contrôle des tubes, bagues et joints, le remplacement de l'huile et des pièces d'usure, puis le remontage aux réglages souhaités. Les modalités (révision réalisée à l'atelier ou confiée à un spécialiste partenaire) sont à confirmer lors de la prise de rendez-vous. Vous pouvez demander un contrôle de vos suspensions dans le cadre d'un [entretien](/services/entretien). Pour une moto de cross, voir aussi l'[entretien d'une moto de cross](/blog/entretien-moto-cross).

## En résumé

Des suspensions entretenues et réglées pour votre poids rendent la moto plus sûre et moins fatigante. Surveillez les fuites, respectez les intervalles du constructeur et commencez toujours par le SAG.
`,
  },
  {
    id: 'art-18',
    slug: 'controles-avant-sortie-enduro',
    title: 'Les vérifications à faire avant une sortie enduro',
    metaTitle: 'Vérifications avant sortie enduro : la routine en 10 minutes',
    metaDescription: 'Serrages, pneus, chaîne, freins, filtre à air, niveaux et équipement : la routine de contrôle à faire avant chaque sortie enduro ou tout-terrain.',
    category: 'Enduro',
    readTime: '5 min de lecture',
    publishedDate: '24 Janvier 2027',
    author: 'Atelier Ride Factory',
    keywords: [
      'vérifications avant sortie enduro',
      'check-up moto avant sortie',
      'contrôle moto tout-terrain',
      'routine entretien enduro',
      'préparation sortie enduro',
    ],
    summary: 'Dix minutes de contrôle avant de partir évitent la plupart des pannes en sortie. Serrages, pneus, chaîne, freins, filtre, niveaux et équipement : la routine à adopter, et ce qu\'il faut faire au retour.',
    content: `
La plupart des pannes en sortie enduro ne sont pas des casses imprévisibles : une vis desserrée, un filtre mal remis, une chaîne trop tendue, une pression oubliée. Une routine de contrôle courte et toujours identique évite l'essentiel de ces mauvaises surprises.

## La routine en 10 minutes

L'idée est de faire le tour de la moto toujours dans le même ordre, pour ne rien oublier. Une moto propre se contrôle beaucoup mieux : c'est pour cela que le contrôle commence en réalité après la sortie précédente. Si possible, placez la moto sur un lève-moto, roue avant et arrière libres. Une lampe torche aide à voir sous le réservoir, autour du moteur et dans les recoins où une fuite ou une fissure passe facilement inaperçue.

Avec l'habitude, cette routine devient automatique et ne prend que quelques minutes. Écrire la liste et la garder dans la caisse à outils ou le fourgon aide à ne rien sauter, surtout les jours de départ matinal où l'on est pressé.

## Serrages

Les vibrations et les chocs desserrent les fixations. Contrôlez au minimum :

- axes de roue et pinces de fourche ;
- vis des tés de fourche et du guidon ;
- étriers de frein et disques ;
- couronne et pignon ;
- sabot, échappement et silencieux ;
- repose-pieds, leviers et sélecteur ;
- fixation de la selle et du réservoir.

Vérifiez aussi les rayons : un rayon desserré se repère au toucher ou au son. Les serrages se font au couple indiqué par le constructeur, avec une clé dynamométrique pour les éléments de sécurité.

## Pneus et pression

- pression contrôlée à froid, adaptée au terrain du jour et à votre montage (chambre ou mousse) ;
- état des crampons et de la carcasse, absence de coupure ;
- bloque-pneu serré, valve droite ;
- jeu des roulements de roue : tentez de faire bouger la roue latéralement.

Le choix et la pression des pneus sont détaillés dans [quel pneu enduro choisir](/blog/choisir-pneu-enduro).

## Chaîne

- tension conforme au manuel, mesurée au point le plus tendu ;
- chaîne propre et graissée ;
- maillon d'attache en place ;
- état du patin, du guide-chaîne et des pignons.

Voir notre guide complet sur l'[entretien de la chaîne](/blog/entretien-chaine-moto).

## Freins

**Point de sécurité.** Contrôlez :

- épaisseur des plaquettes avant et arrière ;
- niveau et aspect du liquide de frein ;
- garde et efficacité des leviers et pédale ;
- absence de fuite sur les durites et étriers ;
- état des disques (voile, rayures profondes, huile).

Un frein spongieux ou une course qui augmente sont des signaux d'alerte : ne partez pas sans avoir trouvé la cause. En tout-terrain, les plaquettes s'usent très vite dans la boue et le sable : une paire peut disparaître en une seule journée humide. Emporter un jeu de rechange lors d'une longue sortie est une précaution raisonnable. Vérifiez aussi que la pédale de frein arrière n'a pas été tordue lors d'une chute, ce qui peut maintenir les plaquettes en contact et faire chauffer le frein.

## Filtre à air

C'est la protection du moteur. Vérifiez qu'il est propre, huilé, correctement positionné et que le couvercle est bien fermé. Un filtre mal monté laisse passer la poussière directement dans le moteur, avec des conséquences graves pour le piston et le cylindre.

## Niveaux

- huile moteur ou huile de boîte selon le moteur, au niveau prescrit ;
- liquide de refroidissement ;
- carburant, et mélange correct pour un 2T ;
- liquide d'embrayage hydraulique le cas échéant.

Profitez-en pour regarder sous la moto : une tache d'huile ou de liquide de refroidissement révèle une fuite.

## Commandes et électricité

- câble d'accélérateur qui revient seul en position fermée, guidon braqué à gauche et à droite ;
- embrayage avec une garde correcte ;
- coupe-circuit fonctionnel ;
- éclairage, si la moto est immatriculée et emprunte la route ;
- démarrage à froid et ralenti stable, sans bruit inhabituel ni voyant allumé.

## Équipement pilote

La moto n'est pas seule à devoir être prête :

- casque, lunettes (et écran de rechange par temps de boue), gants, bottes, protections ;
- sac d'hydratation rempli ;
- kit minimal : outils de base, démonte-pneus, chambre ou mèches, maillon de chaîne, collier, ruban adhésif ;
- téléphone chargé, et itinéraire communiqué à un proche si vous roulez seul.

## Après la sortie : lavage et contrôle

C'est à ce moment que se prépare la sortie suivante :

- lavez la moto sans diriger la haute pression sur les roulements, joints, connecteurs et boîte à air (bouchez l'échappement et protégez l'admission) ;
- séchez, puis protégez les pièces métalliques nues ;
- nettoyez et graissez la chaîne ;
- nettoyez ou remplacez le filtre à air ;
- notez les heures moteur et ce qui doit être surveillé ;
- faites l'inspection de la moto propre : fissures, fuites, pièces tordues ;
- commandez sans attendre les pièces repérées comme usées, pour qu'elles soient là avant la prochaine sortie.

Faire ce travail le jour même, quand la moto est encore fraîche dans votre mémoire, permet aussi de noter les bruits ou comportements inhabituels ressentis pendant la sortie. Une remarque notée à chaud vaut mieux qu'un vague souvenir la semaine suivante.

## En résumé

La routine avant et après sortie prend peu de temps et évite la majorité des pannes. Pour un bilan plus poussé avant la saison, l'atelier peut réaliser un [entretien complet](/services/entretien) de votre moto.
`,
  },
  {
    id: 'art-19',
    slug: 'entretien-moto-cross',
    title: 'Entretien d\'une moto de cross : le suivi aux heures moteur',
    metaTitle: 'Entretien moto cross : filtre, vidange, haut moteur, suivi',
    metaDescription: 'Après chaque roulage, filtre à air, vidange, haut moteur, transmission et suspensions : organiser l\'entretien d\'une moto de cross aux heures moteur.',
    category: 'Motocross',
    readTime: '6 min de lecture',
    publishedDate: '01 Février 2027',
    author: 'Atelier Ride Factory',
    keywords: [
      'entretien moto cross',
      'entretien motocross heures',
      'vidange moto cross',
      'filtre à air moto cross',
      'carnet entretien moto cross',
    ],
    summary: 'Une moto de cross travaille à haut régime, sous des contraintes extrêmes. Son entretien se pense en heures moteur, pas en kilomètres. Voici comment l\'organiser, du lavage après roulage jusqu\'au haut moteur.',
    content: `
Une moto de cross est conçue pour la performance, pas pour la longévité. Moteur poussé dans les tours, sauts, réceptions, sable et boue : chaque heure de roulage compte. L'entretien s'organise en heures moteur, avec une rigueur plus grande que sur une moto d'enduro ou de route.

## Entretien après chaque roulage

Après chaque séance, quelques opérations ne se discutent pas :

- **lavage** soigneux, en évitant la haute pression sur roulements, joints de fourche, connecteurs et boîte à air ;
- **filtre à air** nettoyé et réhuilé, ou remplacé par un filtre propre ;
- **chaîne** nettoyée, graissée et tension contrôlée ;
- **serrages** passés en revue : axes, tés, guidon, étriers, sabot, échappement, rayons ;
- **purge des fourreaux de fourche** sur les modèles qui en sont équipés ;
- **niveaux** et recherche de fuites ;
- **relevé des heures** au compteur.

C'est aussi le moment d'inspecter la moto propre : cadre, bras oscillant, garde-boue, durites, radiateurs. Les radiateurs, souvent touchés lors des chutes, peuvent être pliés ou fuir discrètement ; une durite pincée ou un collier desserré suffit à provoquer une surchauffe à la séance suivante. Regardez aussi l'état des plaquettes et des disques, mis à rude épreuve par la boue.

## Toutes les X heures : se référer au constructeur

Le manuel d'entretien de chaque moto de cross contient un tableau des opérations à réaliser selon les heures de fonctionnement : vidange, contrôle des soupapes, piston, embrayage, révision des suspensions, etc. Ces intervalles diffèrent d'un modèle à l'autre, d'une cylindrée à l'autre, et entre 2T et 4T. Ils correspondent à un usage donné : en compétition ou sur sol sablonneux, il est prudent de les raccourcir.

Ne vous fiez pas à un intervalle entendu au bord de la piste pour une autre moto : prenez celui de votre manuel. Si vous achetez une moto d'occasion sans historique fiable, partez du principe que les échéances sont dépassées : un contrôle du haut moteur, une vidange complète et une révision des suspensions permettent de repartir sur une base connue.

## Filtre à air

Sur une moto de cross, c'est la pièce d'entretien la plus importante. La poussière et le sable sont aspirés en quantité, surtout derrière d'autres pilotes.

- ayez plusieurs filtres préparés à l'avance, propres et huilés, dans des sachets fermés ;
- graissez le bord d'appui pour l'étanchéité ;
- vérifiez le positionnement sur la cage, et l'état du manchon d'admission ;
- après démontage, regardez la face interne du filtre et le manchon : la moindre trace de poussière côté moteur doit vous alerter.

## Vidange

Sur un **4T**, l'huile lubrifie à la fois le moteur, la boîte et l'embrayage dans la plupart des cas. Elle travaille à température élevée et se dégrade vite. Vidange, filtre à huile et nettoyage des crépines selon le manuel. Utilisez l'huile de viscosité et de norme prescrites, compatible avec l'embrayage à bain d'huile.

Sur un **2T**, la vidange concerne l'huile de boîte, avec un intervalle propre au modèle. Pour le reste, voir notre guide sur l'[entretien d'une moto 2 temps](/blog/entretien-moto-2-temps).

À chaque vidange, regardez l'huile usagée : paillettes métalliques, aspect laiteux ou odeur d'essence sont des indices à prendre au sérieux.

## Haut moteur

Le haut moteur concentre l'usure en motocross :

- **piston et segments** : à remplacer selon les heures du manuel et l'état mesuré ;
- **cylindre** : contrôle de l'alésage et du revêtement ;
- **sur un 4T** : contrôle du jeu aux soupapes, qui tend à se réduire avec l'usure des sièges ; un démarrage difficile à chaud peut en être le signe ;
- **sur un 2T** : valve d'échappement et boîte à clapets.

Le sujet est détaillé dans notre article [quand changer le piston](/blog/quand-changer-piston-moto-enduro).

## Transmission

- kit chaîne : usure de la chaîne, des pignons, du patin et du guide ;
- embrayage : disques garnis, disques lisses et ressorts s'usent vite en cross ; un embrayage qui patine ou broute est à contrôler ;
- commande d'embrayage : câble lubrifié ou circuit hydraulique purgé.

## Suspensions

Les sauts et les réceptions sollicitent fortement fourche et amortisseur. Leur révision se fait aux intervalles donnés par le constructeur ou le fabricant de suspension. Entre deux révisions, surveillez les fuites, les talonnages et l'évolution du comportement. Les biellettes et l'axe de bras oscillant demandent un démontage, un nettoyage et un graissage réguliers. Le sujet est développé dans l'article sur l'[entretien des suspensions](/blog/entretien-suspensions-moto).

## Tenir un carnet

Un carnet d'entretien est l'outil le plus utile du pilote de cross :

- date et heures moteur à chaque intervention ;
- pièces remplacées, références et quantités d'huile ;
- valeurs mesurées : compression, jeu aux soupapes, tension de chaîne ;
- réglages de suspension et pressions par terrain ;
- remarques de comportement (bruits, pertes de puissance).

Ce carnet permet d'anticiper les pièces, de planifier les interventions entre deux épreuves et de valoriser la moto à la revente. Il aide aussi à relier un symptôme à une cause : une perte de puissance qui apparaît juste après un changement de filtre ou de réglage se diagnostique beaucoup plus vite quand tout est noté.

## En résumé

L'entretien d'une moto de cross repose sur une routine après chaque roulage et un suivi rigoureux aux heures moteur du constructeur. Pour un entretien planifié selon le compteur de votre moto, voir notre service [entretien](/services/entretien).
`,
  },
  {
    id: 'art-20',
    slug: 'signes-refection-moteur-moto',
    title: 'Les signes qu\'une réfection moteur s\'impose sur votre moto',
    metaTitle: 'Signes d\'une réfection moteur moto : quand s\'inquiéter',
    metaDescription: 'Perte de puissance, démarrage difficile, bruits, fumée, compression faible : les signes qui indiquent qu\'une réfection moteur de votre moto est nécessaire.',
    category: 'Mécanique & Atelier',
    readTime: '6 min de lecture',
    publishedDate: '09 Février 2027',
    author: 'Atelier Ride Factory',
    keywords: [
      'signes réfection moteur moto',
      'perte de compression moto',
      'bruit moteur moto 2T',
      'fumée moteur moto',
      'réfection moteur Mons',
    ],
    summary: 'Un moteur fatigué prévient presque toujours avant de lâcher. Perte de puissance, bruits, fumée, compression en baisse : savoir lire ces signes permet d\'intervenir avant la casse, et de choisir entre réfection partielle et complète.',
    content: `
Un moteur de moto, et plus encore un moteur tout-terrain, finit par s'user. La bonne nouvelle, c'est qu'il prévient presque toujours. Reconnaître les signes à temps permet souvent de limiter l'intervention au haut moteur, plutôt que de découvrir un bas moteur endommagé après une casse.

## Perte de puissance

C'est le signe le plus courant, et le plus progressif. La moto reprend moins bien, peine en montée, demande un rapport de moins. Les causes possibles sont nombreuses :

- usure du piston et des segments, qui laissent fuir la compression ;
- soupapes qui ne ferment plus correctement sur un 4T ;
- clapets fatigués ou valve d'échappement calaminée sur un 2T ;
- mais aussi filtre à air encrassé, carburation déréglée, échappement bouché, embrayage qui patine.

Avant de conclure à l'usure moteur, il faut écarter les causes simples. C'est tout l'intérêt d'un [diagnostic](/services/reparation-diagnostic).

## Démarrage difficile

Un moteur usé démarre plus difficilement, car la compression baisse. Quelques nuances :

- **sur un 4T**, un démarrage difficile surtout à chaud peut indiquer un jeu aux soupapes trop faible : la soupape ne se ferme plus complètement. C'est à traiter rapidement, car une soupape qui ne se refroidit plus sur son siège peut se dégrader ;
- **sur un 2T**, un démarrage difficile peut venir des segments, d'un joint spi de vilebrequin qui prend l'air, ou d'une carburation encrassée.

## Bruits anormaux

Le bruit renseigne beaucoup, à condition de savoir l'écouter :

- **claquement à froid** qui s'atténue en chauffant : jeu piston/cylindre important ;
- **cliquetis métallique** en haut moteur sur un 4T : distribution, soupapes, tendeur de chaîne de distribution ;
- **grondement ou vibration** qui augmente avec le régime : roulements de vilebrequin ou de boîte ;
- **cognement sourd** sous charge : jeu de bielle, situation à traiter sans attendre.

Un bruit nouveau doit toujours être identifié avant de continuer à rouler. Filmer la moto au ralenti et en accélération avec un téléphone aide le mécanicien à entendre ce que vous avez entendu, surtout si le bruit est intermittent. Certains annoncent une casse proche, avec un risque de blocage moteur, donc de chute.

## Consommation d'huile et fumée

- **sur un 4T**, une fumée bleutée et une baisse du niveau d'huile indiquent généralement des segments ou des guides de soupape usés ;
- **fumée blanche persistante** et baisse du niveau de liquide de refroidissement : joint de culasse ou fissure, à vérifier rapidement ;
- **sur un 2T**, la fumée fait partie du fonctionnement, mais un changement net (beaucoup plus de fumée, huile de boîte qui baisse) peut indiquer un joint spi de vilebrequin côté boîte qui fuit.

## Compression faible

Le test de compression est la mesure de base. Il se fait avec un compressiomètre, dans les conditions prescrites par le constructeur, et se compare à la valeur du manuel et aux mesures précédentes. Un test de fuite complète utilement : il indique où la compression se perd (segments, soupapes d'admission, d'échappement, joint de culasse).

Une valeur unique sans référence est difficile à interpréter, d'autant que les compressiomètres eux-mêmes ne donnent pas tous la même lecture : c'est pourquoi noter ses mesures dans un carnet est si utile. Voir aussi notre article [quand changer le piston d'une moto d'enduro](/blog/quand-changer-piston-moto-enduro).

## Ce qu'on vérifie au diagnostic

Avant d'ouvrir un moteur, un diagnostic méthodique permet de cibler l'intervention :

- écoute du moteur à froid et à chaud ;
- test de compression et, si besoin, test de fuite ;
- contrôle de l'allumage, de la bougie et de l'alimentation ;
- vérification du filtre à air et du conduit d'admission (traces de poussière) ;
- examen de l'huile vidangée et du filtre à huile (particules) ;
- sur un 4T, contrôle du jeu aux soupapes ;
- sur un 2T, inspection du piston par la lumière d'échappement et contrôle des clapets.

Ce diagnostic évite de remplacer des pièces au hasard et permet d'établir un devis argumenté. Pour qu'il soit le plus utile possible, venez avec ce que vous savez de la moto : heures ou kilométrage, dernières interventions, conditions d'apparition du symptôme (à froid, à chaud, sous charge, après une chute ou une sortie dans l'eau). Ces informations orientent souvent la recherche dès les premières minutes.

## Réfection partielle ou complète

### Réfection du haut moteur

Elle concerne le cylindre, le piston, les segments, et sur un 4T la culasse (soupapes, sièges, guides, ressorts). C'est la situation la plus fréquente quand l'usure est prise à temps.

### Réfection complète

Elle s'ajoute au haut moteur et concerne le bas moteur : vilebrequin et embiellage, roulements, joints spi, boîte de vitesses, embrayage, pompe à eau. Elle devient nécessaire quand l'usure est généralisée, après une casse ou sur un moteur au long historique inconnu.

Le choix se fait après démontage et mesures, en comparant les cotes relevées aux tolérances du constructeur. Les délais dépendent de l'état du moteur et de la disponibilité des pièces : ils se confirment après le diagnostic.

## En résumé

Perte de puissance, démarrage difficile, bruits, fumée et compression en baisse sont des signaux à prendre au sérieux. Plus tôt ils sont traités, plus l'intervention reste limitée. Pour un diagnostic avant de tout ouvrir, ou une [réfection moteur 2T ou 4T](/services/refection-moteur), vous pouvez [contacter l'atelier](/contact).
`,
  },
  {
    id: 'art-21',
    slug: 'preparer-moto-hiver',
    title: 'Préparer sa moto pour l\'hiver : hivernage ou roulage',
    metaTitle: 'Hivernage moto : préparer sa moto pour l\'hiver',
    metaDescription: 'Rouler l\'hiver ou remiser, nettoyage anticorrosion, carburant, batterie, pneus, vidange : comment préparer votre moto pour passer l\'hiver sans dégâts.',
    category: 'Mécanique & Atelier',
    readTime: '6 min de lecture',
    publishedDate: '17 Février 2027',
    author: 'Atelier Ride Factory',
    keywords: [
      'hivernage moto',
      'préparer moto hiver',
      'batterie moto hiver',
      'stockage moto hiver',
      'révision moto hiver Mons',
    ],
    summary: 'L\'hiver belge est humide et salé. Que vous rouliez ou que vous remisiez votre moto, quelques précautions évitent la corrosion, la batterie à plat et l\'essence dégradée au printemps.',
    content: `
En Belgique, l'hiver rime avec humidité, routes salées et températures proches de zéro. Une moto mal préparée pour cette période en ressort avec de la corrosion, une batterie hors d'usage ou un circuit d'essence encrassé. Que vous continuiez à rouler ou que vous remisiez votre machine, la préparation fait la différence.

## Rouler l'hiver ou remiser

### Si vous continuez à rouler

- le sel de déneigement est très corrosif : rincez la moto à l'eau claire après chaque sortie sur route salée, sans haute pression sur les roulements et connecteurs ;
- appliquez une protection anticorrosion sur les pièces métalliques nues (en évitant disques et plaquettes) ;
- graissez la chaîne plus souvent ;
- adaptez les pneus : un pneu froid accroche beaucoup moins, la prudence s'impose ;
- vérifiez l'éclairage, essentiel avec les journées courtes ;
- contrôlez la batterie, plus sollicitée par le froid.

### Si vous remisez

Les étapes qui suivent concernent une moto immobilisée plusieurs semaines ou plusieurs mois.

## Nettoyage et protection anticorrosion

Ne remisez jamais une moto sale. La boue et le sel retiennent l'humidité contre le métal et attaquent l'aluminium, l'acier et les connecteurs.

- lavez soigneusement, puis séchez complètement, en roulant quelques minutes ou avec de l'air comprimé ;
- appliquez un produit de protection sur le cadre, les pièces nues, la visserie et l'échappement ;
- graissez la chaîne ;
- protégez les commandes et les câbles ;
- évitez absolument de mettre du produit gras sur les disques et plaquettes de frein.

## Carburant

L'essence se dégrade en quelques mois, surtout avec l'éthanol qui attire l'humidité. Selon la durée et le type d'alimentation :

- remplir le réservoir limite la condensation et la corrosion interne d'un réservoir métallique ; un stabilisateur de carburant aide à préserver l'essence ;
- sur une moto à carburateur, vider les cuves évite les dépôts qui bouchent les gicleurs ;
- sur un 2T, évitez de laisser un mélange vieillir dans le réservoir et le carburateur.

Suivez les recommandations du constructeur pour votre modèle. Sur une moto à injection, la pompe à essence et les injecteurs supportent mal une essence très vieillie : un réservoir rempli de carburant frais et stabilisé reste la solution la plus courante pour un remisage de quelques mois.

## Batterie

Une batterie qui se décharge en dessous d'un certain seuil peut être endommagée de façon irréversible, et le froid accélère le phénomène.

- branchez un chargeur de maintien adapté à la technologie de votre batterie (plomb, AGM, gel, lithium) ;
- ou déposez la batterie et stockez-la au sec, hors gel, en la rechargeant périodiquement ;
- vérifiez la propreté des cosses.

Les batteries lithium ont des exigences de charge spécifiques : utilisez un chargeur compatible. Sur les motos équipées d'une alarme, d'un tracker ou d'une horloge, la consommation à l'arrêt vide la batterie plus vite : le chargeur de maintien est alors presque indispensable. Une prise de charge rapide installée à demeure simplifie le branchement tout l'hiver.

## Pneus et stockage

- gonflez les pneus à la pression d'utilisation, voire légèrement plus selon les recommandations du fabricant ;
- si possible, placez la moto sur béquilles d'atelier pour soulager les pneus et les suspensions ;
- stockez dans un local sec et ventilé, à l'abri des variations brusques de température ;
- utilisez une housse respirante : une bâche étanche emprisonne l'humidité ;
- obturez l'échappement et l'admission contre les rongeurs, et notez-le pour ne pas oublier de les retirer ;
- évitez de stocker la moto à proximité de produits chimiques, d'engrais ou d'une chaudière, sources de corrosion ou de risque ;
- si la moto reste sur ses roues, déplacez-la de temps en temps pour que les pneus ne reposent pas toujours au même endroit.

## Vidange avant ou après

L'huile usagée contient des résidus de combustion et des acides qui peuvent attaquer les surfaces internes pendant une longue immobilisation. C'est pourquoi beaucoup de mécaniciens recommandent de **vidanger avant l'hivernage**, puis de faire tourner brièvement le moteur pour que l'huile neuve circule. Si l'échéance d'entretien tombe au printemps, c'est aussi une option de vidanger à ce moment-là : l'essentiel est de ne pas laisser une huile très usagée plusieurs mois dans le moteur. Votre manuel constructeur peut préciser une procédure de remisage.

Vérifiez aussi le liquide de refroidissement : sa protection antigel doit être suffisante pour les températures de votre local.

L'hiver est aussi un bon moment pour faire réaliser l'entretien annuel, la révision des suspensions ou les réparations repoussées pendant la saison. Voir notre service [entretien](/services/entretien).

## Au printemps : remise en route

Après l'hiver :

- retirez les obturateurs d'échappement et d'admission ;
- remontez ou contrôlez la batterie ;
- vérifiez les niveaux, la pression des pneus, la tension et le graissage de la chaîne ;
- contrôlez les freins avant de rouler : **les disques peuvent être oxydés et le premier freinage moins efficace** ;
- démarrez, laissez chauffer et faites un premier essai prudent.

Si la moto est restée immobilisée bien plus longtemps qu'un hiver, la démarche est plus complète : voir [remettre en route une moto après plusieurs années](/blog/remettre-en-route-moto-apres-plusieurs-annees), ou notre service de [remise en route](/services/remise-en-route).

## En résumé

Une moto propre, protégée, avec un carburant stabilisé, une batterie entretenue et une huile saine passe l'hiver sans dommage. Au printemps, quelques contrôles suffisent pour reprendre la route en sécurité.
`,
  },
  {
    id: 'art-22',
    slug: 'verifier-roulements-moto',
    title: 'Vérifier les roulements de sa moto : roues, direction, bras oscillant',
    metaTitle: 'Roulement de roue moto usé : comment le vérifier',
    metaDescription: 'Roulements de roue, jeu de direction, bras oscillant et biellettes : comment détecter un roulement usé sur votre moto et pourquoi le tout-terrain les use vite.',
    category: 'Mécanique & Atelier',
    readTime: '5 min de lecture',
    publishedDate: '25 Février 2027',
    author: 'Atelier Ride Factory',
    keywords: [
      'roulement roue moto usé',
      'jeu de direction moto',
      'roulement colonne de direction',
      'biellette suspension moto',
      'contrôle roulements moto',
    ],
    summary: 'Les roulements sont discrets jusqu\'au jour où ils lâchent. Roues, direction, bras oscillant et biellettes : comment les contrôler simplement, et pourquoi l\'eau et la boue les usent si vite en tout-terrain.',
    content: `
Les roulements travaillent sans qu'on y pense, et c'est justement le problème. Un roulement usé dégrade la précision de la moto, le freinage et la tenue de route, et peut finir par se bloquer ou se désagréger. Leur contrôle est simple et devrait faire partie de toute routine d'entretien.

## Roulements de roue

Chaque roue tourne sur deux roulements ou plus, protégés par des joints spi. Un roulement de roue usé se manifeste par :

- du jeu latéral dans la roue ;
- une rotation qui accroche, grince ou présente des points durs ;
- un bruit de roulement (grondement) qui varie avec la vitesse ;
- des entretoises ou joints abîmés, de la rouille au niveau du moyeu.

**Point de sécurité** : un roulement de roue très usé peut chauffer, se bloquer ou laisser la roue prendre un jeu dangereux, en particulier au freinage. Il se remplace sans attendre.

## Jeu de direction

La colonne de direction pivote sur deux roulements, souvent à rouleaux coniques, dans le cadre. Deux défauts sont possibles :

- **du jeu** : la fourche « cogne » au freinage, la direction manque de précision ;
- **un point dur** : la direction se bloque légèrement en ligne droite, conséquence de cuvettes marquées par l'usure. La moto devient instable et difficile à tenir droite, notamment à basse vitesse.

Un serrage de direction trop fort ou trop faible a aussi des effets sur la stabilité. Le réglage se fait selon la procédure du constructeur.

## Bras oscillant et biellettes

Le bras oscillant pivote sur des roulements à aiguilles ou des bagues. Sur les motos tout-terrain, le système de biellettes qui actionne l'amortisseur comporte également plusieurs roulements à aiguilles, très exposés à l'eau et à la boue.

Un manque d'entretien entraîne :

- de la corrosion des aiguilles et des axes ;
- un grippage qui dégrade le fonctionnement de la suspension arrière ;
- du jeu latéral ou vertical de la roue arrière ;
- dans les cas extrêmes, des axes grippés difficiles à déposer.

Le démontage, le nettoyage et le graissage des biellettes et de l'axe de bras oscillant sont des opérations d'entretien périodique prévues par les constructeurs pour les motos tout-terrain. Sur une moto neuve, certains mécaniciens conseillent de vérifier la quantité de graisse d'origine dès les premières heures, car elle est parfois insuffisante. Plus ces pièces sont entretenues tôt, plus elles durent, et plus leur démontage reste facile.

## Comment tester

Ces contrôles se font moto sur un lève-moto ou une béquille d'atelier, roue concernée décollée du sol.

### Roues

- saisissez la roue en haut et en bas, puis tentez de la faire basculer latéralement : aucun jeu ne doit être perceptible (attention à ne pas confondre avec un jeu de direction ou de bras oscillant) ;
- faites tourner la roue à la main, frein relâché : elle doit tourner librement, sans bruit ni point dur ;
- roue déposée, tournez la bague intérieure du roulement au doigt : elle doit tourner sans accroche ni craquement.

### Direction

- roue avant décollée, tournez le guidon lentement de butée à butée : le mouvement doit être fluide, sans cran au centre ;
- saisissez le bas des fourreaux et tirez-poussez d'avant en arrière : un claquement indique du jeu.

### Bras oscillant et biellettes

- roue arrière décollée, saisissez l'arrière du bras oscillant et tentez de le faire bouger latéralement ;
- soulevez la roue arrière par le dessous pour détecter un jeu vertical dans la biellette, ressort chargé ou après dépose de l'amortisseur selon les cas ;
- écoutez les grincements en appuyant sur la selle.

## Pourquoi le tout-terrain les use vite

- **l'eau** des gués, de la pluie et du lavage s'infiltre sous les joints ;
- **la haute pression** dirigée sur les moyeux et les biellettes chasse la graisse ;
- **la boue et le sable** sont abrasifs et usent les joints ;
- **les chocs** répétés marquent les pistes de roulement ;
- **l'immobilisation** de la moto encore humide favorise la corrosion.

C'est pourquoi le contrôle des roulements fait partie des [vérifications avant sortie enduro](/blog/controles-avant-sortie-enduro), et pourquoi il faut les inspecter avant un long trajet (voir [préparer sa moto trail pour un voyage](/blog/preparer-moto-trail-voyage)).

## Remplacement

On remplace un roulement par une pièce de mêmes dimensions et de qualité équivalente, avec ses joints spi. Quelques points importants :

- extraction et montage avec des outils adaptés, sans frapper sur la bague qui ne doit pas porter l'effort ;
- remplacement des deux roulements d'une même roue ou d'une même direction en même temps, en général ;
- contrôle de l'état du logement : un logement ovalisé ne tiendra pas un roulement neuf ;
- graissage approprié des roulements de direction et des aiguilles de biellettes ;
- serrage des axes au couple prescrit ;
- contrôle final : roue qui tourne librement, direction fluide, absence de jeu.

Si vous détectez un jeu suspect, un contrôle à l'atelier dans le cadre d'une [réparation ou d'un diagnostic](/services/reparation-diagnostic) permet d'identifier précisément le roulement en cause.

## En résumé

Quelques minutes de contrôle régulier suffisent à repérer un roulement fatigué avant qu'il ne pose un problème de sécurité. En tout-terrain, l'entretien des biellettes et du bras oscillant mérite une attention particulière.
`,
  },
];
