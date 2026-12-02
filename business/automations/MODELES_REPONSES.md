# Modèles de réponse aux prospects — RIDE FACTORY

Version : 2026-12-03 — Statut : **BROUILLON, À VALIDER par le gérant**
Sources : `BUSINESS_CONTEXT.md` (ton, coordonnées), `AUTOMATIONS.md` (A1, demande du site), `business/strategy/FACTORY_OS.md`, `business/growth/offres/PACKS.md`.

Ces modèles sont envoyés **à la main** (ou préremplis plus tard dans Fleety). Ils répondent à une demande entrante : ce ne sont pas des messages de prospection.

---

## 1. Règles générales

### 1.1 Ton
- WhatsApp et Messenger : **tutoiement**, phrases courtes, pas d'emoji.
- Email : **vouvoiement** par défaut. Si le client tutoie dans sa demande, on peut tutoyer.
- Jamais de prix ferme sans avoir vu ou identifié la moto ; jamais de délai garanti ; jamais de diagnostic à distance présenté comme certain.
- Signature : prénom de la personne qui répond + « RIDE FACTORY ».

### 1.2 Informations à obtenir (check-list)
| Info | Pourquoi |
|---|---|
| Marque, modèle, cylindrée | Pièces, temps, compétence |
| Année | Pièces disponibles, carnet constructeur |
| Kilométrage **ou** heures moteur | Échéance d'entretien |
| Problème / demande, symptômes, depuis quand | Orientation, préparation |
| Photos (moto, pièce, compteur, fuite) | Pré-diagnostic, devis indicatif |
| Moto roulante ou non | Transport |
| Disponibilités | Planning |
| Nom et numéro de téléphone (si absent) | Fiche Fleety, rappel |

Ne demander que ce qui manque. Au-delà de 4 informations manquantes, privilégier un appel.

### 1.3 Délais cibles (À VALIDER)
- Accusé de réception : `[DÉLAI CIBLE, ex. dans les heures ouvrables]`.
- Réponse complète : `[DÉLAI CIBLE]`.
- Messenger : une Page Facebook ne peut répondre librement que dans les **24 heures** suivant le dernier message de la personne (règles Meta, à vérifier dans la documentation actuelle). Au-delà, proposer de passer par WhatsApp ou téléphone dans la première réponse.

### 1.4 Données personnelles
- Les informations reçues servent à traiter la demande (base : mesures précontractuelles à la demande de la personne).
- **Ne pas ajouter la personne à une liste d'envoi** sans consentement explicite (voir `SCENARIOS_RELANCE.md`).
- Ne jamais demander de documents d'identité ni de données bancaires par message.

### 1.5 Règles d'escalade vers le mécanicien
Transférer la demande au mécanicien (ou au gérant) **avant de répondre sur le fond** si :
1. **Sécurité** : freins, direction, fuite d'essence, roue ou cadre endommagé, moto accidentée → réponse immédiate « ne roulez pas avec la moto » + escalade.
2. Diagnostic de panne au-delà d'une cause évidente.
3. Demande de réfection moteur, d'estimation de coût moteur, de préparation compétition.
4. Moto ancienne, rare, ou de marque / technologie que l'atelier n'a pas encore traitée.
5. Prix demandé hors des forfaits validés, ou geste commercial.
6. Réclamation, client mécontent, question de garantie ou de litige.
7. Demande hors compétence possible (voir modèle 8) : le mécanicien décide.
8. Demande d'un partenaire, organisateur, presse : gérant.

Format de transfert interne (WhatsApp interne ou note Fleety) :
> [Escalade] Client : [nom, téléphone] — Moto : [marque modèle année, km/h] — Demande : [résumé] — Photos : [oui/non] — Urgence sécurité : [oui/non] — Ce qui a déjà été répondu : [...]

---

## 2. Accusé de réception universel

**Email**
> Objet : Votre demande RIDE FACTORY [référence RF-AAMMJJ-XXXXX]
>
> Bonjour [Prénom],
>
> Merci pour votre message. Nous l'avons bien reçu et nous revenons vers vous rapidement avec une réponse complète.
> Si votre moto présente un problème de freinage, de direction ou une fuite d'essence, ne roulez pas avec en attendant.
>
> Bien à vous,
> [Prénom] — RIDE FACTORY
> Petite Rue des Prés 1, 7000 Mons — +32 470 55 66 96 — ride-factory.be

