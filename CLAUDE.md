# RIDE FACTORY — instructions de travail

Garage moto indépendant au centre de Mons. Objectif : remplir l'atelier, puis le garder plein toute l'année.
Lire aussi `BUSINESS_CONTEXT.md` (outils réellement disponibles), `BACKLOG.md` et `ROADMAP.md`.
Mise à jour : 2026-12-04.

## 0. Faits de l'entreprise (source de vérité : ne rien inventer au-delà)

| Donnée | Valeur |
|---|---|
| Nom | Ride Factory. Garage moto multimarque, spécialité tout-terrain (enduro, motocross, trail, rallye raid), toutes motos acceptées |
| Exploitant | WILDERNESS SRL, BCE BE0803.247.694, siège Rue Bonneels 13, 1210 Saint-Josse-ten-Noode (repris du dossier comptable ; à confirmer si une autre société exploite le garage) |
| Adresse atelier | Petite Rue des Prés 1, 7000 Mons, Belgique. Accès E19/E42, stationnement remorque |
| Géo | 50.4602, 3.9420 (épingle Google Business Profile, confirmée par OpenStreetMap le 2026-12-16) (≈ 50.46°N 3.94°E) |
| Téléphone / WhatsApp | 0472 98 72 53 (+32 472 98 72 53) |
| E-mail | info@ride-factory.be |
| Horaires | Lundi au samedi, 9 h – 18 h. Fermé le dimanche |
| Services | Entretien (vidange, filtres, bougies, révision), réparation et diagnostic électronique, réfection moteur, préparation enduro/cross/trail/rallye raid et voyage, pneumatiques (montage, bib mousse, tubeless), remise en route, hivernage, reprise de saison, prise en charge de moto immobilisée |
| Marques | KTM, Husqvarna, GasGas, Sherco, Beta, Honda, Yamaha, Kawasaki, Suzuki et autres |
| Réseaux | Instagram @ride_factory.be, Facebook « Ride Factory » (facebook.com/1362881350245787), Google Business Profile (URL à compléter) |
| Zone | Mons + 35 km : Borinage, Centre, La Louvière, Charleroi ouest, Tournai, Nord de la France (Maubeuge, Valenciennes) |

Tout chiffre, prix, avis, partenaire ou témoignage absent d'ici ou du dépôt : placeholder **[À COMPLÉTER]** et question au gérant.
Jamais de faux avis, de fausses statistiques, de faux clients. Jamais d'image générée présentée comme une photo réelle
de l'atelier, de l'équipe ou d'une réalisation (les plans IA sont des plans d'ambiance).

## 1. Règles de travail (permanentes)

