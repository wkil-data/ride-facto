# Backlog

Priorités : P0 = cette semaine, bloque le chiffre d'affaires · P1 = ce mois · P2 = ensuite · P3 = idée.
`[accès]` = nécessite un accès ou une décision du gérant.

## P0
- [ ] Merger la PR et déployer sur Hostinger ; tester `/services`, `/blog/<slug>`, `/contact`, `/sitemap.xml` en production
- [ ] Envoyer un formulaire réel et vérifier sa réception dans info@ride-factory.be (vérifier aussi les spams). Si `mail()` est bloqué : passer en SMTP authentifié (secret hors Git)
- [ ] Changer le mot de passe « admin » s'il était réutilisé ailleurs (il était public dans le dépôt)
- [ ] [accès] Search Console (validation DNS Hostinger) + soumission du sitemap
- [ ] [accès] Google Business Profile : compléter selon `business/seo/GOOGLE_BUSINESS_PROFILE.md`
- [ ] [accès] Confirmer horaires, URL Instagram / Facebook, accès E19/E42

## P1
- [ ] Séance photo/vidéo atelier (shot list : `business/social-media/LIGNE_EDITORIALE.md`), puis remplacer toutes les images IA du site
- [ ] Images en WebP / AVIF avec `srcset`
- [ ] Pages `/services/<slug>` (6) et `/zone-intervention` (`SEO_STRATEGY.md`)
- [ ] Relecture technique des 10 articles existants (affirmations non vérifiées)
- [ ] Bannière cookies conforme + GA4 + Pixel Meta + événements `generate_lead` / `Lead` (déjà appelés par `src/lib/leads.ts` si les outils sont présents)
- [ ] Labels accessibles sur tous les champs de formulaire
- [ ] Mentions légales : vérifier le numéro d'entreprise et les textes (modale du pied de page)
- [ ] Formulaire intelligent : listes marque / modèle / année / cylindrée
- [ ] Studio : sound design discret (sons libres de droits) ; intégrer des plans réels dans `02-the-factory`
- [ ] [accès] Budget Meta Ads maximum

## P2
- [ ] Demandes du site -> Fleety (Edge Function `leads-intake`)
- [ ] Rappels d'entretien et demandes d'avis depuis Fleety
- [ ] Bloc avis Google réels sur le site
- [ ] Galerie de réalisations avant/après (vraies photos uniquement)
- [ ] Landing pages campagnes : `/hivernage`, `/preparation-voyage`, `/remise-en-route`
- [ ] Cartes cadeaux

## P3
- [ ] Catalogue pièces et consommables en ligne
- [ ] Espace client (dans Fleety, lien client existant pour les devis)
- [ ] Merchandising
