# Publications : bilan et semaine du 25 au 31 décembre 2026

Production du samedi 19 décembre 2026 (tâche planifiée).

## 1. Bilan des publications (Instagram, du 15 au 18 décembre)

Chiffres relevés le 19 décembre au matin par l'API Meta (portée = comptes touchés).

| Type | Publications | Portée | J'aime | Commentaires |
|---|---|---|---|---|
| Réels série piston | 4 | 120 à 398 (moyenne ≈ 217) | 2 à 9 | 0 |
| Post photo « Nouveau garage moto à Mons » (16/12) | 1 | 256 | 9 | 0 |
| Autres posts photo (services) | 6 | 15 à 48 | 1 à 5 | 0 |
| Posts conseil illustrés | 3 | 14 à 31 | 0 à 3 | 0 |
| Interactions (débats) | 4 | 11 à 38 | 0 à 5 | 0 |

Compte Instagram : 40 abonnés, 21 publications. Page Facebook : 34 abonnés.

Ce qu'on en retient :
- **Les réels font l'essentiel de la portée** : à eux seuls, plus que tous les visuels fixes réunis. On garde un réel par jour et on lance une nouvelle série (moteur 4 temps) après la fin de la série piston.
- Le post « Nouveau garage moto à Mons » est le seul visuel fixe qui sort du lot (256 comptes) : il a aussi servi de publicité.
- **Aucun commentaire en 4 jours**, débats compris. Avec 40 abonnés, c'est attendu. Les questions de la semaine sont plus simples, avec deux réponses en un mot (assis ou debout, kick ou démarreur).
- Les posts de 12:00 et 15:30 touchent environ 15 à 50 comptes. On continue jusqu'à ce que l'audience grandisse, en préférant les carrousels (2 cette semaine) qu'on peut enregistrer.

## 2. Publicités (7 derniers jours)

| Campagne | État | Dépense 7 j | Personnes | Fréquence | Clics lien | Coût par clic | Arrivées sur le site | Appels / WhatsApp | Demandes |
|---|---|---|---|---|---|---|---|---|---|
| RF Tout-terrain | ACTIVE | 7,61 € | 5389 | 1,41 | 109 | 0,07 € | 77 | 0 | 0 |
| RF Atelier Mons | ACTIVE | 13,39 € | 6880 | 1,57 | 453 | 0,03 € | 331 | 0 | 0 |
| RF Notoriété Mons | ACTIVE | 4,93 € | 4974 | 1,18 | 7 | 0,70 € | 2 | 0 | 0 |

Dépense totale du compte depuis l'ouverture : 24,09 €.

- « Atelier Mons » apporte beaucoup de visites à très bas coût (331 arrivées sur le site), mais **aucun appel, message ni demande** n'a été mesuré.
  Cause probable : le numéro affiché (0470 55 66 96) n'est pas le bon, et le nouveau numéro n'est pas encore en place. Tant qu'il ne l'est pas, les clics « Appel » et « WhatsApp » ne peuvent pas aboutir.
- « Notoriété Mons » fait ce qu'on lui demande (toucher du monde) : peu de clics, c'est normal pour cet objectif.
- Rien n'a été modifié : aucune campagne créée, aucun budget changé, aucune mise en pause.

**À décider par le gérant** :
1. Remplacer le numéro partout dès qu'il est disponible (site, Facebook, Instagram, réponses automatiques), avant toute autre décision sur les publicités.
2. Ensuite, si les demandes ne suivent toujours pas, envisager de passer une partie du budget de « Notoriété » vers « Atelier Mons ». À valider par écrit, budget total inchangé.

## 3. Programmé pour la semaine du 25 au 31 décembre (28 publications)

| Date | 12:00 post ou carrousel | 15:30 post photo | 18:30 réel (série 4 temps) | 20:30 interaction |
|---|---|---|---|---|
| 25/12 | Témoin d'usure des plaquettes | Freins | 1/7 Les 4 temps du moteur | Pièce ou équipement sous le sapin ? |
| 26/12 | Carrousel : après une sortie dans la boue (5 gestes) | Moto immobilisée | 2/7 Les soupapes | Laver tout de suite ou le lendemain ? |
| 27/12 | Le test des roulements de roue | Préparation enduro | 3/7 Le jeu aux soupapes | Seul ou en groupe ? |
| 28/12 | La garde d'embrayage | Pneus | 4/7 Le refroidissement | Assis ou debout en enduro ? |
| 29/12 | Carrousel : tout-terrain d'occasion (6 points) | Préparation voyage | 5/7 L'huile d'un quatre-temps | Carnet ou appli pour l'entretien ? |
| 30/12 | Point dur dans la direction | Réfection moteur | 6/7 Moteur froid | Kick ou démarreur ? |
| 31/12 | Le test des rayons | Reprise de saison 2027 | 7/7 Le filtre à air | Objectif moto pour 2027 ? |

- Sujets nouveaux par rapport aux 4 dernières semaines. Aucun numéro de téléphone dans les légendes : il n'est pas le bon.
- Les 7 photos Unsplash sont nouvelles (licence libre, voir `creative/motion-design/studio/public/photos/SOURCES.md`). Chacune a été contrôlée au format du visuel : aucun logo ni nom de marque lisible. Dix photos ont été écartées parce qu'on y lisait une marque.
- Réels : voix « Nicolas » (ElevenLabs), moteur 3D, de 25 à 33 secondes, volume entre −14,4 et −14,7 LUFS. Chaque réel a été contrôlé sur une planche d'images.
  Un défaut a été corrigé avant la programmation : le réel 3/7 montrait une combustion sur la phrase « on le contrôle moteur froid ».
- Crédits ElevenLabs : environ 5 000 caractères utilisés sur 40 000 avant cette production. La série a coûté environ 3 200 caractères, et le compteur repart à zéro le 15 janvier.
- Médias envoyés dans la release `publication-2026-12`. Le workflow `publication.yml` les publiera aux heures prévues.

## 4. Changements techniques

- `creative/motion-design/studio/reels.mjs` : nouvelle option `--serie=<nom>` pour produire une autre série que « piston ». Le haut du réel affiche maintenant le nom et la longueur de la série (« 4 temps 03/7 ») au lieu de « Piston 03/10 ».
- Nouvelle série `creative/social-posts/reels/serie-4temps.json`. Les vidéos sont dans `content/a-valider/reels-motion-design/serie-4temps/`.
