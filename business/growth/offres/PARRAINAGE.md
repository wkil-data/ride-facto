# Programme de parrainage — RIDE FACTORY

Version : 2026-12-03 — Statut : **BROUILLON, À VALIDER (gérant, comptable)**
Source : `NOUVELLES_SOURCES_REVENUS.md` (idée 20, score 32/40 ; section 3.5).

---

## 1. Principe
Un client existant (le **parrain**) recommande Ride Factory à un proche (le **filleul**). Quand le filleul réalise sa **première intervention facturée et payée**, chacun reçoit un avantage.

**Règle absolue** : le parrainage n'a **aucun lien avec un avis Google** ni avec un avis sur une autre plateforme. On ne demande jamais d'avis en échange d'un avantage, on ne conditionne rien à un avis (règles Google sur les avis : pas de contrepartie).

---

## 2. Avantages (à définir par le gérant)

| Bénéficiaire | Avantage proposé (options) | Valeur |
|---|---|---|
| Parrain | (a) bon de réduction sur la main-d'œuvre de la prochaine intervention, ou (b) prestation offerte de faible valeur (ex. contrôle chaîne et pression, nettoyage-graissage chaîne) | `[MONTANT / PRESTATION À DÉFINIR]` |
| Filleul | Avantage de bienvenue sur la première intervention (réduction main-d'œuvre ou prestation offerte) | `[MONTANT / PRESTATION À DÉFINIR]` |

Recommandation : préférer une **prestation de main-d'œuvre offerte** (coût réel faible pour l'atelier, valeur perçue correcte) à une remise sur les pièces.

---

## 3. Règles
1. Le filleul est un **nouveau client** (aucune fiche existante dans Fleety, recherche par email et téléphone).
2. Le filleul indique lui-même le nom du parrain (ou son code) lors de sa demande ou au comptoir. **On ne demande pas au parrain les coordonnées de ses proches** (pas de collecte de données de tiers sans leur accord).
3. L'avantage est attribué après la première facture **payée** du filleul, d'un montant minimum `[SEUIL À DÉFINIR]`.
4. Plafond : `[NOMBRE À DÉFINIR]` parrainages récompensés par parrain et par an.
5. Avantages non cumulables avec `[AUTRES OFFRES À PRÉCISER]`, non échangeables contre de l'argent, valables `[DURÉE À DÉFINIR]`.
6. Le personnel de Ride Factory et leur famille proche : `[ÉLIGIBLES OU NON — À DÉCIDER]`.
7. Ride Factory peut modifier ou arrêter le programme ; les avantages déjà acquis restent valables jusqu'à leur échéance.
8. Comptabilité : traitement TVA des réductions et des prestations offertes **à valider avec le comptable**.

---

## 4. Données personnelles
- Données traitées : lien parrain / filleul, date, avantage attribué. Base légale proposée : exécution de l'offre acceptée par chacun (**à confirmer**).
- Le parrain est informé quand l'avantage lui est attribué, **sans détail sur l'intervention du filleul** (secret commercial et vie privée : on dit seulement « votre parrainage a été validé »).
- Le filleul est informé à sa première demande que le parrain sera prévenu de la validation du parrainage.
- Durée de conservation : `[À DÉFINIR]`, alignée sur la politique de conservation des données de Fleety (module RGPD / conservation).

---

## 5. Mise en œuvre dans Fleety (proposition, à valider côté Fleety)
- Champ « source » (à créer, prévu dans `FACTORY_OS.md`) avec la valeur « Parrainage » + champ « parrain » (lien vers une fiche client existante).
- Avantage enregistré comme **note sur la fiche client** du parrain et du filleul, puis comme ligne de remise sur l'OR concerné.
- Suivi : nombre de parrainages par mois, chiffre d'affaires des filleuls à 6 et 12 mois.

---

## 6. Textes (à publier après validation)

**Carte à remettre avec la facture (recto)**
> Tu connais quelqu'un qui roule ?
> Envoie-le chez Ride Factory. À sa première intervention, il reçoit `[AVANTAGE FILLEUL]` et toi `[AVANTAGE PARRAIN]`.
> Il lui suffit de donner ton nom.

**Verso**
> Conditions : nouveau client uniquement, avantage attribué après la première facture payée du filleul d'au moins `[SEUIL]`, valable `[DURÉE]`, non échangeable contre de l'argent. Détails sur ride-factory.be `[PAGE À CRÉER]`.

**Phrase pour le site**
> **Parrainage.** Recommandez Ride Factory à un proche : à sa première intervention, vous recevez chacun un avantage. Il suffit qu'il donne votre nom. Conditions `[LIEN]`.

**Message WhatsApp au parrain (une fois l'avantage attribué)**
> Salut [Prénom], ton parrainage est validé. Tu as `[AVANTAGE PARRAIN]` à utiliser sur ta prochaine intervention, valable jusqu'au [date]. Merci pour la confiance. Ride Factory
