# Étude — Service de collecte et livraison des motos — RIDE FACTORY

Version : 2026-12-03 — Statut : **ÉTUDE, À VALIDER**. Aucune distance, durée, coût ni prix n'est mesuré : toutes les valeurs sont des variables à remplir.
Source : `NOUVELLES_SOURCES_REVENUS.md` (idée 8, score 25/40 : investissement et complexité élevés, intérêt pour les clients éloignés).

---

## 1. Objectif et cas d'usage
- Moto en panne ou non immatriculée (enduro, cross, ancienne, remise en route) que le client ne peut pas amener.
- Client sans remorque ni camionnette.
- Client éloigné ou sans temps (entretien périodique, contrat d'entretien).
- Contrôle avant achat chez le vendeur (déplacement sans transport).

Ce que le service **n'est pas** : un dépannage d'urgence sur la route ou en forêt (hors périmètre, responsabilité et horaires différents ; orienter vers un dépanneur ou l'assistance du client).

---

## 2. Zones proposées

Distances à mesurer depuis Petite Rue des Prés 1, 7000 Mons. Les communes citées sont des **exemples à vérifier** (distance routière réelle).

| Zone | Périmètre | Exemples à vérifier | Principe tarifaire |
|---|---|---|---|
| Z1 — Mons | Entité de Mons (anciennes communes fusionnées) | Mons, Jemappes, Cuesmes, Ghlin, Nimy, Havré, Saint-Symphorien, Hyon, Ciply... | Forfait Z1 `[PRIX À DÉFINIR]` |
| Z2 — Couronne 15 km | Jusqu'à environ 15 km | Quaregnon, Frameries, Colfontaine, Quévy, Jurbise, Le Rœulx, Saint-Ghislain (à vérifier) | Forfait Z2 `[PRIX À DÉFINIR]` |
| Z3 — Couronne 30 km | De 15 à environ 30 km | La Louvière, Binche, Boussu, Dour, Soignies, Chièvres, Beloeil (à vérifier) | Forfait Z3 `[PRIX À DÉFINIR]` |
| Hors zone | Au-delà de 30 km (ex. Tournai, Charleroi) | — | Sur devis ou refus ; orienter vers un transporteur partenaire (`PARTENARIATS.md` 1.5) |

Règle : le forfait couvre **un trajet aller (collecte) et un trajet retour (livraison)**, ou les deux séparément `[À DÉCIDER]`.

---

## 3. Équipement nécessaire

| Élément | Remarque | Coût |
|---|---|---|
| Véhicule tracteur ou utilitaire | Existant ? **À VÉRIFIER**. Sinon achat, location ou leasing. | `[À CHIFFRER]` |
| Remorque porte-motos (1 à 3 places) | Vérifier la masse maximale autorisée et le permis requis : un permis B permet de tracter sous conditions de masse (remorque légère ou ensemble limité) — **règles exactes à vérifier**. Immatriculation et assurance de la remorque. | `[À CHIFFRER]` |
| Rampe de chargement, cale-roue | Indispensable pour charger seul une moto en panne. | `[À CHIFFRER]` |
| Sangles à cliquet + sangles de guidon (« soft loops ») | Prévoir un jeu de rechange. | `[À CHIFFRER]` |
| Bâche ou housse | Protection pluie / projections. | `[À CHIFFRER]` |
| Appareil photo / smartphone | Photos état des lieux à la collecte (horodatées), versées dans l'OR Fleety. | Existant |
| Document de prise en charge | Basé sur la check-list de réception Fleety (D-046) : état, carburant, objets, kilométrage, signature (nom tapé) du client. | Existant (Fleety) |
| Gants, chaussures de sécurité, gilet | Sécurité du personnel. | `[À CHIFFRER]` |

---

## 4. Assurance et cadre (À VALIDER avec l'assureur)
1. **Responsabilité civile du véhicule tracteur** : vérifier que l'usage professionnel et la remorque sont couverts.
2. **Dommages à la moto du client pendant le transport** (chargement, transport, déchargement) : vérifier si la police « objets confiés » / RC garagiste couvre le transport hors atelier, ou s'il faut une extension « marchandises transportées ».
3. **Vol** de la moto chargée (arrêt, nuit) : exclure tout stationnement de remorque chargée hors atelier, ou vérifier la couverture.
4. **Accident du travail** lors du chargement (personne seule, moto lourde) : procédure à deux pour les motos de plus de `[POIDS À DÉFINIR]` kg (maxi-trails).
5. **Conditions générales du service** : état des lieux contradictoire, réserves à la livraison, délai de réclamation, motos non roulantes acceptées sous conditions.
6. Transport pour compte propre (motos des clients de l'atelier, accessoire à la réparation) vs transport pour compte d'autrui (licence de transport) : **à vérifier**, surtout si le service est vendu sans réparation associée.

---

## 5. Temps à mesurer

Le coût principal est le temps de mécanicien retiré de l'atelier.

| Étape | Variable | Valeur |
|---|---|---|
| Préparation (attelage, sangles, papiers) | t_prep | `[À MESURER]` min |
| Trajet aller par zone | t_aller(Z1/Z2/Z3) | `[À MESURER]` min |
| Chargement + état des lieux + photos | t_charge | `[À MESURER]` min (plus long si moto en panne) |
| Trajet retour | t_retour(Z) | `[À MESURER]` min |
| Déchargement et rangement | t_decharge | `[À MESURER]` min |
| **Total par trajet simple** | T(Z) = somme | `[À CALCULER]` |

Mesure proposée : chronométrer les 10 premiers transports (y compris ceux faits aujourd'hui de manière informelle) et enregistrer le temps dans Fleety (pointage D-047 sur une ligne « Transport »).

---

## 6. Structure de prix (à définir)

Options à arbitrer par le gérant :
| Option | Avantage | Inconvénient |
|---|---|---|
| A. Forfait par zone (Z1, Z2, Z3), aller ou aller-retour | Lisible, facile à afficher | Moins juste en bordure de zone |
| B. Forfait de base + prix au km au-delà de Z1 | Juste | Moins lisible |
| C. Gratuit en Z1 au-delà d'un montant de travaux `[SEUIL]`, payant sinon | Argument commercial | Coût caché à absorber dans les marges |
| D. Inclus dans les contrats d'entretien (`ABONNEMENT_ATELIER.md`) | Valeur perçue | Coût à intégrer au prix du contrat |

Supplément proposé : moto non roulante, maxi-trail de plus de `[POIDS]` kg, créneau samedi `[PRIX À DÉFINIR]`.

---

## 7. Rentabilité minimale à vérifier

Coût d'un trajet simple en zone Z :

```
Coût(Z) = T(Z) en heures × coût horaire chargé du mécanicien
        + distance aller-retour(Z) en km × coût au km (carburant, usure, entretien véhicule)
        + amortissement par trajet (véhicule + remorque + équipement) / nombre de trajets par an
        + part d'assurance supplémentaire / nombre de trajets par an
```

**Coût d'opportunité** : si l'atelier est plein, une heure de transport remplace une heure facturée à l'atelier. Dans ce cas, comparer au **taux horaire atelier facturé**, pas seulement au coût salarial.

Seuils à vérifier avant lancement :
1. Prix(Z) ≥ Coût(Z) pour chaque zone en mode facturé (options A ou B).
2. En option C (gratuit sous condition) : marge brute des travaux générés ≥ Coût(Z) + marge minimale `[À DÉFINIR]`.
3. Nombre de trajets par mois nécessaires pour amortir l'investissement : N = coûts fixes mensuels / (Prix moyen − coût variable moyen). **Comparer N à la demande observée** (demandes de transport reçues par téléphone, WhatsApp et formulaire : à compter pendant 2 mois avant d'investir).
4. Regrouper les trajets (tournée hebdomadaire `[JOUR À DÉFINIR]`) pour réduire T et le coût au km.

Alternative sans investissement : partenariat avec un dépanneur / transporteur moto local (`PARTENARIATS.md`, 1.5), refacturé au client sans marge ou avec frais de coordination `[À DÉFINIR]`.

---

## 8. Recommandation provisoire
1. **Ne pas investir** avant d'avoir compté la demande réelle pendant 2 mois (champ « besoin de transport » dans le formulaire du site et dans Fleety).
2. Tester en zone Z1 uniquement, avec l'équipement existant s'il y en a, sur créneaux groupés.
3. Étudier en parallèle le partenariat transporteur pour Z2–Z3.
4. Décider après le test, sur la base des temps mesurés et de la marge réelle.

## 9. Textes (à publier uniquement après validation)
Site (court) :
> **Collecte et livraison.** Votre moto ne roule pas ou vous n'avez pas de remorque ? Nous pouvons venir la chercher à Mons et dans les environs, sur rendez-vous. État des lieux photo à la prise en charge. Tarif selon la zone : `[PRIX À DÉFINIR]`.
