# Packs atelier — RIDE FACTORY

Version : 2026-12-03 — Statut : **BROUILLON, À VALIDER par le gérant et l'atelier**
Sources : `BUSINESS_CONTEXT.md`, `business/growth/NOUVELLES_SOURCES_REVENUS.md` (sections 3.1 à 3.4), `business/strategy/FACTORY_OS.md`.

Ce document décrit six packs. Aucun prix, aucune durée et aucun contenu n'est validé : les contenus sont des propositions à relire par le mécanicien, les durées sont des hypothèses, les prix sont marqués `[PRIX À DÉFINIR]`.

---

## 0. Règles communes à tous les packs

### 0.1 Structure de prix (identique pour les six packs)
| Élément | Règle |
|---|---|
| Main-d'œuvre | **Forfait** par pack : `[PRIX À DÉFINIR]` TVAC. Calculé à partir du temps réel moyen mesuré sur 5 à 10 interventions (pointage Fleety, D-047) × taux horaire atelier `[TAUX À DÉFINIR]`, arrondi. |
| Pièces et consommables | **Au réel**, selon le modèle (huile, filtres, bougie, plaquettes, etc.), listés sur le devis. |
| Travaux complémentaires | Jamais réalisés sans **devis accepté** par le client (acceptation horodatée dans Fleety, phase 5). Seuil d'appel téléphonique : `[MONTANT À DÉFINIR]`. |
| Affichage public | « Main-d'œuvre forfaitaire + pièces au réel. Devis gratuit avant intervention. » Le mot « à partir de » n'est utilisé qu'une fois le prix plancher validé. |
| Variantes de forfait | Prévoir 2 ou 3 niveaux si l'écart de temps est important (ex. 125 cc 2T vs 450 cc 4T ; trail monocylindre vs bicylindre à radiateur d'huile / boîte à air complexe). **À VALIDER après chronométrage.** |

### 0.2 Livrables communs
- Fiche de réception (check-list D-046 Fleety : carburant, objets laissés, dégâts constatés) confirmée par le client.
- Rapport d'intervention écrit : opérations réalisées, valeurs relevées, photos des points d'usure, recommandations classées « à faire maintenant / à surveiller / RAS ».
- Mise à jour dans Fleety : kilométrage ou heures, prochaine échéance d'entretien (D-045).

### 0.3 Prérequis communs côté client
- Moto propre ou supplément nettoyage `[PRIX À DÉFINIR]` (une moto boueuse empêche de voir fuites, fissures et jeux) — **À VALIDER** : imposer ou proposer.
- Clés, et pour les motos immatriculées : certificat d'immatriculation si un essai routier est prévu.
- Informations : marque, modèle, année, kilométrage ou heures moteur, dernier entretien connu, symptômes.

### 0.4 Non inclus dans tous les packs (sauf mention contraire)
Pièces et consommables, travaux supplémentaires découverts (sur devis), réfection moteur, travaux de carrosserie/peinture, contrôle technique officiel, transport de la moto (voir `COLLECTE_LIVRAISON.md`).

### 0.5 Mise en œuvre dans Fleety
Chaque pack = un **article de main-d'œuvre** dans le catalogue (ligne standard de devis/OR) + une **check-list** dans les notes d'OR. Le champ « source » (à créer, voir `FACTORY_OS.md`) permet de mesurer d'où viennent les demandes de pack.

---

## 1. Pack Entretien Enduro

**Cible** : pilotes d'enduro et de cross (2T et 4T), loisir et compétition amateur ; membres de clubs (voir `partenaires/`). Moto souvent non immatriculée ou à usage mixte, entretien compté en heures moteur.

