# Visuels publicitaires et promotions — À VALIDER

Version : 2026-12-25. Composition `PubPhoto` (1080 × 1350, 4:5), photos d'ambiance Unsplash (licence libre, sources dans
`creative/motion-design/studio/public/photos/SOURCES.md`), vérifiées sans logo de marque lisible ni plaque lisible.
Photos d'ambiance, jamais présentées comme l'atelier, l'équipe ou une réalisation.

Rien n'est publié ni mis en publicité avant validation du gérant : les offres elles-mêmes (contenu, durée, prix) restent à décider
(voir `business/growth/offres/PACKS.md` et `PARRAINAGE.md`).

| Fichier | Offre | Photo | À décider avant diffusion |
|---|---|---|---|
| `01-bilan-reprise-offert.jpg` | Bilan reprise de saison offert | `unsplash-1605917851297.jpg` | Points contrôlés, durée, date de fin, places par semaine |
| `02-revision-hiver.jpg` | Révision d'hiver | `unsplash-1570976796738.jpg` | Contenu et prix de main-d'œuvre par type de moto, période |
| `03-forfait-enduro.jpg` | Forfait entretien enduro | `unsplash-1605917526367.jpg` | Prix du forfait (2T / 4T) |
| `04-forfait-trail.jpg` | Forfait entretien trail | `unsplash-1601022568352.jpg` | Prix du forfait (mono / bicylindre) |
| `05-parrainage.jpg` | Parrainage | `unsplash-1582093237087.jpg` | Prestation offerte, conditions |

## Textes

1. Badge « Offre reprise de saison » — « Bilan reprise *offert.* » — « Ta moto contrôlée avant la saison, sans engagement. Sur rendez-vous à Mons. »
2. Badge « Offre d'hiver » — « Révision d'hiver. *Prête au printemps.* » — « Profite de l'hiver pour l'entretien complet. Devis avant toute intervention. »
3. Badge « Forfait enduro » — « Entretien enduro *au forfait.* » — « Vidange, filtre à air, transmission, serrages. Main-d'œuvre forfaitaire, pièces au réel. »
4. Badge « Forfait trail » — « Entretien trail *au forfait.* » — « Révision complète avant tes sorties et tes voyages. Main-d'œuvre forfaitaire, pièces au réel. » (cadrage `50% 100%`)
5. Badge « Parrainage » — « Ramène un pote. *Vous y gagnez.* » — « Une prestation offerte pour toi et pour lui, à sa première visite. »

Rendu : depuis `creative/motion-design/studio`,
`npx remotion still src/index.ts PubPhoto <sortie.jpg> --props='{"photo":"photos/…","badge":"…","titre":"…|*…*","sousTitre":"…"}' --jpeg-quality=92`.
