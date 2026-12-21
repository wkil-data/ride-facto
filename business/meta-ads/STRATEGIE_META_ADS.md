# Stratégie Meta Ads (Facebook / Instagram) — RIDE FACTORY

Version : 2026-12-03, mise en place le 2026-12-16

## Mise en place (2026-12-16)
Budget validé par écrit par le gérant : **300 € par mois** (scénario A), soit 10 € par jour.
Les campagnes sont décrites dans `campagnes.json` et créées **en pause** par `node scripts/meta-ads.mjs creer` ;
le gérant les active lui-même dans le Gestionnaire de publicités. Le script refuse tout total supérieur au budget validé / 30.

| Campagne | Objectif | Par jour | Zone | Publicités |
|---|---|---|---|---|
| RF Notoriété Mons | Couverture, 2 vues max par semaine | 2 € | 25 km | Réel 01 (piston), Nouveau garage off-road |
| RF Atelier Mons | Trafic vers le site | 5 € | 30 km | Nouveau garage off-road, Toutes motos |
| RF Tout-terrain | Trafic vers le site | 3 € | 50 km | Enduro spécialiste, Réfection moteur, Bib mousse, Préparation trail |

Sans Pixel ni cookies (pas de bandeau nécessaire) : les clics sont mesurés par Meta, les liens portent des UTM.
Visuels : `content/publicite/2026-12/` (lot `creative/social-posts/lots/2026-12-publicite.json`, composition `PubPhoto`) :
photos d'ambiance Unsplash (licence Unsplash, usage commercial libre, sans logo de marque lisible, sources dans
`creative/motion-design/studio/public/photos/SOURCES.md`) + titres vendeurs, à la demande du gérant (« Prends des images
sur unsplash des disciplines […] et ajoute-y des titres vendeurs »). Les visuels au trait du 2026-12-16 ont été jugés trop faibles.
Suivi : `node scripts/meta-ads.mjs rapport` chaque samedi dans le rapport de la semaine. Une publicité sans résultat
peut être mise en pause ; toute hausse de budget ou nouvelle campagne payante attend l'accord écrit du gérant.

## Règle absolue
**Aucune dépense publicitaire n'est engagée sans budget validé par écrit par le gérant.** Ce document est une proposition. Aucune campagne ne doit être activée, ni aucun moyen de paiement ajouté au compte publicitaire, sans cette validation. Toute modification de budget en cours de campagne suit la même règle.

## 0. Prérequis d'accès manquants (bloquants)

| Prérequis | État au 2026-12-03 | Action / responsable |
|---|---|---|
| Page Facebook Ride Factory | Non vérifiée | Le gérant confirme l'existence et les accès administrateur |
| Compte Instagram professionnel | Non vérifié (`ridefactory.mons` non confirmé) | Confirmer le compte, le relier à la page Facebook |
| Meta Business Suite / portefeuille Business | Aucun accès | Le gérant crée ou partage le portefeuille, puis donne un accès partenaire |
| Compte publicitaire + moyen de paiement | Aucun | Le gérant ajoute lui-même le moyen de paiement après validation du budget |
| Vérification du domaine ride-factory.be | Non faite | Enregistrement DNS TXT chez Hostinger (accès panel requis) ou balise meta dans le site |
| Pixel Meta | Non installé | Voir §4 |
| Conversions API | Non installée | Voir §4 |
| Bannière de consentement cookies | Absente | Prérequis légal avant tout Pixel |
| Pages d'atterrissage | Architecture prévue dans `SEO_STRATEGY.md` | À publier avant les campagnes d'acquisition |
| Visuels réels (photos/vidéos atelier) | À produire | Aucune image IA présentée comme réelle |
| WhatsApp Business relié à la page | Non vérifié | Nécessaire pour les campagnes « clic vers WhatsApp » |

## 1. Les 5 campagnes

Paramètres communs :
- Zone : rayon autour de Petite Rue des Prés 1, 7000 Mons. Belgique uniquement (exclure la France si le rayon déborde, sauf test volontaire).
- Langue : français.
- Âge : 18-65+ (laisser large, Meta optimise ; vérifier ensuite la répartition réelle).
- Centres d'intérêt : Meta a réduit les options de ciblage détaillé ; les utiliser comme **suggestions** dans une audience Advantage+, pas comme filtre strict.
- Ton : sobre, technique, sans promo agressive ni emojis. Tutoiement.
- Visuels : photos et vidéos réelles d'atelier ; formats 4:5 (fil) et 9:16 (Stories/Reels).

