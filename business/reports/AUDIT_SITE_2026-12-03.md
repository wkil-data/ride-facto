# Audit de ride-factory.be — 3 décembre 2026

Méthode : lecture complète du code (`wkil-data/ride-facto`), requêtes HTTP sur le site en ligne, test des parcours
dans un navigateur. Pas d'accès à Search Console, Analytics ni au panel Hostinger : aucune donnée de trafic n'est citée.

## Constat général

Le site a été généré avec Google AI Studio (React, Vite). Le design est propre, sobre et cohérent avec la charte.
Mais plusieurs défauts empêchaient le site de faire son travail commercial.

## Problèmes trouvés (par gravité)

| # | Problème | Impact | Statut |
|---|---|---|---|
| 1 | **Les 3 formulaires (rendez-vous, devis du modal, message) n'envoyaient rien.** Le client voyait « demande enregistrée », mais aucune donnée ne partait. | Toutes les demandes web perdues | **Corrigé** : envoi par email via `api/lead.php` + repli WhatsApp pré-rempli si l'envoi échoue |
| 2 | **Mot de passe administrateur en clair dans le code** (dépôt GitHub public et JavaScript du site). L'« admin » ne modifiait en fait que le navigateur de la personne connectée. | Sécurité, fausse impression de gestion du stock | **Corrigé** : supprimé du site. **Changer ce mot de passe partout où il serait réutilisé** |
| 3 | **Une seule URL indexable.** Services, blog (10 articles), contact : tout était sur `/`, sans URL propre. `/blog` et `/services` renvoyaient 404. | SEO quasi nul hors page d'accueil, pas de landing pages pour la pub | **Corrigé** : vraies URL, 15 pages pré-rendues, sitemap généré |
| 4 | **Annonces de motos fictives** (6 motos, photos générées par IA, badge « Certifié 32 points »). | Promesse non vérifiée, risque de confiance | **Corrigé** : remplacées par une page « Contrôle avant achat ». Annonces conservées derrière `SITE.showBikeListings` |
| 5 | Liens vers des réseaux inexistants (YouTube 404, LinkedIn et X non confirmés) dans le pied de page et les données structurées. | Liens morts, signaux incohérents | **Corrigé** (Instagram / Facebook conservés, à confirmer) |
| 6 | Affirmations non vérifiées : protocole « 32 points », moyens de paiement, FAQ en données structurées absente de la page. | Crédibilité, règles Google | **Corrigé** |
| 7 | `npm install` échouait (conflit esbuild / dépendances inutiles Gemini, Express). | Impossible de rebuilder proprement | **Corrigé** |
| 8 | Images de 0,8 à 1 Mo chacune (photos générées par IA). | Vitesse mobile | **Amélioré** (-50 %). À remplacer par de vraies photos en WebP |
| 9 | H1 de l'accueil « DIRT IS PART OF THE JOB. » sans mot-clé. | SEO local | **Corrigé** : « Toutes motos. ADN tout-terrain. » + mention garage moto Mons |
| 10 | Aucun outil de mesure (GA4, Search Console, Pixel) ni bannière de consentement. | Impossible de mesurer | **À faire** (accès requis) |
| 11 | Articles de blog rédigés par IA, avec affirmations à vérifier (« des dizaines de machines chaque saison », valeurs techniques). | Qualité, crédibilité | **À faire** : relecture technique par l'atelier |
| 12 | Champs de formulaire sans `<label>` associé (accessibilité). | Accessibilité, conversion mobile | À faire |
| 13 | Photos du site générées par IA présentées comme l'atelier. | Contraire à la charte | À faire : séance photo réelle (shot list dans `business/social-media/LIGNE_EDITORIALE.md`) |
| 14 | Horaires (lun–sam 9h–18h) et accès « E19/E42 » non confirmés. | Fiabilité des infos | À valider par l'atelier |

## Priorisation des améliorations restantes

Score = impact commercial × urgence / complexité. Coût : interne sauf mention.

| Priorité | Action | Impact | Complexité | Coût |
|---|---|---|---|---|
| P0 | Mettre en ligne cette version et **tester un envoi réel** de formulaire | Très fort | Faible | 0 |
| P0 | Search Console + soumission du sitemap | Fort | Faible | 0 |
| P0 | Fiche Google Business Profile complète | Très fort | Faible | 0 |
| P1 | Séance photo atelier réelle (remplace toutes les images IA) | Fort | Moyenne | 0–300 € |
| P1 | Relecture technique des 10 articles + 12 nouveaux sujets (`SEO_STRATEGY.md`) | Fort | Moyenne | 0 |
| P1 | Pages services dédiées `/services/<slug>` + page zone d'intervention | Fort | Moyenne | 0 |
| P1 | Bannière cookies + GA4 + Pixel Meta (consentement) | Fort | Moyenne | 0–10 €/mois |
| P2 | Formulaire intelligent : sélection marque / modèle / année / cylindrée | Moyen | Moyenne | 0 |
| P2 | Avis Google affichés sur le site (une fois des avis réels obtenus) | Moyen | Faible | 0 |
| P2 | Brancher les demandes du site sur Fleety (fiche client + moto) | Fort | Moyenne | 0 |
| P3 | Espace client, historique, suivi de réparation, rappels d'entretien : **dans Fleety**, pas sur le site | Fort | Élevée | 0 |