**WhatsApp / Messenger**
> Salut [Prénom], bien reçu, merci. On revient vers toi rapidement avec une réponse complète. [Prénom], Ride Factory

---

## 3. Modèles par cas

### Cas 1 — Entretien / révision

**Email**
> Objet : Entretien de votre [marque modèle]
>
> Bonjour [Prénom],
>
> Merci pour votre demande d'entretien. Pour vous proposer le bon forfait et préparer les pièces, pourriez-vous nous indiquer :
> - la marque, le modèle et l'année de la moto ;
> - le kilométrage ou les heures moteur ;
> - la date ou le kilométrage du dernier entretien, si vous les connaissez ;
> - ce que vous avez éventuellement remarqué (bruit, fuite, usure) ;
> - vos disponibilités pour déposer la moto.
>
> Nos entretiens fonctionnent avec une main-d'œuvre forfaitaire et des pièces facturées au réel. Vous recevez un devis avant tout travail supplémentaire.
>
> Bien à vous,
> [Prénom] — RIDE FACTORY

**WhatsApp**
> Salut [Prénom], merci pour ta demande. Pour préparer l'entretien, tu peux m'envoyer : marque, modèle, année, km ou heures moteur, date du dernier entretien si tu l'as, et tes dispos pour déposer la moto ? Une photo du compteur aide aussi. Main-d'œuvre forfaitaire, pièces au réel, devis avant tout extra. [Prénom], Ride Factory

**Messenger**
> Salut [Prénom], merci. Envoie-moi marque, modèle, année, km ou heures, et tes dispos : je te propose un créneau. Si c'est plus simple, on continue sur WhatsApp au 0470/55.66.96.

### Cas 2 — Panne

**Email**
> Objet : Panne de votre [marque modèle]
>
> Bonjour [Prénom],
>
> Merci pour votre message. Pour orienter le diagnostic, pourriez-vous nous préciser :
> - marque, modèle, année, kilométrage ou heures moteur ;
> - ce qui se passe exactement (ne démarre pas, cale, bruit, voyant, perte de puissance), depuis quand et dans quelles conditions ;
> - si la moto roule encore ou doit être transportée ;
> - une ou deux photos ou une courte vidéo avec le son si c'est un bruit ;
> - vos disponibilités.
>
> Par sécurité, si le problème concerne les freins, la direction ou une fuite d'essence, n'utilisez pas la moto.
> Nous ne pouvons pas établir de diagnostic certain à distance : nous vous proposerons un créneau de diagnostic à l'atelier, puis un devis avant réparation.
>
> Bien à vous,
> [Prénom] — RIDE FACTORY

**WhatsApp**
> Salut [Prénom], désolé pour la panne. Pour y voir clair : marque, modèle, année, km ou heures ? Qu'est-ce qui se passe exactement et depuis quand ? La moto roule encore ou il faut la transporter ? Si c'est un bruit, une courte vidéo avec le son aide beaucoup. Si ça touche aux freins, à la direction ou s'il y a une fuite d'essence, ne roule pas avec. [Prénom], Ride Factory

**Messenger**
> Salut [Prénom], pour t'aider : marque, modèle, année, et ce qui se passe exactement ? Une photo ou une vidéo avec le son aide. Le plus simple pour la suite : WhatsApp au 0470/55.66.96.

Escalade : toujours vers le mécanicien avant de proposer une cause ou un montant.

### Cas 3 — Pneus (dont bib mousse)

**Email**
> Objet : Pneus pour votre [marque modèle]
>
> Bonjour [Prénom],
>
> Merci pour votre demande. Pour vous proposer les bons pneus, pourriez-vous nous indiquer :
> - marque, modèle, année de la moto ;
> - les dimensions actuelles (inscrites sur le flanc du pneu) ou une photo du flanc ;
> - l'usage : route, chemin, enduro, cross, voyage, et la proportion de chaque ;
> - avant, arrière ou les deux, et si vous souhaitez une mousse (bib mousse) ;
> - si vous apportez les roues démontées ou la moto complète ;
> - vos disponibilités.
>
> Le devis comprend les pneus (au prix du jour), le montage et l'équilibrage si nécessaire.
>
> Bien à vous,
> [Prénom] — RIDE FACTORY

