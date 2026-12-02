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

## 2026-12-03 — Phase 2 (croissance)

### Site
- 6 pages services (`/services/<slug>`), 5 landing pages (`/hivernage`, `/preparation-printemps`, `/preparation-voyage`, `/remise-en-route-moto`, `/controle-avant-achat-moto`), `/zone-intervention`, `/faq`, `/glossaire`, page 404 utile.
- Blog : 10 articles réécrits (affirmations inventées et valeurs « universelles » retirées), 12 nouveaux articles publiés progressivement selon leur date, rendu Markdown avec liens et gras.
- Section « Comment ça se passe » en accueil, barre d'actions mobile (appeler, WhatsApp, rendez-vous), suggestions marque/modèle dans le formulaire, libellés accessibles, lien d'évitement.
- Bannière de consentement prête (inactive tant qu'aucun outil de mesure n'est configuré dans `src/config/site.ts`).
- Images en WebP avec `srcset` (environ 3 fois plus légères), textes alternatifs honnêtes (illustrations).
- Données structurées : Service, FAQPage (FAQ visibles), BreadcrumbList, BlogPosting.
- Délais non validés retirés des services.

### Automatisations
- CI GitHub (lint, build, contrôle SEO bloquant), surveillance quotidienne du site en ligne, reconstruction hebdomadaire.

### Studio
- Sound design synthétisé (sans droits tiers) sur toutes les vidéos ; 4 nouveaux concepts (checklist, hivernage, back to life, préparation voyage) ; 3 versions publicitaires de 6 s ; format pub 4:5.
