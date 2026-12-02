# Ride Factory — instructions de travail

Lire d'abord `BUSINESS_CONTEXT.md` (faits, charte, outils réellement disponibles).

## Le repo

| Zone | Contenu |
|---|---|
| `src/`, `public/`, `index.html` | Site ride-factory.be — React 19 + Vite 8 + Tailwind 4 |
| `src/config/site.ts` | Coordonnées, réseaux, endpoint des demandes, options (à modifier ici, pas dans les composants) |
| `src/lib/routes.ts`, `src/lib/seo.ts` | URL réelles et balises SEO par page |
| `scripts/prerender.mjs` | Génère un HTML statique par page + `sitemap.xml` + `404.html` |
| `public/api/lead.php` | Réception des formulaires -> email à info@ride-factory.be (photos jointes) |
| `public/.htaccess` | Réécritures, redirection www, en-têtes de sécurité, cache |
| `business/` | Stratégie, SEO, réseaux sociaux, Meta Ads, croissance, rapports |
| `creative/social-posts/*.json` | Contenus réseaux sociaux (source unique, lue par le studio) |
| `creative/motion-design/studio/` | Studio Remotion : vidéos et visuels générés depuis la config |

## Commandes

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # TypeScript
npm run build      # build client + SSR + pré-rendu dans dist/
npx vite preview   # tester dist/ (les URL sans slash final ne sont résolues que par .htaccess en production)
```

Studio : `cd creative/motion-design/studio && npm install && node render.mjs all` (sortie dans `out/`, non versionnée).

## Déploiement

Hostinger reconstruit et met en ligne **automatiquement chaque push sur `main`** (constaté le 2026-12-03).
Donc : tout passe par une branche + PR ; `main` = production. CI (`.github/workflows/ci.yml`) : lint, build, `npm run seo-check`.
Après mise en ligne : `node scripts/monitor.mjs` (aussi lancé chaque jour par GitHub Actions).
Rollback : `git revert` du commit fautif sur `main`.
Articles programmés : un article daté dans le futur n'est publié qu'à sa date ; `weekly-rebuild.yml` relance le build chaque lundi.

## Règles

- Ne jamais inventer : avis, chiffres, stock, prix, années d'expérience, certifications. Sinon marquer **À VALIDER**.
- Pas d'image générée présentée comme une photo réelle de l'atelier, de l'équipe ou d'une réalisation.
- Aucun secret ni donnée client dans Git. Variables d'environnement / gestionnaire de secrets uniquement.
- Aucune dépense publicitaire sans budget écrit validé.
- Branche + commit clair + `npm run lint && npm run build` avant toute PR.
- Mettre à jour `CHANGELOG.md`, `BACKLOG.md` et `WEEKLY_REPORT.md` à chaque mission.