### Campagne 1 — Notoriété locale
- **Objectif Meta** : Notoriété (optimisation couverture ou ThruPlay pour la vidéo).
- **Audience** : rayon 25 km autour de Mons. Intérêts suggérés : motos, motocross, enduro, moto tout-terrain, Yamaha, KTM, Honda, Kawasaki, Husqvarna.
- **Placements** : Advantage+ placements, en priorité Reels Instagram/Facebook et Stories.
- **Angles créatifs**
  1. *Visite d'atelier* — Texte : « Un atelier moto à Mons. Toutes motos, ADN tout-terrain. » / Titre : « Ride Factory, Mons » / Description : « Entretien, réparation, préparation ».
  2. *Le geste technique* — Texte : « La mécanique n'est pas une approximation. Chaque détail compte. » / Titre : « Atelier moto à Mons » / Description : « Atelier multimarque ».
  3. *Avant / après* — Texte : « Elle est arrivée fatiguée. Elle repart prête. » / Titre : « Prête à repartir » / Description : « Petite Rue des Prés, Mons ».
- **Landing** : profil Instagram ou page d'accueil `/`.
- **KPI** : couverture, fréquence (plafond 2-3 par semaine), coût pour 1 000 personnes atteintes, taux de visionnage à 50 %, croissance des abonnés.

### Campagne 2 — Acquisition atelier
- **Objectif Meta** : Prospects (Leads) avec destination « site web » (formulaire de contact) ou « messages » (WhatsApp). Si le Pixel n'est pas encore en place : Trafic vers la landing avec suivi des clics WhatsApp/téléphone via UTM.
- **Audience** : rayon 30 km. Advantage+ audience avec suggestions : motos, entretien moto, équipement moto.
- **Placements** : Advantage+.
- **Angles créatifs**
  1. *Entretien* — Texte : « Révision, kit chaîne, freins, pneus. Tu roules, on s'occupe du reste. Rendez-vous sur WhatsApp. » / Titre : « Entretien moto à Mons » / Description : « Toutes marques ».
  2. *Diagnostic* — Texte : « Un bruit, une perte de puissance, un voyant ? On cherche avant de remplacer. » / Titre : « Diagnostic moto » / Description : « Sur rendez-vous ».
  3. *Remise en route* — Texte : « Ta moto dort au garage depuis des années ? Ne la démarre pas avant contrôle. » / Titre : « Remise en route » / Description : « Motos anciennes et immobilisées ».
- **Landing** : `/services/entretien`, `/services/reparation-diagnostic`, `/services/remise-en-route` (un ensemble de publicités par angle) ou conversation WhatsApp.
- **KPI** : coût par prospect (formulaire + WhatsApp), taux de conversion de la landing, part des prospects transformés en rendez-vous (suivi manuel dans Fleety), coût par rendez-vous.

### Campagne 3 — Off road
- **Objectif Meta** : Prospects (ou Trafic en phase de démarrage).
- **Audience** : rayon 50 km (les pratiquants TT acceptent de rouler plus loin pour un spécialiste). Suggestions : motocross, enduro, rallye-raid, Dakar, KTM, Husqvarna, GasGas, Beta, Sherco, moto trail, adventure.
- **Placements** : Reels et fil Instagram en priorité, Facebook en complément.
- **Angles créatifs**
  1. *Réfection moteur* — Texte : « Piston, segments, haut moteur. Réfection 2T et 4T à Mons. On mesure avant d'ouvrir. » / Titre : « Réfection moteur enduro » / Description : « 2T et 4T ».
  2. *Bib mousse* — Texte : « Montage bib mousse sur rendez-vous. Moins de crevaisons, plus de roulage. » / Titre : « Bib mousse à Mons » / Description : « Enduro, rallye ».
  3. *Préparation voyage* — Texte : « Préparer un trail pour la piste : révision, protections, pneus, kit de secours. Prête pour l'inconnu. » / Titre : « Préparation trail voyage » / Description : « Adventure, rallye ».
- **Landing** : `/services/refection-moteur`, `/services/pneus-bib-mousse`, `/services/preparation-voyage-competition`.
- **KPI** : coût par prospect TT, part de prospects TT dans le total, valeur moyenne des devis TT (suivi interne).

