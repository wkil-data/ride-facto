# Changelog

## 2026-12-04 — Délivrabilité des e-mails du formulaire (fix/emails-delivrabilite)

- `lead.php` envoie par SMTP authentifié Hostinger (SPF + DKIM) dès que les identifiants existent hors du dépôt ; repli sur `mail()` sinon. Voir `docs/emails-formulaire.md`.

## 2026-12-04 — Retrait du contrôle avant achat, animation du titre (fix/retrait-controle-avant-achat)

- Service « contrôle avant achat » retiré : page, menu, pied de page et bouton de l'accueil. `/controle-avant-achat-moto` et `/motos` -> 301 vers `/services`.
- Anciens fichiers d'annonces de motos (inutilisés) supprimés.
- Accueil : les lignes du gros titre montent une à une, puis une barre orange (motif du logo) souligne « ADN ». Rien ne bouge si l'utilisateur a désactivé les animations.

## 2026-12-04 — Logo officiel (feat/logo-officiel)

- Le vrai logo (trois barres orange + « RIDE FACTORY ») remplace le monogramme provisoire dans l'en-tête et le pied de page.
  Vectorisé à partir du fichier fourni : `public/logo.svg`, `public/logo-sombre.svg`, `src/components/logoPaths.ts`.
- Favicons et icône Apple refaits à partir des trois barres ; `logo.png` (données structurées) = logo officiel en 512 px.

## 2026-12-04 — Phase 1 : audit et corrections (fix/audit-seo)

Rapport complet : `docs/audit-2026-12-04.md`.

- H1 de l'accueil réparé, hiérarchie des titres contrôlée en CI, vouvoiement partout, anglicismes retirés des titres.
- Menu harmonisé (un libellé = une URL) ; doublons fusionnés par 301 (`/motos`, `/remise-en-route-moto`, `/preparation-voyage`).
- hreflang propre à chaque page, `lang="fr-BE"`, lastmod réel dans le sitemap, JSON-LD complété (`legalName`, `vatID`, articles).
- Images AVIF + WebP, textes alternatifs descriptifs, polices auto-hébergées, cache long des fichiers de build,
  contraste de l'orange corrigé : Lighthouse mobile ≥ 90 et accessibilité 100 sur les modèles testés.
- Formulaire : accusé de réception au client, filtre anti-robot temporel.
- Pages légales réelles (mentions avec BCE, confidentialité RGPD, conditions générales) ; CGV complètes en brouillon.
- `CLAUDE.md` réécrit (contexte, règles, charte, structure).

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