**WhatsApp**
> Salut [Prénom], pour les pneus envoie-moi : moto (marque, modèle, année), une photo du flanc avec les dimensions, ton usage (route, chemin, enduro, voyage), avant/arrière/les deux, mousse ou chambre, et si tu viens avec les roues ou la moto. Je te fais un devis. [Prénom], Ride Factory

**Messenger**
> Salut [Prénom], envoie-moi la moto, une photo des dimensions sur le flanc et ton usage, je te fais un devis. On peut continuer sur WhatsApp : 0470/55.66.96.

### Cas 4 — Réfection moteur (2T / 4T)

**Email**
> Objet : Réfection moteur de votre [marque modèle]
>
> Bonjour [Prénom],
>
> Merci pour votre demande. Une réfection moteur se chiffre après un démontage et des mesures : nous ne pouvons pas vous donner de montant fiable sans voir le moteur. Pour préparer l'échange, pourriez-vous nous indiquer :
> - marque, modèle, année, heures moteur ou kilométrage ;
> - l'historique connu (dernier piston, dernière réfection, factures) ;
> - les symptômes (perte de compression, bruit, fumée, casse) ;
> - si le moteur tourne encore ;
> - des photos si le moteur est déjà ouvert ;
> - vos disponibilités et votre délai souhaité (saison, épreuve).
>
> Le mécanicien vous recontactera pour expliquer la démarche : diagnostic, démontage, mesures, puis devis détaillé avant toute commande de pièces.
>
> Bien à vous,
> [Prénom] — RIDE FACTORY

**WhatsApp**
> Salut [Prénom], pour une réfection moteur on ne peut chiffrer qu'après démontage et mesures. Pour préparer : marque, modèle, année, heures, dernier piston ou dernière réfection, symptômes, et le moteur tourne-t-il encore ? Le mécano te rappelle pour t'expliquer la démarche. [Prénom], Ride Factory

**Messenger**
> Salut [Prénom], une réfection se chiffre après démontage. Envoie-moi moto, année, heures et symptômes, le mécano te rappelle. Ton numéro ?

Escalade : systématique vers le mécanicien.

### Cas 5 — Préparation voyage

**Email**
> Objet : Préparation de votre [marque modèle] pour votre voyage
>
> Bonjour [Prénom],
>
> Merci pour votre message. Pour préparer la moto au mieux, pourriez-vous nous indiquer :
> - marque, modèle, année, kilométrage, date du dernier entretien ;
> - la date de départ, la destination, la durée et le kilométrage prévu ;
> - le type de terrain (route, pistes, sable, montagne) ;
> - solo ou duo, bagagerie et accessoires déjà montés ou à monter ;
> - vos disponibilités pour déposer la moto.
>
> Nous recommandons de prendre rendez-vous plusieurs semaines avant le départ, pour pouvoir commander pneus et pièces. Le devis détaille la main-d'œuvre forfaitaire et les pièces au réel.
>
> Bien à vous,
> [Prénom] — RIDE FACTORY

**WhatsApp**
> Salut [Prénom], beau projet. Pour préparer la moto : marque, modèle, année, km, dernier entretien ? Date de départ, destination, durée, type de terrain ? Solo ou duo, bagagerie ? Plus tu nous préviens tôt, plus on a le temps de commander pneus et pièces. [Prénom], Ride Factory

**Messenger**
> Salut [Prénom], envoie-moi la moto, la date de départ et la destination, je te propose une préparation. Pour la suite, WhatsApp : 0470/55.66.96.

### Cas 6 — Demande de prix sans informations (« c'est combien un entretien ? »)

**Email**
> Objet : Votre demande de prix
>
> Bonjour [Prénom],
>
> Merci pour votre message. Le prix dépend beaucoup de la moto et de son échéance d'entretien : un entretien d'enduro 2T et la grande révision d'un trail bicylindre n'ont pas grand-chose en commun.
> Pour vous donner un prix précis, il nous faut simplement :
> - la marque, le modèle et l'année ;
> - le kilométrage ou les heures moteur ;
> - ce que vous souhaitez faire (entretien, pneus, réparation).
>
> Nous fonctionnons avec une main-d'œuvre forfaitaire et des pièces au réel, avec un devis avant intervention.
>
> Bien à vous,
> [Prénom] — RIDE FACTORY

