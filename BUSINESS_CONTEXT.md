# Ride Factory — Contexte business

Source de vérité pour toute personne (ou agent) qui travaille sur Ride Factory.
Dernière mise à jour : 2026-12-03.

## Identité

- **Nom** : RIDE FACTORY
- **Site** : https://ride-factory.be (hébergé chez Hostinger, CDN hcdn)
- **Adresse** : Petite Rue des Prés 1, 7000 Mons, Belgique
- **Téléphone / WhatsApp** : 0472/98.72.53 (+32 472 98 72 53)
- **Email** : info@ride-factory.be (boîte Hostinger, MX actifs)
- **Horaires affichés sur le site** : lundi–samedi 09h00–18h00 — **À VALIDER**
- **Logo officiel** : `public/assets/aistudio/logo_ride_6b371de4.png` (blanc texturé + 3 barres obliques orange sur noir). Vectorisé le 2026-12-04 : `public/logo.svg` (fonds sombres), `public/logo-sombre.svg` (fonds clairs), `public/favicon.svg` ; utilisé par `src/components/Logo.tsx`. À remplacer par le fichier vectoriel d'origine du graphiste s'il existe.

## Positionnement

Garage moto multimarque à Mons, ADN tout-terrain : enduro, motocross, trail, adventure, rallye, motos anciennes, motos de route.
Proche de l'écosystème **OFF ROAD** (balades, stages techniques, aventures moto — repos `wkil-data/Off-Road`, `off-road-media`).

Services : entretien, réparation, diagnostic, réfection moteur 2T/4T, pneus (dont bib mousse), transmission, freinage,
préparation (voyage, compétition), remise en route de motos anciennes, vente de pièces et consommables.

Accroches validées : « Tu roules. On s'occupe du reste. » · « Toutes motos. ADN tout-terrain. » · « Built to ride. » ·
« Ready for the next adventure. » · « La mécanique n'est pas une approximation. » · « Moins de pannes. Plus de kilomètres. » ·
« Prête pour l'inconnu. » · « Chaque détail compte. »

## Charte

- Minimaliste, premium, industriel, technique, sportif, authentique.
- Couleurs : noir `#0B0B0B`, blanc cassé `#F4F2EE`, anthracite `#2A2A2A`, orange accent `#FF5A00`.
- Interdits : surcharge, flammes/éclairs, promos agressives, textes longs, emojis, hashtags inutiles,
  images IA présentées comme réelles, promesses non vérifiées.
- Tutoiement en communication directe, vouvoiement pour une communauté large.

## Outils réellement disponibles (constat du 2026-12-03)

| Outil | État |
|---|---|
| GitHub `wkil-data/ride-facto` | Accès complet (code du site) |
| Hébergement Hostinger | Pas d'accès panel. **Confirmé le 2026-12-03 : chaque push sur `main` est reconstruit et mis en ligne automatiquement.** PHP actif (`/api/lead.php`) |
| Fleety (`wkil-data/fleety`) | Logiciel de gestion garage moto développé en interne (Next.js + Supabase). **C'est la base naturelle de « Factory OS »** — ne pas dupliquer |
| Odoo | Aucune instance identifiée. Le site contenait seulement un aperçu de payload « Odoo » fictif |
| Google Search Console | Propriété https://ride-factory.be validée par le gérant le 2026-12-04 (balise HTML dans `index.html`), sitemap envoyé. Accès : compte Google du gérant |
| Google Analytics / Business Profile | Aucun accès, aucun tag GA présent sur le site. Mesure d'audience : Umami sans cookie (identifiant à fournir par le gérant) |
| Meta Business Suite / Ads Manager / Pixel | Accès API de publication depuis le 2026-12-15 (utilisateur système `publication-auto`, jeton dans `.env`, `scripts/publier-meta.mjs`). Pixel « Ride Factory site » 1114718744867928 installé le 2026-12-16 (après consentement), relié aux publicités |
| Comptes Instagram / Facebook | Confirmés le 2026-12-15 par l'API Meta : Instagram @ride_factory.be, page Facebook « Ride Factory » (id 1362881350245787) |
| Avis Google | Aucune donnée accessible |

## Données à ne jamais inventer

Chiffre d'affaires, nombre de clients, avis, notes, années d'expérience, certifications, stock de motos,
tarifs, partenariats. Tant qu'une donnée n'est pas confirmée par l'atelier, elle est marquée **À VALIDER**.
