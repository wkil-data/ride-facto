# Production hebdomadaire des publications

Accord permanent du gérant (2026-12-15) : 3 publications par jour sur Instagram @ride_factory.be et la page Facebook
Ride Factory, sans validation préalable publication par publication :
« 3 publications par jour : 1 post, 1 réel, 1 intéraction […] A partir de demain, post chaque chose à l'heure que tu souhaites le mieux ».

## Créneaux (heure de Bruxelles)
| Type | Heure | Contenu |
|---|---|---|
| post / carrousel | 12:00 | Conseil utile et précis (SitePost), ou carrousel de 4 à 8 visuels (SitePost, numéro « 1/5 »…) au moins 2 fois par semaine |
| réel | 18:30 | Réel vertical 1080 × 1920 avec voix « Nicolas » (ElevenLabs) et bruitages, studio Remotion (`studio/reels.mjs`, `Moteur3D.tsx` pour le moteur) |
| interaction | 20:30 | Question ou débat moto (SiteQuestion : 2 réponses de préférence), légende qui invite à commenter |

## Règles de contenu (non négociables)
- Français de Belgique, tutoiement, ton pro, court et accrocheur : 1re ligne qui arrête le pouce, 1 à 3 phrases, pas de remplissage.
- Ni emoji ni hashtag. Pas d'anglicisme dans les titres.
- Que du vrai : aucun chiffre, prix, avis, client ou promesse inventés (voir CLAUDE.md, section 0). Conseils techniques prudents,
  « la référence reste le constructeur » quand une valeur dépend de la moto.
- Images : uniquement les illustrations du studio (charte claire, pièces au trait, dégradé orange). Aucune photo ou image générée
  présentée comme l'atelier, l'équipe ou une réalisation ; aucun logo de marque.
- Débats : uniquement des sujets moto (technique, entretien, pratique). Jamais de politique, religion ou sujet blessant.
- Coordonnées autorisées : 0470 55 66 96 (appel ou WhatsApp), ride-factory.be, Petite Rue des Prés 1 à Mons.
- Varier les sujets (entretien, pneus, freins, transmission, moteur, suspension, préparation, saison, sécurité, achat d'occasion…),
  ne pas répéter un sujet publié dans les 4 dernières semaines (voir le calendrier).

## Étapes
1. Lire `calendrier.json` : la semaine à produire commence le lendemain de la dernière date présente.
2. Écrire les visuels dans `creative/social-posts/lots/<AAAA-MM-JJ>-semaine.json` (sortie `content/publication/medias`,
   fichiers `<date>-post.jpg`, `<date>-post-<n>.jpg`, `<date>-interaction.jpg`), rendre avec
   `cd creative/motion-design/studio && node render.mjs lot <lot>`.
3. Réels : ajouter les textes dans `creative/social-posts/reels/<serie>.json` et rendre avec `node reels.mjs` ;
   copier chaque MP4 en `content/publication/medias/<date>-reel.mp4`. Crédits ElevenLabs : ~40 000 par mois, vérifier le solde.
4. Contrôler chaque visuel (lecture de l'image) et chaque réel (planche d'images + durée + volume ≈ −14 LUFS).
5. Ajouter les 21 entrées au calendrier (`date`, `heure`, `type`, `medias`, `legende`, `couverture` pour les réels).
6. Envoyer les médias dans la release du mois (`publication-AAAA-MM`) : `gh release upload` ou `gh release create`.
7. Branche `feat/publication-<date>`, PR, CI verte, fusion. Le workflow `publication.yml` publie ensuite tout seul.
8. Vérifier les publications de la semaine écoulée (`/{ig}/media?fields=caption,like_count,comments_count`) et noter dans
   `business/rapports/publication-<date>.md` ce qui a le mieux marché, pour orienter la semaine suivante.
   Y ajouter le tableau de `node scripts/meta-ads.mjs rapport` (publicités : dépense, personnes, clics, coût par clic).
   Ne jamais activer une campagne ni augmenter un budget : le signaler au gérant.
