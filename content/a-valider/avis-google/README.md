# Avis Google — carte comptoir et message après intervention

Version : 2026-12-29. Objectif : plus d'avis Google, premier facteur d'écart avec les garages mieux classés (plan SEO, action 2).

Lien direct vers le formulaire d'avis de la fiche Ride Factory (vérifié le 2026-12-29 : l'identifiant ouvre bien la fiche) :
https://search.google.com/local/writereview?placeid=ChIJiQ26CrJRwkcRcdDY3L-8kpU

## Fichiers
| Fichier | Usage |
|---|---|
| `carte-avis.pdf` | Carte A6 (105 × 148 mm) à imprimer : comptoir, chevalet, ou glissée avec la facture |
| `carte-avis.png` | Même carte en image (story Instagram, écran, envoi par message) |
| `qr-avis.svg` | Code QR seul, vectoriel (autocollant, impression grand format) |
| `carte-avis.html` | Source : modifier ici, puis refaire le rendu (commande ci-dessous) |

Code QR contrôlé après rendu : il renvoie bien au lien ci-dessus.

## Message après intervention (WhatsApp ou SMS, le jour où la moto est récupérée)
> Salut {prénom}, merci d'être passé chez Ride Factory ! Si tu es satisfait du travail, ton avis sur Google nous aide beaucoup à nous faire connaître : https://search.google.com/local/writereview?placeid=ChIJiQ26CrJRwkcRcdDY3L-8kpU
> Et si quelque chose ne va pas, dis-le-nous directement, on s'en occupe.

## Règles (Google et droit de la consommation)
- Demander un avis à **chaque** client, pas seulement à ceux qu'on pense contents.
- **Jamais de contrepartie** : pas de réduction, de cadeau ni de parrainage en échange d'un avis.
- Jamais d'avis écrit par l'équipe, la famille ou à partir d'un autre compte.
- Répondre à chaque avis, positif ou négatif, en restant factuel (réponses proposées par l'agent, envoyées après validation).

## Refaire le rendu
Depuis ce dossier :
```bash
qrencode -t SVG --svg-path -l M -m 0 -o qr-avis.svg "https://search.google.com/local/writereview?placeid=ChIJiQ26CrJRwkcRcdDY3L-8kpU"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --allow-file-access-from-files --no-pdf-header-footer --print-to-pdf="$PWD/carte-avis.pdf" "file://$PWD/carte-avis.html"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --allow-file-access-from-files --hide-scrollbars --force-device-scale-factor=3 --window-size=397,559 --screenshot="$PWD/carte-avis.png" "file://$PWD/carte-avis.html"
```