1. Ce fichier est tenu à jour à chaque décision importante (section « Décisions » en bas).
2. Branches `feat/...` ou `fix/...`, commits clairs en français, une PR par phase.
   `main` = production : Hostinger reconstruit et met en ligne chaque push sur `main`.
   Le gérant a autorisé le 2026-12-04 la fusion et la mise en ligne sans attendre son OK
   (« n'attends pas mon OK, publie et contrôle tout ») : CI verte obligatoire, contrôle en ligne après chaque mise en ligne.
3. Aucun secret dans le dépôt : `.env` (ignoré par git) + `.env.example` documenté.
4. Réseaux sociaux : rien n'est répondu ni supprimé sans validation explicite du gérant. Publication : accord permanent du
   gérant du 2026-12-15, étendu le 2026-12-16, pour 4 publications par jour (depuis le 2026-12-26 : 2 réels 3D et 2 posts photo Unsplash) produites et programmées par l'agent,
   selon `creative/social-posts/publication/PRODUCTION.md`. Tout autre contenu (publicité, réponse, sujet hors moto) reste à valider.
5. Avant chaque phase : plan court. Après : résumé de ce qui a changé + comment vérifier.
6. Langue : français de Belgique. **Site : vouvoiement partout.** Réseaux et publicités : tutoiement.
   Pas d'anglicismes dans les titres (« Built to Ride », « Work. Ride. Repeat. », « Adventure » sont proscrits).
   Pas d'emoji, pas de hashtag sur le site.
7. Accessibilité et performance : Lighthouse mobile ≥ 90 sur chaque modèle de page, `prefers-reduced-motion` respecté.
8. Aucune dépense publicitaire sans budget écrit validé. Le gérant lance lui-même les campagnes.

## 2. Charte graphique

Charte en ligne depuis le 2026-12-04 : « off-road » (reprise du site off-road.be, à la demande du gérant), structure et fonds clairs conservés.

| | Site actuel (v2, clair, « off-road ») | Ancienne cible « Atelier brut premium » (en attente) |
|---|---|---|
| Fond | gris Apple `#F5F5F7`, cartes blanches, bandes sombres en noir `#000` | noir carbone `#0B0B0C`, gris acier `#1C1D20` |
| Texte | `#1D1D1F`, secondaire `#636366` (contraste ≥ 4,5:1 sur tous les fonds clairs) | blanc cassé `#F2EFEA` |
| Accent | orange `#FF5A00` (texte orange sur fond clair : `#C2410C`) ; mots forts en dégradé chaud orange → rouge → rose (`.degrade`, `.degrade-anime`) | orange signal `#FF5A1F` |
| Titres et texte | police Apple (SF Pro sur Mac/iPhone), Inter auto-hébergée ailleurs ; titres gras serrés (`.titre-section`) | Anton ou Archivo Black |
| Détails techniques | JetBrains Mono : « N°01 », « 50.46°N 3.94°E » | idem |
| Effets | halos qui dérivent, courbes de niveau animées, mots du titre qui montent un par un, apparition au défilement, cartes qui se soulèvent (`src/components/Ambiance.tsx`, `src/index.css`) | |

Règle de performance des effets : jamais d'opacité de départ à 0 sur un texte ou une image visible au chargement
(0.01 minimum, ou transform seul), sinon le LCP est retardé ; halos en dégradé radial, pas en `filter: blur`.

Motifs cibles : pignon de transmission en trait orange, bande de crampons, éclaboussures de boue, grain photo léger,
lignes de cote. Accroches validées utilisables sur le site (vouvoiement) : « Toutes motos. ADN tout-terrain. »,
« La mécanique n'est pas une approximation. », « Moins de pannes. Plus de kilomètres. », « Chaque détail compte. »
« Tu roules. On s'occupe du reste. » est réservée aux réseaux.

## 3. Le dépôt

| Zone | Contenu |
|---|---|
| `src/`, `public/`, `index.html` | Site ride-factory.be — React 19 + Vite 8 + Tailwind 4, routeur maison |
| `src/config/site.ts` | Coordonnées, réseaux, endpoint des demandes, identifiants de mesure |
| `src/lib/routes.ts` | URL réelles, anciennes URL redirigées (`REDIRECTS`), liste des pages à pré-rendre |
| `src/lib/seo.ts` | Title, description, JSON-LD par page |
| `src/data/*.ts` | Contenus : pages services, landings, articles, FAQ, zone, glossaire, pages légales |
| `scripts/prerender.mjs` | Un HTML statique par page (contenu complet sans JavaScript), `sitemap.xml` avec lastmod réel, `404.html`, redirections 301 |
| `scripts/seo-check.mjs` | Contrôle bloquant en CI : title, description, 1 seul H1, hiérarchie des titres, canonical, hreflang, alt, liens internes, JSON-LD valide |
| `scripts/monitor.mjs` | Surveillance quotidienne du site en ligne (GitHub Actions) |
| `scripts/optimize-images.mjs` | Génère AVIF + WebP (1600 et 800 px) à partir des JPG de `src/assets/images` |
| `src/data/lastmod.json` | Empreinte et date de dernière modification du contenu de chaque page (mis à jour par le build, à committer) |
| `public/api/lead.php` | Formulaires -> e-mail à info@ride-factory.be (photos jointes) + accusé de réception au client |
| `public/.htaccess` | Réécritures, redirections 301, www -> non-www, en-têtes de sécurité, cache |
| `business/` | Stratégie, SEO, réseaux, Meta Ads, croissance, rapports |
| `docs/` | Audits datés, documentation technique (réseaux, outils) |
| `content/a-valider/` | Brouillons à valider par le gérant (posts, textes légaux, CGV) |
| `creative/` | Contenus sociaux (JSON) et studio Remotion |

## 4. Commandes

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint         # TypeScript
npm run build        # build client + SSR + pré-rendu dans dist/
npm run seo-check    # contrôle SEO de dist/
npx vite preview     # tester dist/ (les URL sans slash final ne sont résolues que par .htaccess en production)
node scripts/monitor.mjs                  # contrôle du site en ligne
node scripts/optimize-images.mjs          # régénère AVIF/WebP
```

## 5. Déploiement

Push sur `main` -> Hostinger reconstruit et met en ligne (quelques minutes). Tout passe par une branche + PR, CI verte.
Après mise en ligne : `node scripts/monitor.mjs` + `curl` des URL modifiées. Rollback : `git revert` du commit fautif sur `main`.
Articles programmés : un article daté dans le futur n'apparaît qu'à sa date ; `weekly-rebuild.yml` relance le build chaque lundi.

## 6. Décisions

- 2026-12-03 : Factory OS = Fleety (`wkil-data/fleety`), pas d'Odoo.
- 2026-12-03 : annonces de motos fictives retirées ; `/motos` devient le service de contrôle avant achat.
- 2026-12-04 : doublons fusionnés par 301 vers l'URL la plus complète :
  `/remise-en-route-moto` -> `/services/remise-en-route`, `/preparation-voyage` -> `/services/preparation-voyage-competition`,
  `/motos` -> `/controle-avant-achat-moto` (page de référence du contrôle avant achat).
- 2026-12-04 : pages légales réelles (`/mentions-legales`, `/confidentialite`, `/conditions-generales`) au lieu de fenêtres modales.
  Les CGV complètes attendent la validation du gérant (`content/a-valider/conditions-generales.md`).
- 2026-12-04 : `/tarifs` n'est créée qu'avec de vrais prix (phase 2) ; d'ici là, le lien « Services & Tarifs » devient « Services ».
- 2026-12-04 : pas de bandeau cookies tant qu'aucun outil de mesure n'est actif (aucun cookie non essentiel déposé).
- 2026-12-04 : contrôle avant achat retiré (le gérant : « ça ne sert à rien ») : `/controle-avant-achat-moto` et `/motos` -> 301 vers `/services`.
  L'article guide d'achat d'occasion reste (conseils), sans proposer le service.
- 2026-12-04 : animation d'entrée du H1 de l'accueil (CSS seul, transform/opacity, désactivée si `prefers-reduced-motion`).
- 2026-12-04 : visuels : le gérant veut des visuels d'ambiance (IA possible) **sans** mention « illustration ». Restent interdits :
  logo de marque visible, image présentée comme l'atelier, l'équipe ou une réalisation (légendes comprises). Les images IA
  actuelles du site montrent des logos (KTM, etc.) : à remplacer avant de retirer le badge « Visuel d'illustration ».
- 2026-12-04 : réseaux : série graphique « Plan technique » (pièces au trait orange, cotes, JetBrains Mono), studio Remotion
  `TechStill` / `TechReel`, lots hebdomadaires décrits dans `creative/social-posts/lots/*.json` -> `content/a-valider/<lot>/`.
- 2026-12-04 : Search Console validée (préfixe d'URL, balise `google-site-verification` dans `index.html` : ne pas la retirer), sitemap envoyé.
- 2026-12-04 : logo officiel vectorisé (`public/logo.svg` fonds sombres, `public/logo-sombre.svg` fonds clairs, favicon = les trois barres).
  Version nette sans texture pour le site ; la texture reste pour les grands formats (réseaux, impression).
- 2026-12-04 : refonte esthétique « off-road » (le gérant : « base-toi sur off-road.be […] en gardant la structure et les formes/fonds actuels ») :
  police Apple/Inter, gris neutres, dégradé chaud sur les mots forts, halos + relief animés, apparition au défilement. Plus Jakarta Sans et DM Sans retirées.
- 2026-12-14 : réseaux : série « Posts illustrés » dans la charte du site (Inter, dégradé orange, cartes, pièces au trait, aucune photo),
  composition Remotion `SitePost` (`studio/src/SitePosts.tsx`). Premier lot de 10 : `content/a-valider/2026-12-posts-illustres/`.
- 2026-12-15 : posts illustrés en version claire et épurée uniquement (le gérant : « conserver les illustrations claires […] plus épuré ») :
  fond clair uni, trait fin, pas de carte, de courbes de niveau, d'étiquette ni de fond noir.
- 2026-12-15 : réels « série piston » (10) avec voix off et bruitages, production `creative/motion-design/studio/reels.mjs`,
  textes dans `creative/social-posts/reels/serie-piston.json`. Voix : ElevenLabs (le gérant a jugé Piper et Kyutai insuffisantes),
  abonnement Starter (usage commercial), voix « Nicolas » ; clé `ELEVENLABS_API_KEY` dans `.env`, phrases en cache
  (`voix/cache-elevenlabs/`, ignoré par git) pour ne pas repayer les crédits à chaque rendu.
- 2026-12-15 : réels en 3D (le gérant : « plus réel, 3D vidéo […] plus de détails dans l'explosion ») : `studio/src/Moteur3D.tsx`
  (Three.js, moteur en écorché construit dans le code, combustion en volume), voix lue d'une seule traite par réel,
  fin « Si tu veux en savoir plus sur la mécanique, suis-nous ! » avec le logo en petit en bas au milieu.
- 2026-12-15 : comptes officiels confirmés par l'API Meta : Instagram @ride_factory.be, page Facebook id 1362881350245787
  (liens du site corrigés). Publication par l'API (`scripts/publier-meta.mjs`, jeton d'utilisateur système dans `.env`).
  Légendes de réels : courtes et accrocheuses, ton pro, tutoiement, sans emoji ni hashtag. Réel 01 publié le 2026-12-15 avec l'accord du gérant.
- 2026-12-15 : publication automatique (accord du gérant : « 3 publications par jour : 1 post, 1 réel, 1 intéraction […] post chaque
  chose à l'heure que tu souhaites le mieux ») : calendrier `creative/social-posts/publication/calendrier.json`, médias dans les
  releases GitHub `publication-AAAA-MM`, workflow `publication.yml` (toutes les 30 min, fenêtre de 3 h, sans doublon).
  Créneaux : post 12 h, réel 18 h 30, interaction 20 h 30. Production chaque samedi par une tâche planifiée sur le Mac.
- 2026-12-16 : Meta Ads lancées sur budget écrit du gérant (« 300 € par mois ») : compte publicitaire « Ride Factory »
  (Mastercard du gérant), 3 campagnes créées **en pause** par `scripts/meta-ads.mjs` d'après `business/meta-ads/campagnes.json`
  (notoriété 2 €/j, atelier 5 €/j, tout-terrain 3 €/j). Le gérant active lui-même ; rapport publicitaire chaque samedi.
- 2026-12-16 : publicités en photo (le gérant : « Les visuels des publicités sont nul ! Prends des images sur unsplash […] et ajoute-y
  des titres vendeurs : "Nouveau garage moto à Mons - spécialisé OFF ROAD" ») : composition `PubPhoto`, photos Unsplash d'ambiance
  des disciplines, sans logo de marque lisible, jamais présentées comme l'atelier. « off-road » admis dans les titres publicitaires.
- 2026-12-16 : le gérant a validé les visuels photo et l'activation des campagnes (« Concernant les campagnes, je valide, tu peux publier ») :
  3 campagnes actives à 10 €/jour (`node scripts/meta-ads.mjs activer`). Toute hausse de budget ou nouvelle campagne payante reste à
  valider par écrit ; `node scripts/meta-ads.mjs pause` arrête toute dépense. Les 6 visuels ont aussi été publiés en posts
  (1 le 16 à 19 h 55, 5 programmés dans les 24 h, à la demande du gérant : « publier 1 maintenant et le reste en 24h »).
- 2026-12-16 : 4e publication quotidienne, un post photo à 15 h 30 (le gérant : « ajouter un post en plus par jour qui serait une belle
  photo comme ça avec du texte identique ») : photo Unsplash d'ambiance sans logo lisible + titre vendeur (`PubPhoto`), procédure dans
  `PRODUCTION.md`. Premier lot du 18 au 24 décembre.
- 2026-12-16 : mesure du site (le gérant : « Installe les 3 ») : (1) Umami, mesure d'audience sans cookie chargée pour tous
  (`SITE.analytics.umamiId`, compte à créer par le gérant), clics « Appel » et « WhatsApp » et demandes envoyées ;
  (2) champ facultatif « Comment nous avez-vous connus ? » sur les 3 formulaires + provenance de la visite (utm de la pub ou site
  référent) dans l'e-mail de demande ; (3) pixel Meta « Ride Factory site » (1114718744867928), chargé **seulement après accord**
  dans le bandeau : la décision « pas de bandeau cookies » du 2026-12-04 est levée. Pixel relié aux publicités
  (`node scripts/meta-ads.mjs pixel`), rapport avec arrivées sur le site, appels/WhatsApp et demandes. Politique de confidentialité à jour.
- 2026-12-16 : messagerie (le gérant : « Oui niveau 1 et prépare niveau 2 ») : niveau 1 = réponses automatiques fixes validées
  (`business/social-media/messagerie/reponses-automatiques.md`) sur Messenger, Instagram et WhatsApp Business ; niveau 2 = assistant
  qui répond sur mesure (`assistant.md`), en préparation, rien en service sans accord écrit. Ancien numéro 0470 55 66 96 « pas le bon » :
  nouveau numéro attendu, à remplacer partout (site, publications, Facebook, Instagram).
- 2026-12-16 : rapport quotidien par e-mail au gérant (« un mail […] tous les jours avec les stat de visite du site, stat des pubs ») :
  `scripts/rapport-quotidien.mjs` (pixel Meta + publicités hier / 7 jours / mois), envoi par `public/api/rapport.php` (clé : secret
  `RAPPORT_TOKEN`, empreinte seule dans le dépôt), destinataire dans le secret `RAPPORT_DESTINATAIRE`, workflow `rapport-quotidien.yml` dès 7 h.
- 2026-12-21 : nouveau numéro de Ride Factory (le gérant : « ajuster partout le numéro de Ride Factory : +32 472 98 72 53 ») :
  0472 98 72 53, appel et WhatsApp, remplacé sur le site, dans les données structurées, les e-mails, les modèles et les documents.
  L'ancien 0470 55 66 96 ne doit plus apparaître nulle part.
- 2026-12-25 : promotions (le gérant : « Tu peux lancer les 5 visuels en posts dès demain. Les prix ce sera vu en interne. Tu peux aussi
  changer les publicités par celle-la ? Cible les enduro/trails/rallye/aventure moto Homme entre 30 à 55 ans Région Wallonie (Mons) à 30km ») :
  5 visuels `content/a-valider/2026-12-promotions/` (bilan reprise offert, révision d'hiver, forfaits enduro et trail, parrainage) publiés
  à 15 h 30 du 26 au 30 décembre à la place des posts photo ; publicités regroupées sur « RF Tout-terrain » (10 €/jour, total inchangé),
  hommes 30–55 ans, 30 km autour de l'atelier, intérêts enduro, motocross, rallye, voyage moto, Advantage+ audience coupée ;
  « RF Notoriété Mons » et « RF Atelier Mons » en pause (`enPause` dans `campagnes.json`). Aucun prix affiché tant que le gérant ne les a pas fixés.
- 2026-12-25 : nouveau programme de publication dès le 2026-12-26 (le gérant : « arrêter les posts visuels sans image […] 2x/jour un post
  avec les images que tu fais via unsplash + 2x/réel que tu génères en 3D design motion […] amortisseur, freins, embrayage, pneus » ;
  « augmenter le texte avec les posts ? Pour créer plus d'intéractions ») : réel 3D 12 h, post photo 15 h 30, réel 3D 18 h 30, post photo
  20 h 30 ; plus de post illustré ni de visuel interaction ; légendes de 4 à 8 lignes avec une question qui invite à commenter ;
  une série 3D par pièce (`PRODUCTION.md`). Du 26 au 31 décembre : posts illustrés et interactions retirés, posts photo à 20 h 30, pas de
  réel à 12 h (les nouvelles pièces 3D arrivent avec la production du 26 pour la semaine du 1er janvier).
- 2026-12-29 : référencement (le gérant : « Oui vas y ») : page `/offres` (les 5 offres des visuels promotionnels, aucun prix ni condition
  inventés) devenue la page d'arrivée des publicités ; carte avis Google avec code QR et message après intervention
  (`content/a-valider/avis-google/`, jamais de contrepartie à un avis) ; IndexNow après chaque mise en ligne (`scripts/indexnow.mjs`).
- 2026-12-30 : réservation en ligne Fleety (le gérant : « Vas-y go ») : page `/rendez-vous` qui affiche dans le site la page de
  réservation Fleety (`SITE.reservationUrl`) ; tous les boutons de rendez-vous y mènent, le formulaire de `/contact` reste pour les
  pannes, devis et photos. Tant que `reservationUrl` est vide, la page n'existe pas et les boutons ouvrent le formulaire comme avant.
  Confidentialité : Fleety mentionné comme sous-traitant dès que le lien est renseigné.
- 2026-12-30 : page de vente `/bilan-offert` (le gérant : « faire une page de vente pour parler du bilan offert avec le planning de prise de
  rendez-vous, on réalisera des publicités qui renverra les gens directement dessus, ajoute un tracker […] statistiques de conversion ») :
  landing avec réservation Fleety intégrée (`reservation: true` dans `LANDING_PAGES`), boutons qui descendent au calendrier.
  Mesure : Fleety envoie `postMessage({ type: 'fleety:reservation', offre })` à la page parente (aucune donnée personnelle) ;
  le site, origine vérifiée, envoie « Schedule » au pixel Meta (après accord) et « Réservation » à Umami ; colonne
  « Rendez-vous réservés » dans le rapport quotidien. Liens des publicités : `https://ride-factory.be/bilan-offert?utm_source=meta&utm_campaign=…`.
