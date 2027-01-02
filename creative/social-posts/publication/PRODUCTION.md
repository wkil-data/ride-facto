# Production hebdomadaire des publications

Accord permanent du gérant pour 4 publications par jour sur Instagram @ride_factory.be et la page Facebook Ride Factory, sans
validation préalable publication par publication (2026-12-15, étendu le 2026-12-16).
Programme en vigueur depuis le 2026-12-26 (le gérant, 2026-12-25 : « J'aimerai arrêter les posts visuels sans image, j'aimerai
2x/jour un post avec les images que tu fais via unsplash + 2x/réel que tu génères en 3D design motion, par contre tu peux prendre
pleins de sujet différents, amortisseur, freins, embrayage, pneus, ... » ; « Peut-être augmenter le texte avec les posts ? Pour créer
plus d'intéractions ? »). Plus de post illustré (SitePost) ni de visuel « interaction » (SiteQuestion).

## Créneaux (heure de Bruxelles)
| Type | Heure | Contenu |
|---|---|---|
| réel | 12:00 | Réel 3D vertical 1080 × 1920, voix « Nicolas » (ElevenLabs), bruitages, voir « Réels 3D » |
| post photo | 15:30 | Photo d'ambiance Unsplash + titre vendeur sur un service de l'atelier (composition `PubPhoto`), voir « Posts photo » |
| réel | 18:30 | Réel 3D, autre épisode ou autre série que celui de 12:00 |
| post photo | 20:30 | Post photo, autre service que celui de 15:30 |

28 publications par semaine : 14 réels et 14 posts photo.

## Règles de contenu (non négociables)
- Français de Belgique, tutoiement, ton pro, concret, jamais de remplissage. Ni emoji ni hashtag. Pas d'anglicisme dans les titres.
- Que du vrai : aucun chiffre, prix, avis, client ou promesse inventés (voir CLAUDE.md, section 0). Conseils techniques prudents,
  « la référence reste le constructeur » quand une valeur dépend de la moto. Aucun prix tant que le gérant ne les a pas fixés.
- Images : photos d'ambiance Unsplash et réels 3D construits dans le code. Aucune image présentée comme l'atelier, l'équipe ou une
  réalisation ; aucun logo ni nom de marque lisible.
- Coordonnées autorisées : 0472 98 72 53 (appel ou WhatsApp), ride-factory.be, Petite Rue des Prés 1 à Mons.
- Varier les sujets ; ne pas répéter un sujet de post photo publié dans les 4 dernières semaines (voir le calendrier).

## Légendes (pour créer des interactions)
Chaque légende, réel comme post photo, suit cette structure (4 à 8 lignes, jamais un pavé) :
1. Une accroche d'une ligne qui arrête le pouce (souvent le titre du visuel).
2. Deux ou trois phrases utiles et concrètes : un conseil, un symptôme à reconnaître, ce que fait l'atelier.
3. Une question ouverte qui invite à commenter, liée au sujet (« Tu vidanges ton 4 temps tous les combien ? Dis-le en commentaire. »,
   « 2 temps ou 4 temps ? », « Identifie le pote qui… »). Jamais de concours, jamais de contrepartie.
4. Le contact (numéro ou site), sur les posts photo ; sur les réels, seulement un jour sur deux.
Débats uniquement sur des sujets moto (technique, entretien, pratique) : jamais de politique, de religion ou de sujet blessant.

## Posts photo (15:30 et 20:30)
- Un service de l'atelier par post (entretien, diagnostic, remise en route, réfection moteur, transmission, pneus et bib mousse,
  suspensions, freins, préparation trail ou rallye, hivernage, multimarque, offres en cours de `content/a-valider/2026-12-promotions/`…),
  formulé comme une accroche vendeuse : titre court en 2 lignes (2e ligne en `*dégradé*`), badge de 1 à 3 mots, sous-titre concret
  d'une phrase.
- Photos : navigateur intégré sur `unsplash.com/fr/s/photos/<recherche>?license=free&orientation=portrait` (licence libre uniquement,
  jamais Unsplash+), relever les identifiants `photo-…`, télécharger `https://images.unsplash.com/photo-<id>?w=2400&fm=jpg&q=90`
  dans le dossier temporaire, faire une planche et regarder chaque moto **à la taille du visuel** : refuser toute photo où un logo,
  un nom de marque, une plaque d'immatriculation ou un écusson est lisible (moto, casque, tenue, pneu, banderole) et tout ce qui
  n'est pas moto tout-terrain, trail ou aventure. Les silhouettes, contre-jours et motos vues de loin passent le plus souvent.
- Rendre le visuel puis le regarder en entier : le titre ne doit pas cacher le sujet de la photo (ajuster `cadrage`, ex. `50% 100%`).
  Le titre occupe le bas du visuel : préférer les photos où la moto est dans la moitié haute. Si elle est trop basse,
  recadrer en 4:5 et prolonger le bas par un reflet flouté et assombri (noté dans `SOURCES.md`).
- Photo retenue : `creative/motion-design/studio/public/photos/unsplash-<id>.jpg` (1600 px de large) + une ligne dans `SOURCES.md`.
  Une photo déjà publiée ou utilisée en publicité ne revient pas avant 8 semaines, et alors avec un autre cadrage et un autre titre.
