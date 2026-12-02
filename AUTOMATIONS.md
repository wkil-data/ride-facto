# Automatisations

Principe : un déclencheur, des logs, une protection contre les doublons, une notification en cas d'échec, un interrupteur,
des tests. Aucune clé ni donnée client dans Git. Pas d'agent qui tourne « pour rien » : uniquement des déclencheurs.

## En place

### A1 — Réception des demandes du site
| | |
|---|---|
| Objectif | Ne plus perdre aucune demande (rendez-vous, devis, message) |
| Déclencheur | Envoi d'un formulaire (POST `/api/lead.php`) |
| Entrées | Coordonnées, moto, intervention, message, jusqu'à 5 photos (8 Mo max, images uniquement) |
| Sortie | Email à info@ride-factory.be avec référence `RF-AAMMJJ-XXXXX`, Reply-To = client |
| Logs | Ligne technique sans donnée personnelle dans le répertoire temporaire du serveur |
| Doublons | Même email + même contenu en moins de 10 min : ignoré |
| Anti-abus | Champ piège, 6 demandes / heure / IP |
| En cas d'échec | Le visiteur voit un bouton WhatsApp pré-rempli avec sa demande |
| Désactivation | Créer `public_html/api/lead.disabled` |
| Tests | Test navigateur du repli (fait). **Test d'envoi réel en production : à faire** |

### A2 — Production des visuels et vidéos
| | |
|---|---|
| Objectif | Générer les créations aux formats réseaux à partir des fichiers de contenu |
| Déclencheur | Manuel : `node render.mjs all` dans `creative/motion-design/studio` |
| Entrées | `videos.config.json`, `creative/social-posts/*.json` |
| Sorties | MP4 H.264 (vertical, carré, paysage), PNG posts, stories, carrousels, pubs, bannières |

### A3 — Intégration continue
Chaque PR et chaque push sur `main` : TypeScript, build, `scripts/seo-check.mjs` (title, description, H1 unique, canonical, alt, liens internes). Un échec bloque.

### A4 — Surveillance quotidienne du site
`.github/workflows/monitor.yml` (06:30 UTC) exécute `scripts/monitor.mjs` : pages clés en 200, sitemap, robots, et `api/lead.php` qui doit répondre 405 à un GET (preuve que PHP tourne). Échec -> email de notification GitHub au propriétaire du dépôt. Désactivation : Actions > Site monitor > Disable.

### A5 — Reconstruction hebdomadaire
`.github/workflows/weekly-rebuild.yml` (lundi 05:00 UTC) : commit vide sur `main` -> Hostinger reconstruit -> les articles programmés paraissent à leur date.

### A6 — Sound design des vidéos
`creative/motion-design/studio/sound.mjs` : piste audio synthétisée et calée sur chaque vidéo.

## Prévues

| # | Automatisation | Où | Dépend de |
|---|---|---|---|
| A3 | Demande du site -> prospect dans Fleety | Edge Function Supabase | Fleety en production |
| A5 | Rappel d'entretien (date, km, heures, type d'usage) avec consentement | Fleety | A3 |
| A6 | Demande d'avis Google après facture | Fleety | Lien de la fiche GBP |
| A7 | Relances devis non acceptés (J+3, J+10) | Fleety | Email d'envoi Fleety |
| A8 | Rapport hebdomadaire (Search Console, demandes, Meta) | GitHub Actions | Accès API |
| A9 | Publication programmée Instagram / Facebook | Meta Graph API ou outil officiel | Accès Meta |

Choix d'infrastructure : GitHub Actions pour les contrôles et rapports (gratuit, déjà en place), Supabase/Fleety pour
tout ce qui touche aux clients. Pas de n8n ni de serveur supplémentaire tant que ces deux briques suffisent.
