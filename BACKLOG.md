# Backlog

Priorités : P0 = cette semaine, bloque le chiffre d'affaires · P1 = ce mois · P2 = ensuite · P3 = idée.
`[accès]` = nécessite un accès ou une décision du gérant.

## P0
- [x] Merger la PR et déployer sur Hostinger ; tester `/services`, `/blog/<slug>`, `/contact`, `/sitemap.xml` en production
- [ ] Vérifier la réception du message de test RF-261202-E0D50 (envoyé le 2026-12-03, accepté par le serveur) dans info@ride-factory.be, spams compris dans info@ride-factory.be (vérifier aussi les spams). Si `mail()` est bloqué : passer en SMTP authentifié (secret hors Git)
- [ ] Changer le mot de passe « admin » s'il était réutilisé ailleurs (il était public dans le dépôt)
- [ ] [gérant] E-mails du formulaire en spam : créer la boîte `site@ride-factory.be` + fichier `ride-factory-smtp.php` hors de `public_html` (voir `docs/emails-formulaire.md`)
- [ ] [gérant] Valider le lot réseaux du 7 au 13 décembre (`content/a-valider/2026-S50/`)
- [ ] Remplacer les images IA du site qui montrent des logos de marques, puis retirer le badge « Visuel d'illustration »
- [x] Search Console validée (propriété « Préfixe de l'URL », balise HTML) + sitemap envoyé — 2026-12-04
- [ ] [accès] Google Business Profile : compléter selon `business/seo/GOOGLE_BUSINESS_PROFILE.md`
- [ ] [accès] Confirmer horaires, URL Instagram / Facebook, accès E19/E42

## P1
- [ ] [accès] Prix « à partir de » pour la page `/tarifs` (phase 2)
- [x] URL de la fiche Google Business Profile (sameAs + lien d’avis) : relevée le 2026-12-16, plan dans `business/seo/PLAN_SEO_2026-12.md`
- [ ] Bannière cookies : renseigner `SITE.analytics.ga4Id` / `metaPixelId` (la bannière s'active alors seule)
- [ ] Faire valider par l'atelier les points « à confirmer » des pages services, FAQ et zone (distances, paiements, gardiennage, suspensions)
- [ ] Séance photo/vidéo atelier (shot list : `business/social-media/LIGNE_EDITORIALE.md`), puis remplacer toutes les images IA du site
- [x] Images en WebP / AVIF avec `srcset`
- [x] Pages `/services/<slug>` (6) et `/zone-intervention` (`SEO_STRATEGY.md`)
- [x] Relecture technique des 10 articles existants (affirmations non vérifiées)
- [ ] Bannière cookies conforme + GA4 + Pixel Meta + événements `generate_lead` / `Lead` (déjà appelés par `src/lib/leads.ts` si les outils sont présents)
- [x] Labels accessibles sur tous les champs de formulaire
- [x] Mentions légales, confidentialité, conditions générales en vraies pages (2026-12-04)
- [ ] [accès] Valider les CGV complètes : `content/a-valider/conditions-generales.md`
- [x] Formulaire intelligent : listes marque / modèle / année / cylindrée
- [x] Studio : sound design discret (sons libres de droits) ; intégrer des plans réels dans `02-the-factory`
- [ ] [accès] Budget Meta Ads maximum

## P2
- [ ] Demandes du site -> Fleety (Edge Function `leads-intake`)
- [ ] Rappels d'entretien et demandes d'avis depuis Fleety
- [ ] Bloc avis Google réels sur le site
- [ ] Galerie de réalisations avant/après (vraies photos uniquement)
- [x] Landing pages campagnes : `/hivernage`, `/preparation-voyage`, `/remise-en-route`
- [ ] Cartes cadeaux

## P3
- [ ] Catalogue pièces et consommables en ligne
- [ ] Espace client (dans Fleety, lien client existant pour les devis)
- [ ] Merchandising
