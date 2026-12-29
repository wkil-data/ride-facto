# Plan SEO — décembre 2026

Demande du gérant (2026-12-16) : « Peux-tu améliorer le SEO et référencement/positionnement du site web ? Actuellement les
statistiques dans Google Search Controle sont pas folle ». Complète `GOOGLE_BUSINESS_PROFILE.md` (comment remplir la fiche).

## État mesuré le 2026-12-16
| Point | Constat |
|---|---|
| « garage moto mons » (Google, Belgique) | Fiche Google : **2e** des résultats avec carte (5,0/5, 14 avis), derrière Hobby Moto (480 avis). Site : ~8e des résultats classiques, page 1 |
| Fiche Google Business Profile | Existe (catégorie « Atelier de réparation pour motos », site renseigné, mise à jour il y a 9 semaines). **Aucun numéro de téléphone.** Lien : https://maps.google.com/?cid=10777884390480990321 |
| Technique du site | Bonne : 1 HTML pré-rendu par page, canonical, sitemap, robots, données structurées `MotorcycleRepair`, FAQ, fil d'Ariane, 0 erreur au contrôle SEO |
| Coordonnées | Le site plaçait l'atelier au centre de Mons (1 km d'écart avec l'épingle Google) : corrigé (50.4602, 3.9420, confirmé par OpenStreetMap) |
| Search Console | Pas d'accès pour l'agent (compte Google du gérant) : requêtes, impressions et pages indexées à relever |

Le site est récent : Google met plusieurs semaines à plusieurs mois à faire confiance à un nouveau domaine. Les chiffres
Search Console d'un garage local restent modestes en volume ; ce qui compte, ce sont les recherches locales à forte intention
(« garage moto Mons », « entretien KTM Hainaut »…) et la fiche Google, qui capte l'essentiel des clics locaux.

## Fait le 2026-12-16 (site)
- 6 pages par marque : `/garage-ktm`, `/garage-husqvarna`, `/garage-gasgas`, `/garage-beta`, `/garage-sherco`,
  `/garage-moto-japonaise` (recherches « marque + Mons »), reliées depuis la section marques de l'accueil.
- Coordonnées corrigées partout (site, données structurées, visuels, publicités pour les prochaines créations).
- Fiche Google reliée au site (`sameAs`, `hasMap`) et lien « Avis Google » sous l'adresse.

## Fait le 2026-12-29
- Page `/offres` (bilan reprise offert, révision d'hiver, forfaits enduro et trail, parrainage), sans prix tant qu'ils ne sont pas fixés ;
  page d'arrivée des 5 publicités « RF Tout-terrain ».
- Carte avis Google avec code QR (A6) et message après intervention : `content/a-valider/avis-google/`.
- IndexNow (Bing, Yandex…) : clé `public/3c6415b1f2657699235778479f80297f.txt`, envoi des pages modifiées après chaque mise en ligne
  (`scripts/indexnow.mjs`, workflow `indexnow.yml`). Reste au gérant : importer le site de Search Console dans Bing Webmaster Tools.

## À faire, par ordre d'impact
| # | Action | Qui |
|---|---|---|
| 1 | Fiche Google : ajouter le numéro **0472 98 72 53**, la description, tous les services, les marques, les horaires, 10 à 20 vraies photos de l'atelier et des motos, l'attribut « stationnement » | Gérant (ou agent, connecté dans le navigateur intégré) |
| 2 | **Avis Google** : demander un avis à chaque client (pas seulement aux satisfaits : Google l'interdit), répondre à chaque avis. Carte QR et message prêts dans `content/a-valider/avis-google/`. C'est le premier facteur d'écart avec Hobby Moto | Gérant |
| 3 | Une **publication Google** (actualité de la fiche) par semaine : reprise des posts photo du jour | Agent, avec accès à la fiche |
| 4 | **Annuaires** avec nom, adresse et numéro identiques au site : Pages d'Or, Infobel, Cylex, Hotfrog, annuaires motos belges | Agent prépare les textes, gérant valide la création des comptes |
| 5 | **Search Console** : relever les requêtes et pages, demander l'indexation des 6 pages par marque | Gérant connecté dans le navigateur intégré, agent fait le relevé |
| 6 | **Liens entrants** : clubs d'enduro et de motocross du Hainaut, organisateurs de randonnées, circuits (partenariats réels uniquement) | Gérant + agent |
| 7 | Remplacer l'ancien numéro partout (site, données structurées, annuaires) dès réception du nouveau | Agent |

Mots-clés suivis et relevé mensuel : `MOTS_CLES.md`.

Règles : aucun faux avis, aucun avis acheté ou échangé, aucune page de ville vide ou dupliquée (Google les pénalise).
