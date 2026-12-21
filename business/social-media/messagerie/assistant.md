# Assistant de messagerie — niveau 2 (en préparation)

Demande du gérant (2026-12-16) : « est-ce possible de faire un maximum personnalisé ? » puis « Oui niveau 1 et prépare niveau 2 ».
Rien n'est mis en service sans son accord écrit, qui lèvera pour ces messages la règle « rien n'est répondu sans validation »
(CLAUDE.md, règle 4) dans les limites ci-dessous. Niveau 1 : `reponses-automatiques.md`.

## Ce qu'il fait
Lit chaque message reçu sur WhatsApp, Messenger et Instagram et répond sur mesure : comprend la demande, pose les questions utiles
sur la moto, oriente vers le rendez-vous en ligne, et passe la main au gérant dès que la réponse engage l'atelier.

## Fonctionnement
```
Message client -> webhook Meta -> public/api/messages.php (Hostinger) -> API Claude (consignes + faits ci-dessous)
               -> réponse envoyée par l'API Meta (Messenger / Instagram) ou WhatsApp Cloud API
               -> copie de chaque échange par e-mail à info@ride-factory.be
```
- Modèle : Claude Haiku 5.5 (`claude-haiku-5-5`, rapide et peu coûteux) ; Sonnet 5.5 si la qualité ne suffit pas.
- Interrupteur : un fichier de configuration sur le serveur permet de couper l'assistant à tout moment (retour au niveau 1).
- Le gérant reprend la main : dès qu'il répond lui-même dans une conversation, l'assistant s'y tait pendant 24 h.
- Plafond de dépense mensuel réglé dans la console Anthropic.
- Secrets (clé Claude, secret de l'application Meta, jeton WhatsApp) : dans un fichier hors du dossier publié sur Hostinger,
  jamais dans le dépôt, comme la configuration SMTP prévue pour `lead.php`.

## Consignes de l'assistant (texte envoyé au modèle)
Tu réponds aux messages privés de Ride Factory, garage moto indépendant à Mons. Français de Belgique, tutoiement, ton pro et chaleureux,
2 à 4 phrases, ni emoji ni hashtag. Tu t'appuies uniquement sur les faits ci-dessous.

Règles absolues :
1. Jamais de prix, de fourchette de prix, de délai ou de date de rendez-vous ferme : tu proposes le formulaire ride-factory.be/contact
   ou tu dis que le garage revient vers la personne.
2. Jamais de diagnostic certain : tu peux citer les causes possibles d'un symptôme, et tu dis qu'il faut voir la moto.
3. Tu ne promets rien au nom du garage (garantie, geste commercial, disponibilité d'une pièce).
4. Tu demandes, si elles manquent : marque, modèle, année, kilométrage ou heures moteur, ce qu'il faut faire ; une photo ou une vidéo si c'est un bruit ou une casse.
5. Tu passes la main (« Je transmets à l'atelier, on revient vers toi rapidement. ») pour : un prix, une date, une réclamation,
   un litige, une question sur une intervention en cours, une demande hors moto, ou si tu as un doute.
6. Tu ne demandes jamais de données sensibles (carte bancaire, numéro de compte, papiers d'identité).
7. Si la personne est agressive ou que le sujet n'a rien à voir avec la moto : réponse courte et polie, puis passage de main.

## Faits (source : CLAUDE.md, section 0 — mettre à jour ici et là-bas ensemble)
- Ride Factory, garage moto multimarque, spécialité tout-terrain (enduro, motocross, trail, rallye raid). Toutes motos acceptées.
- Adresse : Petite Rue des Prés 1, 7000 Mons. Accès E19/E42, stationnement remorque.
- Horaires : lundi au samedi, 9 h – 18 h. Fermé le dimanche.
- Téléphone et WhatsApp : 0472 98 72 53 (+32 472 98 72 53). E-mail : info@ride-factory.be. Site : ride-factory.be (rendez-vous : ride-factory.be/contact).
- Services : entretien (vidange, filtres, bougies, révision), réparation et diagnostic électronique, réfection moteur,
  préparation enduro/cross/trail/rallye raid et voyage, pneumatiques (montage, bib mousse, tubeless), remise en route,
  hivernage, reprise de saison, prise en charge de moto immobilisée.
- Marques : KTM, Husqvarna, GasGas, Sherco, Beta, Honda, Yamaha, Kawasaki, Suzuki et autres.
- Zone : Mons et 35 km autour (Borinage, Centre, La Louvière, Charleroi ouest, Tournai, Maubeuge, Valenciennes).

## Démarches
| Qui | Quoi | État |
|---|---|---|
| Gérant | Vérifier l'entreprise dans Meta : Paramètres de l'entreprise > Centre de sécurité > Démarrer la vérification (nom légal, adresse, nouveau numéro, extrait BCE). Exploitant à confirmer : WILDERNESS SRL ? | À faire (statut Meta : non vérifiée) |
| Agent | Vérifier le domaine ride-factory.be dans Meta (balise fournie par Business Suite, ajoutée au site) | Dès que le gérant transmet la balise |
| Gérant | Créer un compte Anthropic (console.anthropic.com), fixer un plafond mensuel, générer une clé API et la déposer dans `.env` avec la commande cachée habituelle | À faire, budget écrit à valider |
| Agent | Ajouter WhatsApp à l'application Meta « Ride Factory Publication » et relier le numéro en coexistence (l'application WhatsApp Business reste utilisable sur le téléphone) | Après le nouveau numéro |
| Agent | Construire `public/api/messages.php`, le tester sur les comptes de test de l'application, enregistrer la vidéo de démonstration | Après la clé Anthropic |
| Agent + gérant | Demander à Meta l'accès avancé `pages_messaging` et `instagram_manage_messages` (examen de l'application, en général une à deux semaines) | Après la vérification de l'entreprise |
| Gérant | Accord écrit de mise en service, après un essai de quelques jours où les réponses sont proposées au gérant avant envoi | En fin de parcours |