### Campagne 4 — Retargeting
- **Objectif Meta** : Prospects (ou Ventes/conversions si les événements sont fiables).
- **Audience** : personnes ayant consenti au suivi et visité le site sur 30 jours (Pixel), interagi avec la page Facebook/Instagram sur 60 jours, regardé 50 % d'une vidéo sur 30 jours. Exclure les prospects des 14 derniers jours.
- **Placements** : Advantage+.
- **Angles créatifs**
  1. *Preuve* — Texte : « Ce qu'on a fait cette semaine à l'atelier. » (carrousel d'interventions réelles) / Titre : « Prendre rendez-vous » / Description : « Réponse sur WhatsApp ».
  2. *Avis* — Texte : citation d'un avis Google réel, avec accord, sans modification. / Titre : « Ils nous ont confié leur moto » / Description : « Avis Google ».
  3. *Rappel simple* — Texte : « Tu cherchais un atelier pour ta moto ? On est à Mons, Petite Rue des Prés 1. » / Titre : « Écris-nous sur WhatsApp » / Description : « +32 472 98 72 53 ».
- **Landing** : `/contact` ou WhatsApp.
- **KPI** : coût par prospect (doit être inférieur aux campagnes froides), fréquence (plafond 4 par semaine), taux de conversion.
- **Condition** : ne démarrer que lorsque l'audience dépasse le seuil minimal fixé par Meta (environ 1 000 personnes) ; sinon, intégrer ces personnes à la campagne 2.

### Campagne 5 — Saisonnalité
- **Objectif Meta** : Prospects.
- **Audience** : rayon 30 km, mêmes suggestions que la campagne 2.
- **Fenêtres** :
  - Février–mars : check-up avant saison, remise en route.
  - Mai–juin : préparation voyage d'été.
  - Octobre–novembre : hivernage, révision d'hiver (« l'atelier est plus disponible maintenant »).
- **Angles créatifs**
  1. *Avant saison* — Texte : « La saison redémarre. Freins, chaîne, pneus, batterie : un check-up avant la première sortie. » / Titre : « Check-up avant saison » / Description : « Places limitées en mars ».  (n'écrire « places limitées » que si c'est vrai)
  2. *Départ en voyage* — Texte : « Tu pars cet été ? On prépare la moto, tu prépares l'itinéraire. » / Titre : « Préparation voyage » / Description : « Trail et adventure ».
  3. *Hivernage* — Texte : « Révision d'hiver : on fait le point pendant que la moto ne roule pas. » / Titre : « Révision d'hiver » / Description : « Atelier à Mons ».
- **Landing** : page service correspondante ou article de blog saisonnier.
- **KPI** : coût par prospect, taux de remplissage de l'atelier en période creuse (suivi interne Fleety).

## 2. Scénarios budgétaires (à valider — aucun engagement)

Montants mensuels hors frais de production. Les coûts par résultat ne sont pas estimés ici : ils seront mesurés sur les 4 premières semaines.

### Scénario A — 300 €/mois (≈ 10 €/jour)
| Campagne | Montant | Remarque |
|---|---|---|
| 1. Notoriété locale | 60 € | Une vidéo atelier |
| 2. Acquisition atelier | 150 € | Un seul ensemble de publicités, 2 angles |
| 3. Off road | 90 € | Angle réfection moteur |
| 4. Retargeting | 0 € | Audience trop petite au départ |
| 5. Saisonnalité | 0 € | Intégrée à la campagne 2 selon le mois |
Limite : peu de données pour optimiser ; l'algorithme sortira difficilement de la phase d'apprentissage sur un objectif Prospects. Utile comme test.

### Scénario B — 600 €/mois (≈ 20 €/jour) — **recommandé**
| Campagne | Montant |
|---|---|
| 1. Notoriété locale | 90 € |
| 2. Acquisition atelier | 210 € |
| 3. Off road | 150 € |
| 4. Retargeting | 60 € (à partir du 2e mois, sinon reporté sur 2) |
| 5. Saisonnalité | 90 € (sur les fenêtres ; hors fenêtre, reporté sur 2) |

### Scénario C — 1 000 €/mois (≈ 33 €/jour)
| Campagne | Montant |
|---|---|
| 1. Notoriété locale | 150 € |
| 2. Acquisition atelier | 300 € |
| 3. Off road | 250 € |
| 4. Retargeting | 100 € |
| 5. Saisonnalité | 200 € |
Pertinent seulement si l'atelier peut absorber la demande supplémentaire et si le suivi des prospects est en place.