**WhatsApp**
> Salut [Prénom], ça dépend vraiment de la moto. Dis-moi marque, modèle, année, km ou heures et ce que tu veux faire, et je te donne un prix précis. Main-d'œuvre forfaitaire, pièces au réel. [Prénom], Ride Factory

**Messenger**
> Salut [Prénom], ça dépend de la moto : marque, modèle, année, km ou heures, et ce que tu veux faire ? Je te réponds avec un prix précis.

Règle : tant que les forfaits ne sont pas validés (`PACKS.md`), ne donner aucun montant, même « environ ». Une fois validés, donner le forfait main-d'œuvre et préciser « pièces au réel ».

### Cas 7 — Moto ancienne

**Email**
> Objet : Votre [marque modèle année]
>
> Bonjour [Prénom],
>
> Merci pour votre message, c'est toujours un plaisir de voir une ancienne reprendre la route. Pour savoir comment nous pouvons vous aider, pourriez-vous nous envoyer :
> - marque, modèle, année, cylindrée ;
> - depuis combien de temps la moto est immobilisée et dans quelles conditions ;
> - ce que vous souhaitez : remise en route, entretien, réparation précise ;
> - quelques photos (vue d'ensemble, moteur, réservoir ouvert si possible, compteur) ;
> - si la moto roule ou doit être transportée.
>
> Pour les motos immobilisées, nous commençons par un diagnostic sans forcer le moteur, puis un devis. La disponibilité des pièces peut allonger les délais : nous vous le dirons dès le diagnostic.
>
> Bien à vous,
> [Prénom] — RIDE FACTORY

**WhatsApp**
> Salut [Prénom], belle machine. Envoie-moi marque, modèle, année, depuis combien de temps elle dort, ce que tu veux faire et quelques photos (moteur, réservoir ouvert si possible). On commence par un diagnostic sans forcer le moteur, puis devis. [Prénom], Ride Factory

**Messenger**
> Salut [Prénom], envoie-moi marque, modèle, année et quelques photos, je regarde avec le mécano. Pour la suite : WhatsApp 0470/55.66.96.

Escalade : vers le mécanicien pour confirmer que l'atelier prend ce modèle.

### Cas 8 — Hors compétence

Périmètre hors compétence : **`[À DÉFINIR PAR LE GÉRANT]`** (exemples possibles à trancher : voitures, scooters électriques, motos électriques, quads / SSV, carrosserie-peinture, travaux sous garantie constructeur, mises à jour logicielles réservées au réseau).

**Email**
> Objet : Votre demande
>
> Bonjour [Prénom],
>
> Merci d'avoir pensé à nous. Malheureusement, [type de travail / de véhicule] ne fait pas partie de ce que nous réalisons à l'atelier, et nous préférons vous le dire plutôt que de mal faire.
> [Si un professionnel est recommandé et a donné son accord : Vous pouvez vous adresser à [nom], [coordonnées publiques].] [Sinon : un spécialiste de [domaine] sera mieux placé pour vous aider.]
> Pour tout ce qui concerne l'entretien et la réparation de votre moto, nous restons à votre disposition.
>
> Bien à vous,
> [Prénom] — RIDE FACTORY

**WhatsApp / Messenger**
> Salut [Prénom], merci d'avoir pensé à nous. [Ce travail] ne fait pas partie de ce qu'on fait à l'atelier, on préfère te le dire franchement. [Recommandation éventuelle.] Pour tout le reste sur ta moto, on est là. [Prénom], Ride Factory

---

## 4. Après réception des informations
1. Créer (ou retrouver) la fiche client et moto dans Fleety ; noter la source (site, WhatsApp, Messenger, téléphone, partenaire).
2. Proposer un créneau ou un devis.
3. Si le client ne répond plus : voir `SCENARIOS_RELANCE.md` (une seule relance pour une demande sans devis, puis on arrête).
4. Demander, **séparément et sans case pré-cochée**, si le client souhaite recevoir les rappels d'entretien et les offres (voir `SCENARIOS_RELANCE.md`, section 1).
