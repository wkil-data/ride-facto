# Changelog

## 2026-12-03 — Mise en route

### Site
- Les formulaires de rendez-vous, de devis et de message envoient désormais la demande par email (`public/api/lead.php`), photos jointes, avec référence. Si l'envoi échoue, un bouton WhatsApp pré-rempli prend le relais.
- Vraies URL (`/services`, `/motos`, `/blog`, `/blog/<article>`, `/contact`) avec pré-rendu statique de 15 pages, balises SEO par page, fil d'Ariane et articles en données structurées, sitemap généré, page 404.
- `.htaccess` : réécritures, redirection www, en-têtes de sécurité, cache.
- Supprimé : mot de passe administrateur exposé, annonces de motos fictives (remplacées par « Contrôle avant achat »), liens réseaux morts, affirmations non vérifiées, aperçu « Odoo » fictif.
- H1 de l'accueil : « Toutes motos. ADN tout-terrain. » ; images allégées de 50 %.
- Dépendances inutiles retirées (l'installation échouait).

### Business
- Documentation : contexte, audit, roadmap, backlog, automatisations, Factory OS (= Fleety), charte.
- Stratégie SEO, Google Business Profile, Meta Ads (3 scénarios budgétaires), analyse concurrentielle, nouvelles sources de revenus, partenariats, plan marketing 90 jours.
- Contenus : 30 posts, 20 stories, 10 carrousels, 10 concepts de reels, 10 pubs, calendrier éditorial 90 jours, ligne éditoriale et shot list.

### Studio créatif
- Studio Remotion (`creative/motion-design/studio`) : 5 vidéos de marque générées depuis `videos.config.json` en plusieurs formats, et rendu automatique des visuels de posts, stories, carrousels, pubs, bannières, couverture Facebook et modèle avant/après.