### Recommandation
**Scénario B (600 €/mois) sur 3 mois**, pour trois raisons : (1) c'est le minimum raisonnable pour alimenter à la fois l'acquisition générale et le segment off-road, qui est le différenciateur ; (2) il permet de mesurer un coût par prospect par campagne en 4 à 6 semaines ; (3) le risque reste limité. Démarrer en **février–mars** (avant saison) plutôt qu'en décembre, période creuse. Si la capacité atelier est déjà saturée, rester au scénario A orienté off-road et remise en route (meilleure valeur par intervention). Revue mensuelle avec le gérant avant toute reconduction.

## 3. Calendrier de lancement
1. Semaine 1-2 : accès, vérification du domaine, bannière cookies, Pixel + CAPI, landings publiées.
2. Semaine 3 : production de 6 à 9 visuels/vidéos réels.
3. Semaine 4 : validation écrite du budget, création des campagnes en mode brouillon, revue par le gérant.
4. Activation après validation uniquement.
5. Revue à J+14 (diagnostic technique : livraison, événements) et à J+30 (résultats).

## 4. Plan de tracking (RGPD)

### Consentement
- Installer une **bannière de consentement** conforme (RGPD + loi belge, recommandations de l'Autorité de protection des données) : boutons « Accepter » et « Refuser » de même niveau, aucun cookie non essentiel avant consentement, choix par finalité (mesure d'audience, publicité), retrait du consentement possible à tout moment, durée de conservation du choix documentée.
- Outils possibles : une CMP certifiée Google (pour Consent Mode v2) — choix **À VALIDER** selon le budget (certaines ont une offre gratuite pour petits sites).
- Mettre à jour la politique de confidentialité et la politique cookies (finalités, destinataires dont Meta, transferts hors UE, droits).

### Pixel Meta
- Chargé **uniquement après consentement** à la finalité publicitaire.
- Événements navigateur :

| Événement standard | Déclencheur | Paramètres |
|---|---|---|
| PageView | Chaque page (après consentement) | — |
| ViewContent | Vue d'une page `/services/*` | `content_name` = slug du service |
| Contact | Clic sur `tel:`, clic WhatsApp, clic email | `content_category` = canal |
| Lead | Envoi réussi du formulaire de contact/devis | `content_name` = service demandé |
| Schedule | Confirmation de rendez-vous (si un outil de réservation en ligne est ajouté, ou page de confirmation) | `content_name` |

### Conversions API (CAPI)
- Envoi côté serveur des événements **Lead** et **Schedule** (et Contact si techniquement possible), avec le même `event_id` que le Pixel pour la déduplication.
- Option simple : passerelle CAPI (Conversions API Gateway) ou intégration via le backend du formulaire. Le site étant statique (Vite), le formulaire devra passer par une fonction serveur (à définir avec l'équipe technique).
- **Respect du consentement côté serveur** : ne pas envoyer d'événement CAPI pour un visiteur qui a refusé ; transmettre le statut de consentement depuis le navigateur avec la soumission du formulaire.
- Données client (email, téléphone) uniquement hachées (SHA-256), uniquement si consentement, et uniquement si mentionné dans la politique de confidentialité.
- Option « Limited Data Use » non requise pour la Belgique (dispositif américain) ; ne pas confondre avec le RGPD.

### Suivi hors ligne
- Chaque prospect est enregistré dans Fleety avec sa source (Meta campagne X, Google, bouche-à-oreille). C'est la seule façon de mesurer les rendez-vous et le chiffre d'affaires réellement générés, sans inventer de chiffres.
- UTM systématiques : `utm_source=meta&utm_medium=paid&utm_campaign=<campagne>&utm_content=<angle>`.

## 5. Indicateurs de pilotage
- Par campagne : dépense, couverture, fréquence, CTR lien, coût par clic lien, nombre de prospects (Lead + Contact), coût par prospect.
- Atelier : prospects → devis → rendez-vous → interventions (suivi Fleety), délai de réponse aux messages.
- Qualité : commentaires, signalements, part de prospects hors zone ou hors cible.
Aucune cible chiffrée n'est fixée avant 4 semaines de données réelles.
