# Studio motion design

Studio [Remotion](https://www.remotion.dev) dans `studio/`. Tout est généré à partir de fichiers de configuration :

| Source | Produit |
|---|---|
| `studio/videos.config.json` | 5 vidéos de marque, dans les formats listés (vertical 1080×1920, carré 1080×1080, paysage 1920×1080, portrait 1080×1350) |
| `creative/social-posts/posts.json` (visuels `typo`) | Visuels des posts -> `social-posts/visuels/` |
| `creative/social-posts/stories.json` | Stories typographiques et sondages -> `stories/` |
| `creative/social-posts/carousels.json` | Slides de carrousels -> `social-posts/carrousels/` |
| `creative/social-posts/ads.json` | Pubs Meta carré + story -> `advertising/meta-ads/` |
| Bannières et couverture Facebook | `advertising/bannieres/`, `advertising/facebook/` |
| Modèle avant / après | `templates/` (zones photo à remplir avec de vraies photos) |

```bash
cd creative/motion-design/studio
npm install
npm run studio                    # aperçu et réglages en direct
node render.mjs videos            # toutes les vidéos
node render.mjs videos 05-precision
node render.mjs stills            # tous les visuels
```

Sortie brute : `studio/out/` (non versionné). Les exports livrés sont copiés en JPG / MP4 dans `creative/`.

## Série « Plan technique » (depuis le 2026-12-04)

Pièces dessinées au trait (pignon, chaîne, pneu, batterie, goutte de carburant, bougie), lignes de cote, annotations
JetBrains Mono (« N°01 — HIVERNAGE », « 50.45°N 3.95°E »). Aucune photo, aucune image générée, aucun logo de marque.

| Composition | Usage |
|---|---|
| `TechPortrait` (1080×1350), `TechCarre`, `TechStory` | posts et stories : `numero`, `rubrique`, `titre`, `sousTitre`, `piece`, `cote`, `cta` |
| `TechReel` (1080×1920) | Reel : une pièce se dessine par étape, puis logo et appel à l'action |

```bash
node render.mjs lot 2026-S50          # visuels du lot (creative/social-posts/lots/2026-S50.json) -> content/a-valider/2026-S50/
node render.mjs videos 10-hivernage   # Reel
node sound.mjs 10-hivernage           # ajoute le son (synthétisé, sans droits tiers)
```

Les annotations ne donnent jamais de valeur chiffrée inventée (« VALEUR CONSTRUCTEUR », « SELON LE MANUEL »).

## Créer une nouvelle version d'une vidéo

Ajouter une entrée dans `videos.config.json` (même composition, autres textes ou formats). Pour `WordSequence`,
`clips` accepte des plans vidéo réels de l'atelier (`studio/public/clips/*.mp4` -> `"clips": ["clips/pneu.mp4"]`
via `staticFile`) : c'est ainsi que « The Factory » doit être finalisée avec de vraies images.

## Limites actuelles

- **Pas de son** : le sound design mécanique discret reste à ajouter avec des sons libres de droits commerciaux (ou enregistrés à l'atelier).
- Les vidéos 2 et 4 sont typographiques en attendant des plans réels (aucune image générée présentée comme l'atelier).
- Polices : Barlow Condensed et Inter (licence OFL, usage commercial autorisé). Logo : fichier officiel détouré.