- Lot `creative/social-posts/lots/<AAAA-MM-JJ>-posts-photo.json` (composition `PubPhoto`, sortie `content/publication/posts-photo`),
  puis copie en `content/publication/medias/<date>-photo.jpg` (15:30) et `<date>-photo-soir.jpg` (20:30).

## Réels 3D (12:00 et 18:30)
- Studio Remotion `creative/motion-design/studio`, composition `ReelPiston` (`src/SeriePiston.tsx`), rendu `"rendu": "3d"`,
  rendu par `node reels.mjs --serie=<serie>` (série `creative/social-posts/reels/serie-<serie>.json`, champ `etiquette` affiché en
  haut du réel). Voix « Nicolas » lue d'une seule traite (`"prise": "continue"`), fin « Si tu veux en savoir plus sur la mécanique,
  suis-nous ! » avec le logo en petit en bas au milieu (voir `serie-4temps.json` comme modèle).
- Une série = une pièce, 5 à 7 épisodes : comment ça marche, usure, symptômes, entretien, réglage, erreurs à éviter.
  Ordre des pièces : amortisseurs (fourche et monoamortisseur), freins, embrayage, pneus, chaîne et transmission, refroidissement,
  injection et carburation, batterie et circuit de charge. Deux séries peuvent alterner dans la semaine (une à 12:00, une à 18:30).
- Nouvelle pièce : la construire en 3D dans le code, sur le modèle de `src/Moteur3D.tsx` (Three.js, pièce en écorché, aucun modèle
  téléchargé, aucune marque), dans `src/<Piece>3D.tsx`, avec ses propres états animés (ex. compression et détente pour
  l'amortisseur, serrage des plaquettes pour les freins) ; la série choisit sa scène par un champ `"scene"` à ajouter la première fois
  (`reels.mjs` le passe dans la timeline, `SeriePiston.tsx` affiche la scène et les repères correspondants ; le moteur reste la scène
  par défaut, les séries existantes ne doivent pas changer). Construire et vérifier la pièce sur 2 ou 3 images fixes avant de rendre la série.
  Mécanique exacte et prudente : la pièce doit ressembler à la vraie, sans détail inventé.
  Scènes existantes : `amortisseur` (`src/Amortisseur3D.tsx`, monoamortisseur à réservoir en écorché), `frein`
  (`src/Frein3D.tsx`, disque et étrier flottant coupé), `embrayage` (`src/Embrayage3D.tsx`, multidisque à bain d'huile en
  écorché : cloche, disques garnis et lisses, noix, plateau, ressorts, tige de débrayage) et `pneu` (`src/Pneu3D.tsx`, roue
  coupée dans son axe : crampons, carcasse, talons, jante, chambre ou bib mousse). Prochaines pièces : chaîne et transmission,
  refroidissement, injection et carburation, batterie et circuit de charge.
  Images fixes de contrôle : un `remotion still` isolé sort sans éclairage d'environnement (métal noir) ; contrôler plutôt sur un
  court `remotion render` (`--frames=`) d'une timeline d'essai.
- Voix courte : 30 secondes au plus, environ 400 caractères par réel. Crédits ElevenLabs : 40 000 caractères par mois (renouvellement
  le 15), vérifier le solde avant de générer ; s'il ne suffit pas, réduire les textes ou s'arrêter et le signaler au gérant (une offre
  supérieure est une dépense à faire valider).
- Copier chaque MP4 en `content/publication/medias/<date>-reel-midi.mp4` (12:00) et `<date>-reel.mp4` (18:30).

## Étapes
1. Lire `calendrier.json` : la semaine à produire commence le lendemain de la dernière date présente.
2. Posts photo : chercher, contrôler et enregistrer 14 photos, écrire le lot, rendre, regarder chaque visuel.
3. Réels : construire la pièce 3D si la série est nouvelle, écrire les textes, rendre avec `node reels.mjs --serie=<serie>`.
4. Contrôler chaque visuel (lecture de l'image) et chaque réel (planche d'images + durée + volume ≈ −14 LUFS).
5. Ajouter les 28 entrées au calendrier (`date`, `heure`, `type` : `post` ou `reel`, `medias`, `source`, `legende`, `couverture` pour
   les réels), légendes selon « Légendes ».
6. Envoyer les médias dans la release du mois (`publication-AAAA-MM`) : `gh release upload` ou `gh release create`.
7. Branche `feat/publication-<date>`, PR, CI verte, fusion. Le workflow `publication.yml` publie ensuite tout seul.
8. Vérifier les publications de la semaine écoulée (`/{ig}/media?fields=caption,like_count,comments_count`) et noter dans
   `business/rapports/publication-<date>.md` ce qui a le mieux marché, pour orienter la semaine suivante.
   Y ajouter le tableau de `node scripts/meta-ads.mjs rapport` (publicités : dépense, personnes, clics, coût par clic).
   Ne jamais créer de campagne payante ni augmenter un budget : le proposer au gérant. Mettre en pause une publicité sans résultat est permis.