**Contenu détaillé (à valider par l'atelier)**
Niveau « Essentiel » :
1. Réception, relevé des heures moteur, essai statique (démarrage, ralenti, bruits).
2. Vidange moteur (et boîte séparée sur 2T) ; remplacement du filtre à huile (4T) ; nettoyage de la crépine si accessible.
3. Filtre à air : nettoyage, séchage, huilage, contrôle de l'étanchéité du boîtier et de la manchette.
4. Transmission : nettoyage chaîne, contrôle allongement, tension, état pignon / couronne, patin et guide-chaîne.
5. Freinage : épaisseur des plaquettes, état des disques, niveau et aspect du liquide, fonctionnement.
6. Roues : jeu des roulements, rayonnage (contrôle et retension légère), pression ou état de la mousse (bib mousse), état des pneus.
7. Direction et suspensions : jeu de colonne, fuites aux joints spi de fourche et à l'amortisseur, jeu des biellettes.
8. Commandes : câbles, leviers, poignée de gaz (retour), embrayage (garde).
9. Refroidissement : niveau, durites, colliers, radiateurs.
10. Serrage général de la visserie (moteur, cadre, guidon, roues, repose-pieds).
11. Contrôle éclairage et batterie si équipée.
12. Rapport avec photos.

Niveau « Heures moteur » (Essentiel +) :
- Mesure de compression (ou test de fuite selon outillage disponible) et comparaison aux valeurs constructeur.
- Contrôle du jeu aux soupapes (4T) selon l'échéancier constructeur.
- Recommandation chiffrée de remplacement piston / segments si nécessaire (**devis séparé**, rien n'est démonté sans accord).

**Options** (chacune `[PRIX À DÉFINIR]`) : remplacement kit chaîne ; purge liquide de frein ; vidange liquide de refroidissement ; entretien des biellettes (démontage, graissage) ; vidange fourche ; montage pneus / bib mousse ; nettoyage complet.

**Non inclus** : piston, segments, embiellage (réfection moteur sur devis) ; révision complète des suspensions (entretien hydraulique) ; pièces ; préparation à une épreuve (voir pack 5).

**Prérequis client** : heures moteur connues si possible ; historique (dernier piston, dernière vidange) ; moto lavée ; indiquer l'usage (balade, compétition, débutant).

**Durée d'immobilisation** : **à confirmer.** Hypothèse de travail : 1 jour ouvrable pour l'Essentiel, 1 à 2 jours pour Heures moteur, hors attente de pièces.

**Structure de prix** :
| Ligne | Montant |
|---|---|
| Forfait main-d'œuvre Essentiel (2T / 4T) | `[PRIX À DÉFINIR]` |
| Forfait main-d'œuvre Heures moteur (2T / 4T) | `[PRIX À DÉFINIR]` |
| Pièces et consommables | au réel |
| Options | `[PRIX À DÉFINIR]` chacune |

**Argumentaire (3 phrases)**
Une enduro s'use en heures, pas en kilomètres, et une casse moteur coûte bien plus qu'un entretien à temps. Notre pack suit une check-list complète, du filtre à air aux roulements, avec un rapport photo pour savoir exactement où en est ta moto. Le prix de la main-d'œuvre est fixé à l'avance, les pièces sont facturées au réel et rien de plus n'est fait sans ton accord.

**Texte court pour le site**
> **Pack Entretien Enduro.** Vidange, filtre à air, transmission, freins, roulements, serrages, et contrôle compression en option heures moteur. Rapport photo remis à chaque passage. Main-d'œuvre forfaitaire, pièces au réel, devis avant tout travail supplémentaire.

**Texte pour un post**
> Une enduro se surveille en heures moteur.
> Notre Pack Entretien Enduro : vidange, filtre à air, chaîne, freins, roulements, suspensions, serrage complet. Avec l'option heures moteur, on mesure aussi la compression avant qu'elle ne te lâche en pleine spéciale.
> Main-d'œuvre forfaitaire, pièces au réel, rapport photo.
> Rendez-vous : 0470/55.66.96 ou ride-factory.be
> Ride Factory, Mons. Toutes motos. ADN tout-terrain.

(Photo : une moto réelle de l'atelier avec l'accord du propriétaire. Pas d'image générée.)

---

## 2. Pack Entretien Trail

**Cible** : propriétaires de trails et maxi-trails (monocylindres et bicylindres), usage route + chemins, voyageurs. Entretien compté en kilomètres selon le carnet constructeur.

**Contenu détaillé (à valider)**
1. Lecture du carnet d'entretien et identification de l'échéance constructeur (ex. révision intermédiaire ou majeure).
2. Opérations prévues par le constructeur pour cette échéance (vidange, filtres, bougies, liquides, jeu aux soupapes si prévu), **chiffrées séparément si elles dépassent le forfait de base**.
3. Transmission : chaîne (allongement, tension, graissage) ou cardan (niveau d'huile de couple conique selon modèle).
4. Freinage : plaquettes, disques, liquide (date de dernière purge), ABS (témoin, capteurs visibles).
5. Pneus : profondeur, usure irrégulière, date de fabrication (DOT), pression.
6. Roues et direction : roulements, jeu de colonne, rayons si roues à rayons.
7. Suspensions : fuites, réglage de précharge selon la charge déclarée.
8. Électricité : batterie (test de charge), éclairage, clignotants, klaxon, prises accessoires.
9. Lecture des codes défaut via valise si l'atelier dispose de l'outil pour la marque (**À VALIDER** : liste des marques couvertes).
10. Essai routier court et rapport.

**Options** (`[PRIX À DÉFINIR]`) : purge des liquides de frein et d'embrayage ; vidange de fourche ; pose de protections (sabot, protège-mains, crash-bars) ; montage pneus mixtes ; réglage suspensions pour voyage chargé (voir pack 4).

**Non inclus** : pièces ; mises à jour logicielles réservées au réseau constructeur ; travaux sous garantie constructeur (le client doit vérifier si un entretien hors réseau a une incidence sur sa garantie — **à mentionner sans affirmer**) ; pneus.

**Prérequis client** : carnet d'entretien ou historique ; kilométrage ; clé et papiers pour l'essai routier ; signaler les accessoires montés.

**Durée d'immobilisation** : **à confirmer.** Hypothèse : 1 jour ouvrable pour une révision intermédiaire, 1 à 2 jours pour une révision majeure avec jeu aux soupapes.

**Structure de prix**
| Ligne | Montant |
|---|---|
| Forfait main-d'œuvre révision intermédiaire (mono / bicylindre) | `[PRIX À DÉFINIR]` |
| Forfait main-d'œuvre révision majeure (avec jeu aux soupapes) | `[PRIX À DÉFINIR]` — souvent à chiffrer par modèle |
| Pièces, huiles, filtres | au réel |

**Argumentaire (3 phrases)**
Un trail fait la route et les chemins : il mérite un entretien qui regarde les deux. On suit le carnet du constructeur et on ajoute les contrôles qui comptent hors du bitume, comme les roulements, la transmission et l'état des pneus. Main-d'œuvre forfaitaire, pièces au réel, et un rapport clair pour savoir ce qui peut attendre et ce qui ne peut pas.

**Texte court pour le site**
> **Pack Entretien Trail.** Révision selon le carnet constructeur, contrôle transmission, freins, pneus, roulements, électricité et essai routier. Rapport remis à chaque passage. Main-d'œuvre forfaitaire selon l'échéance, pièces au réel.

**Texte pour un post**
> Route le matin, chemin l'après-midi. Ton trail encaisse les deux.
> Pack Entretien Trail : révision constructeur, transmission, freins, pneus, roulements, batterie, essai routier, rapport écrit.
> Main-d'œuvre forfaitaire, pièces au réel.
> Prends rendez-vous : 0470/55.66.96 — ride-factory.be
> Ride Factory, Mons.

---

## 3. Pack Remise en route

**Cible** : motos immobilisées plusieurs mois ou années (hivernage long, grange, héritage, achat d'une ancienne), motos anciennes, enduros restées au garage.

**Contenu détaillé (à valider)**
Phase 1 — Diagnostic (sans démarrage forcé) :
1. Inspection visuelle : fuites, corrosion, état des durites et des câbles, rongeurs.
2. Vérification que le moteur tourne librement (sans forcer).
3. Carburant : état du réservoir (rouille, vernis), robinet, filtre, carburateur(s) ou injection (pompe, injecteurs).
4. Batterie : test ; remplacement si nécessaire.
5. Huile moteur et liquides : niveau, aspect.
6. Freins : liquide, étriers (pistons grippés), plaquettes, disques.
7. Pneus : date de fabrication, craquelures, déformation.
8. **Remise d'un devis de remise en route** avant toute intervention lourde.

Phase 2 — Remise en route (après accord) :
9. Nettoyage du circuit d'essence (réservoir, robinet, carburateur ou contrôle injection).
10. Vidange, filtres, bougie(s), liquide de refroidissement.
11. Purge et remise en état des freins.
12. Premier démarrage, réglage du ralenti et de la carburation si applicable.
13. Contrôle éclairage, essai (route si immatriculée et assurée, sinon statique), liste des travaux restants.

**Options** (`[PRIX À DÉFINIR]`) : traitement de réservoir ; réfection complète carburateur ; pneus ; préparation au contrôle technique (si applicable, **règles à vérifier selon le type de moto**) ; recherche de pièces pour motos anciennes (temps facturé, délai non garanti).

**Non inclus** : réfection moteur, restauration esthétique, démarches administratives d'immatriculation, recherche de pièces introuvables sans accord sur le temps passé.

**Prérequis client** : indiquer la durée d'immobilisation connue ; documents disponibles ; accepter que **le prix total ne soit connu qu'après le diagnostic** ; apporter la moto (ou collecte, voir `COLLECTE_LIVRAISON.md`).

**Durée d'immobilisation** : **à confirmer.** Hypothèse : diagnostic en 1 à 2 jours ouvrables ; remise en route très variable (quelques jours à plusieurs semaines selon pièces, surtout pour les anciennes).

**Structure de prix**
| Ligne | Montant |
|---|---|
| Forfait diagnostic remise en route | `[PRIX À DÉFINIR]` — **À VALIDER** : déductible ou non des travaux si le devis est accepté |
| Forfait main-d'œuvre remise en route de base (phase 2, étapes 9 à 13 sans complication) | `[PRIX À DÉFINIR]` |
| Travaux supplémentaires | sur devis |
| Pièces | au réel |

**Argumentaire (3 phrases)**
Une moto restée immobile peut cacher un carburateur bouché, des freins grippés ou des pneus trop vieux pour rouler en sécurité. On commence par un diagnostic sans forcer le moteur, puis on vous remet un devis clair avant de toucher à quoi que ce soit. Vous savez où vous allez, et la moto repart avec une liste nette de ce qui a été fait et de ce qui reste à prévoir.

**Texte court pour le site**
> **Pack Remise en route.** Pour une moto immobilisée depuis des mois ou des années. Diagnostic sans démarrage forcé, devis, puis circuit d'essence, liquides, freins, batterie, premier démarrage et essai. Le prix exact est connu après le diagnostic.

**Texte pour un post**
> Elle dort depuis trois hivers au fond du garage ?
> Avant de mettre le contact, on vérifie : essence, carburateur, freins, batterie, pneus. Diagnostic d'abord, devis ensuite, et rien n'est fait sans votre accord.
> Pack Remise en route — Ride Factory, Mons.
> 0470/55.66.96 — ride-factory.be

(Saisonnalité suggérée : février–mars, voir `NOUVELLES_SOURCES_REVENUS.md`.)

---

## 4. Pack Préparation voyage

**Cible** : voyageurs trail / adventure avant un départ de plusieurs jours ou semaines (Europe, Balkans, Maroc...), participants aux séjours et balades OFF ROAD, roadtrips en duo ou chargés.

**Contenu détaillé (à valider, à co-construire avec OFF ROAD)**
1. Entretien complet selon kilométrage (pack 2 inclus ou mis à jour pour couvrir la durée du voyage : **on anticipe l'échéance qui tomberait pendant le voyage**).
2. Pneus : contrôle ou montage de pneus adaptés au parcours (fournis au réel).
3. Transmission : état et durée de vie restante estimée du kit ; remplacement recommandé si proche de la limite.
4. Freins et liquides : remplacement si la date de purge est ancienne.
5. Contrôle et pose des protections (sabot, protège-mains, crash-bars, protection de radiateur) fournies par le client ou commandées.
6. Bagagerie : contrôle des supports, serrage, répartition des charges, vérification de la charge maximale admissible.
7. Suspensions : réglage de précharge pour la charge réelle (pilote, passager, bagages).
8. Électricité : batterie, prises USB / 12 V, éclairage additionnel si monté.
9. Kit de secours personnalisé au modèle : outils nécessaires (clés aux bonnes dimensions), chambre(s) ou mèches tubeless, maillon rapide, fusibles, colliers, levier de rechange — **fourni au réel ou liste remise au client**.
10. Briefing de 20 minutes (à valider) : réparer une crevaison, retendre la chaîne, changer un fusible avec le kit de la moto.
11. Rapport et check-list de départ.

**Options** (`[PRIX À DÉFINIR]`) : remplacement préventif du kit chaîne ; pose de bagagerie ; installation GPS / support téléphone ; assistance à distance pendant le voyage par WhatsApp (**à valider** : horaires, responsabilité, aucune garantie de résolution).

**Non inclus** : accessoires et pièces ; assurance et assistance rapatriement (rappeler au client de vérifier les siennes) ; formalités administratives ; garantie de non-panne (aucune préparation ne garantit l'absence de panne).

**Prérequis client** : date de départ, itinéraire et type de terrain, durée, kilométrage prévu, duo ou solo, bagagerie ; prise de rendez-vous **au minimum `[DÉLAI À DÉFINIR, ex. 3 à 4 semaines]` avant le départ** pour commander les pièces.

**Durée d'immobilisation** : **à confirmer.** Hypothèse : 2 à 3 jours ouvrables, plus si pose de nombreux accessoires.

**Structure de prix**
| Ligne | Montant |
|---|---|
| Forfait main-d'œuvre préparation voyage (hors révision constructeur) | `[PRIX À DÉFINIR]` |
| Révision constructeur si due | forfait pack 2 |
| Pose d'accessoires | `[PRIX À DÉFINIR]` par élément ou au temps passé |
| Pièces, pneus, accessoires, kit de secours | au réel |

**Argumentaire (3 phrases)**
Loin de chez soi, une petite panne peut coûter un voyage entier. Nous préparons votre moto pour le parcours réel, avec l'entretien anticipé, les pneus, les protections, la charge et un kit de secours adapté à votre modèle. Vous partez avec un rapport et les bons gestes pour réparer l'essentiel au bord de la piste.

**Texte court pour le site**
> **Pack Préparation voyage.** Entretien anticipé sur la durée du voyage, pneus, protections, bagagerie, réglage pour la charge, kit de secours adapté au modèle et briefing réparations de base. Prenez rendez-vous plusieurs semaines avant le départ.

**Texte pour un post**
> Prête pour l'inconnu ?
> Avant un départ, on prépare la moto pour le vrai parcours : entretien anticipé, pneus, protections, bagagerie, kit de secours, et 20 minutes pour apprendre les réparations de bord de piste.
> Pack Préparation voyage — à réserver plusieurs semaines avant le départ.
> Ride Factory, Mons — 0470/55.66.96

(Saisonnalité suggérée : avril–juin.)

---

## 5. Pack Préparation compétition

**Cible** : pilotes d'enduro, cross, rallye amateur et jeunes pilotes (ex. Belgian Enduro Cup, Young Promotion Enduro Cup, La Chinelle — voir `PARTENARIATS.md`). Préparation avant saison ou avant une épreuve précise.

**Contenu détaillé (à valider)**
1. Pack Entretien Enduro niveau Heures moteur (pack 1).
2. Contrôle de conformité technique **selon le règlement de l'épreuve fourni par le pilote** (plaques, niveau sonore si outillage disponible, guidon, protections, éclairage pour l'enduro) — la conformité finale reste décidée par les commissaires techniques de l'épreuve.
3. Freinage : remplacement des plaquettes si usure > `[SEUIL À DÉFINIR]`, purge.
4. Roues : rayonnage, roulements, montage pneus / bib mousse adaptés au terrain annoncé.
5. Transmission : kit chaîne contrôlé, rapport de démultiplication selon le terrain si demandé.
6. Ergonomie : position des leviers, garde d'embrayage, hauteur du guidon selon le pilote.
7. Réglage de base des suspensions (sag, précharge) au poids du pilote équipé.
8. Contrôle des points de fixation sensibles (repose-pieds, sabot, radiateurs, échappement).
9. Liste de pièces de rechange recommandées pour le paddock.
10. Rapport.

**Options** (`[PRIX À DÉFINIR]`) : entretien hydraulique des suspensions (en interne ou sous-traité, **à préciser**) ; réfection haut moteur préventive ; préparation d'un kit paddock ; assistance sur l'épreuve (voir `EVENEMENTS_ASSISTANCE.md`).

**Non inclus** : pièces ; inscription, licence et affiliation (FMWB / Motorsport Vlaanderen) ; garantie de passage au contrôle technique de l'épreuve ; garantie de résultat ou de fiabilité en course.

**Prérequis client** : règlement de l'épreuve et date ; heures moteur et historique ; poids du pilote équipé ; rendez-vous **au moins `[DÉLAI À DÉFINIR]` avant l'épreuve**.

**Durée d'immobilisation** : **à confirmer.** Hypothèse : 2 à 3 jours ouvrables, plus si réfection moteur ou suspensions.

**Structure de prix**
| Ligne | Montant |
|---|---|
| Forfait main-d'œuvre préparation compétition (incluant le pack 1 Heures moteur) | `[PRIX À DÉFINIR]` |
| Options | `[PRIX À DÉFINIR]` |
| Pièces, pneus, mousses | au réel |

**Argumentaire (3 phrases)**
En course, une pièce négligée se paie en abandon. Nous préparons la moto avec la check-list de l'entretien enduro, un contrôle de conformité selon le règlement de votre épreuve et des réglages à votre gabarit. Vous arrivez au départ avec une moto contrôlée, un rapport et la liste des pièces à garder dans le camion.

**Texte court pour le site**
> **Pack Préparation compétition.** Entretien heures moteur, contrôle selon le règlement de l'épreuve, freins, roues, pneus ou mousses, réglages pilote et liste de pièces de rechange pour le paddock. À réserver avant la saison ou avant une épreuve.

**Texte pour un post**
> La course commence à l'atelier.
> Pack Préparation compétition : entretien heures moteur, contrôle selon le règlement de ton épreuve, freins, roues, mousses, réglages à ton gabarit, liste de pièces pour le paddock.
> Réserve avant la saison.
> Ride Factory, Mons — 0470/55.66.96 — ride-factory.be

---

## 6. Contrôle avant achat

**Cible** : acheteurs d'une moto d'occasion entre particuliers (enduro, trail, route, ancienne), notamment premiers acheteurs et nouveaux permis.

**Contenu détaillé (à valider)**
1. Identification : concordance numéro de cadre / documents présentés (sans valeur d'expertise ni de contrôle d'authenticité des documents).
2. Historique déclaré : factures, carnet, heures ou kilométrage (cohérence apparente).
3. Moteur : démarrage à froid si possible, bruits, fumées, fuites, **mesure de compression** (2T et 4T selon accessibilité).
4. Cadre et bras oscillant : traces de chute, fissures, soudures visibles, alignement apparent.
5. Direction et roues : jeu de colonne, roulements de roue, voile, rayons.
6. Suspensions : fuites, état des tubes, jeu des biellettes.
7. Transmission : chaîne, pignons, embrayage (patinage).
8. Freins : plaquettes, disques, fonctionnement.
9. Électricité : démarreur, éclairage, charge.
10. Essai routier si moto immatriculée, assurée et avec accord écrit du vendeur ; sinon essai statique.
11. Rapport écrit : « constatations au jour du contrôle », liste des frais à prévoir estimés en fourchette.

**Options** (`[PRIX À DÉFINIR]`) : contrôle à domicile du vendeur dans la zone (voir `COLLECTE_LIVRAISON.md`) ; test de fuite moteur ; lecture des codes défaut (selon marque).

**Non inclus** : expertise judiciaire ou d'assurance ; estimation de la valeur de la moto ; garantie sur l'état futur ; démontage moteur ; vérification de vol ou de gage (orienter l'acheteur vers les démarches officielles — **à préciser**).

**Prérequis client** : accord du vendeur pour l'inspection (et pour l'essai) ; présence de l'acheteur ou du vendeur ; documents de la moto ; moto à température ambiante si l'on veut observer le démarrage à froid.

**Durée** : **à confirmer.** Hypothèse : moins d'une heure pour un contrôle standard, davantage avec mesure de compression sur moteur difficile d'accès. Rendez-vous, pas d'immobilisation.

**Structure de prix**
| Ligne | Montant |
|---|---|
| Forfait contrôle standard | `[PRIX À DÉFINIR]` |
| Supplément mesure de compression difficile / test de fuite | `[PRIX À DÉFINIR]` |
| Déplacement (option) | voir `COLLECTE_LIVRAISON.md` |

**Précautions (À VALIDER avec l'assureur et un conseil juridique)**
- Formulation du rapport : « constatations au jour du contrôle, sans démontage », pas de mention « en bon état » générale.
- Limitation de responsabilité dans les conditions de la prestation.
- **Conflit d'intérêts** : si Ride Factory propose un jour du dépôt-vente, ne pas réaliser de contrôle avant achat sur une moto dont l'atelier assure la vente, ou le dire clairement.
- Le rapport est remis au client qui a commandé le contrôle ; ne pas transmettre de données du vendeur à des tiers.

**Argumentaire (3 phrases)**
Une occasion peut cacher une compression faible, une chute mal réparée ou une transmission en fin de vie. Avant de payer, faites contrôler la moto par un atelier neutre qui mesure au lieu de deviner. Vous repartez avec un rapport écrit et une estimation des frais à prévoir pour négocier ou renoncer en connaissance de cause.

**Texte court pour le site**
> **Contrôle avant achat.** Vous achetez une moto d'occasion ? Nous la contrôlons avant que vous payiez : moteur et compression, cadre, roues, suspensions, transmission, freins, électricité. Rapport écrit des constatations du jour. Sur rendez-vous, avec l'accord du vendeur.

**Texte pour un post**
> Avant de payer une occasion, mesure.
> Contrôle avant achat : compression, cadre, roulements, suspensions, transmission, freins, électricité. Rapport écrit des constatations du jour, avec les frais à prévoir.
> Sur rendez-vous, avec l'accord du vendeur.
> Ride Factory, Mons — 0470/55.66.96

---

## 7. Plan de validation (rappel)
1. L'atelier relit chaque contenu et barre ce qui ne se fait pas ou se fait autrement.
2. Chronométrage de 5 à 10 interventions par pack dans Fleety (pointage D-047).
3. Fixation des forfaits par le gérant ; validation des précautions (pack 6) avec l'assureur.
4. Création des articles et check-lists dans Fleety.
5. Publication site / GBP / réseaux uniquement après validation, avec photos réelles.
