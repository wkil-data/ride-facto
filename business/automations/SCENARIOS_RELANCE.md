# Scénarios de relance et d'avis — RIDE FACTORY

Version : 2026-12-03 — Statut : **BROUILLON, À VALIDER (gérant ; points juridiques par un conseil)**
Sources : `AUTOMATIONS.md` (A5, A6, A7), `business/strategy/FACTORY_OS.md`, Fleety (`/Users/kilianwalschot/fleety` : migrations `quotes`, `appointments`, `work_orders`, `service_reminders` ; décisions D-045, D-052).

---

## 1. Cadre légal et consentement (à faire confirmer par un conseil juridique)

Les bases légales ci-dessous sont des **propositions de travail**, pas un avis juridique. Fleety lui-même note que la qualification des rappels d'entretien reste un point ouvert (D-045).

| Type de message | Base légale proposée (RGPD art. 6) | Consentement préalable ? | Droit d'opposition |
|---|---|---|---|
| Suivi d'une demande ou d'un devis demandé par le client | Mesures précontractuelles prises à la demande de la personne (6.1.b) | Non | Oui, on arrête dès que la personne le demande |
| Informations sur une intervention en cours (moto prête, accord nécessaire) | Exécution du contrat (6.1.b) | Non | — (message nécessaire au service) |
| Rappel de rendez-vous | Exécution du contrat (6.1.b) | Non | Oui |
| Rappel d'entretien périodique | **Point ouvert** : service lié à la prestation (intérêt légitime) ou prospection ? | **Recommandé : oui** (case à cocher dédiée) tant que le point n'est pas tranché | Oui, dans chaque message |
| Offres, packs, nouveautés, ancien client sans échéance | Prospection directe. Par email / SMS / WhatsApp : en Belgique, **consentement préalable** en principe (Code de droit économique, livre XII, et arrêté royal du 4 avril 2003), avec une exception possible pour les **clients existants**, pour des produits ou services analogues, si la possibilité de s'opposer a été offerte à la collecte et dans chaque message (**à confirmer**) | Oui, ou exception client existant **validée par le conseil** | Oui, dans chaque message, gratuitement |
| Demande d'avis Google | Intérêt légitime (message unique lié au service rendu) — **à confirmer** | Non requis selon cette lecture ; une seule demande, sans relance | Oui |

### 1.1 Recueil du consentement (à mettre en place)
- Au comptoir, sur le formulaire du site et à la création de la fiche Fleety : deux cases **distinctes, non pré-cochées** :
  - « Je souhaite recevoir les rappels d'entretien de ma moto (email / WhatsApp / SMS). »
  - « Je souhaite recevoir les offres et nouveautés de Ride Factory. »
- Conserver la **preuve** : date, canal, texte de la case, personne qui l'a saisi.
- Chaque message non transactionnel se termine par une **phrase d'opposition** :
  - Email : « Vous ne souhaitez plus recevoir ces messages ? Répondez STOP ou écrivez à info@ride-factory.be. »
  - WhatsApp / SMS : « Réponds STOP si tu ne veux plus recevoir ces rappels. »
- Une opposition est enregistrée **immédiatement** et bloque tous les scénarios marketing pour ce client.

### 1.2 Règles générales
- Maximum `[NOMBRE À DÉFINIR, ex. 1]` message non transactionnel par client et par mois, tous scénarios confondus.
- Aucun envoi le dimanche ni en dehors de `[PLAGE HORAIRE À DÉFINIR, ex. 9 h – 19 h]`.
- Une réponse du client arrête le scénario en cours : un humain reprend la main.
- Canal : celui que le client a utilisé ou préféré. WhatsApp uniquement si le client a écrit lui-même sur WhatsApp ou a donné son accord pour ce canal.

---

## 2. Scénarios

### S1 — Devis sans réponse, J+3
| | |
|---|---|
| Déclencheur | Devis au statut « émis » (`quotes.status = 'issued'`), sans décision, émis il y a 3 jours ouvrables |
| Délai | J+3 après émission |
| Canal | Celui par lequel le devis a été envoyé (email Fleety ou WhatsApp) |
| Condition d'arrêt | Devis accepté, refusé ou remplacé ; réponse du client ; opposition ; devis expiré |
| Base légale | Mesures précontractuelles (demande du client) |

Email :
> Objet : Votre devis [numéro] — [marque modèle]
>
> Bonjour [Prénom],
>
> Je reviens vers vous au sujet du devis [numéro] envoyé le [date] pour votre [marque modèle]. Avez-vous des questions sur les travaux proposés ? Je peux vous détailler chaque ligne par téléphone si c'est plus simple.
> Le devis est valable jusqu'au [date de validité]. Vous pouvez l'accepter directement depuis le lien reçu.
>
> Bien à vous,
> [Prénom] — RIDE FACTORY — +32 470 55 66 96

WhatsApp :
> Salut [Prénom], tu as pu regarder le devis pour ta [modèle] ? Si une ligne n'est pas claire, je t'explique volontiers. Il est valable jusqu'au [date]. [Prénom], Ride Factory

### S2 — Devis sans réponse, J+10 (dernière relance)
| | |
|---|---|
| Déclencheur | Devis toujours « émis » 10 jours après émission, S1 envoyée |
| Délai | J+10 |
| Canal | Identique à S1 |
| Condition d'arrêt | Identique à S1. **Après S2 : plus aucune relance sur ce devis.** |
| Base légale | Mesures précontractuelles |

Email :
> Objet : Votre devis [numéro]
>
> Bonjour [Prénom],
>
> Un dernier message au sujet de votre devis [numéro]. Si votre projet a changé ou si vous souhaitez une autre solution (travaux prioritaires uniquement, par exemple), dites-le-moi simplement. Sans nouvelles de votre part, nous considérerons le devis comme clôturé à sa date de validité.
>
> Bien à vous,
> [Prénom] — RIDE FACTORY

WhatsApp :
> Salut [Prénom], dernier petit message pour le devis de ta [modèle]. Si tu veux qu'on ne fasse que le plus urgent, c'est possible, dis-moi. Sinon pas de souci, je le clôture. [Prénom], Ride Factory

### S3 — Devis refusé
| | |
|---|---|
| Déclencheur | Devis passé au statut « refusé » |
| Délai | Immédiat ou J+1 |
| Canal | Celui du devis |
| Condition d'arrêt | Message unique. Aucun suivi commercial sauf si le client répond |
| Base légale | Mesures précontractuelles / intérêt légitime (message unique) |

> Bonjour [Prénom], nous avons bien noté votre décision pour le devis [numéro]. Merci de nous avoir consultés. Si vous le souhaitez, vous pouvez nous dire en un mot ce qui n'allait pas (prix, délai, travaux) : cela nous aide à nous améliorer. Aucune obligation de répondre. [Si la moto est à l'atelier : votre moto est disponible au retrait aux heures d'ouverture.] RIDE FACTORY

Note : si la moto présente un défaut de sécurité constaté, le mentionner par écrit dans ce message (« nous vous déconseillons de rouler tant que [point] n'est pas réglé »), validé par le mécanicien.

### S4 — Rendez-vous non confirmé
| | |
|---|---|
| Déclencheur | Rendez-vous au statut « planifié » (`appointments.status = 'planned'`) sans confirmation du client, à J-2 |
| Délai | J-2 : demande de confirmation ; J-1 matin : rappel si toujours sans réponse ; appel téléphonique si toujours rien |
| Canal | WhatsApp ou SMS (préférence client), sinon email |
| Condition d'arrêt | Confirmation, annulation, déplacement du rendez-vous, opposition |
| Base légale | Exécution du contrat / mesures précontractuelles |

> Salut [Prénom], petit rappel : rendez-vous chez Ride Factory le [jour date] à [heure] pour ta [modèle] ([motif]). Tu peux me confirmer d'un mot ? Si tu as un empêchement, dis-le-moi et on trouve un autre créneau. Petite Rue des Prés 1, Mons.

Règle : en cas d'absence, statut « non présenté » (`no_show`) dans Fleety ; pas de pénalité sans conditions générales validées.

### S5 — Client silencieux (intervention en cours)
| | |
|---|---|
| Déclencheur | (a) OR « en attente d'accord » (`awaiting_approval`) depuis 2 jours ouvrables sans réponse ; ou (b) OR « prêt à retirer » (`ready_for_pickup`) depuis 3 jours ouvrables |
| Délai | (a) J+2 puis appel à J+4 ; (b) J+3 puis J+7, puis appel |
| Canal | WhatsApp ou SMS, puis téléphone |
| Condition d'arrêt | Réponse, accord ou refus, retrait de la moto |
| Base légale | Exécution du contrat |

(a) Accord en attente :
> Salut [Prénom], on a besoin de ton accord pour continuer sur ta [modèle] : [résumé des travaux complémentaires, montant du devis]. Sans réponse, on la laisse en l'état et on ne fait rien de plus. Tu me dis ? [Prénom], Ride Factory

(b) Moto prête :
> Salut [Prénom], ta [modèle] est prête depuis le [date]. Tu peux passer la récupérer aux heures d'ouverture (`[HORAIRES À VALIDER]`). Dis-moi quand tu passes. [Prénom], Ride Factory

Note : d'éventuels frais de gardiennage ne s'appliquent que s'ils figurent dans des conditions générales acceptées (**À VALIDER**). Ne jamais les mentionner sinon.

### S6 — Ancien client (12 mois sans visite)
| | |
|---|---|
| Déclencheur | Dernière facture du client datant de 12 mois, aucun rendez-vous ni OR ouvert, aucune échéance d'entretien enregistrée (sinon S7) |
| Délai | 12 mois après la dernière intervention, une seule fois |
| Canal | Email (ou WhatsApp si consentement pour ce canal) |
| Condition d'arrêt | Message unique ; opposition ; client anonymisé |
| Base légale | **Prospection** : uniquement si consentement « offres » **ou** exception client existant validée par le conseil. Sinon : **ne pas envoyer** |

> Objet : Votre [marque modèle], un an après
>
> Bonjour [Prénom],
>
> Il y a un an, nous avons travaillé sur votre [marque modèle] ([intervention]). Si elle a roulé depuis, un contrôle peut être utile avant la prochaine saison : [pack pertinent, ex. Pack Entretien Trail].
> Pour prendre rendez-vous : +32 470 55 66 96 ou en répondant à ce message.
>
> Bien à vous,
> RIDE FACTORY
>
> Vous ne souhaitez plus recevoir ces messages ? Répondez STOP ou écrivez à info@ride-factory.be.

### S7 — Entretien périodique
| | |
|---|---|
| Déclencheur | Moto listée par `service_due` dans Fleety : échéance à 30 jours, ou à 500 km, ou à 5 heures moteur (D-045), client non encore prévenu |
| Délai | Dès l'entrée dans la liste ; une relance éventuelle à `[DÉLAI À DÉFINIR, ex. +14 jours]`, puis arrêt |
| Canal | Préférence du client (WhatsApp, SMS, email) |
| Condition d'arrêt | Rendez-vous pris, OR ouvert, « Client prévenu » coché, opposition, nouvelle échéance enregistrée |
| Base légale | **Point ouvert** (D-045). En attendant : consentement « rappels d'entretien » requis |

> Salut [Prénom], d'après nos notes, ta [modèle] arrive à son entretien ([libellé : ex. révision 20 000 km / 30 h moteur]). Si tu veux, je te propose un créneau : dis-moi tes dispos. [Prénom], Ride Factory. Réponds STOP si tu ne veux plus de rappels.

### S8 — Demande d'avis Google après intervention
| | |
|---|---|
| Déclencheur | OR passé à « livré » (`delivered`) avec facture émise |
| Délai | J+2 après la livraison (le client a roulé) — `[À VALIDER]` |
| Canal | Celui de la facture (email ou WhatsApp) |
| Condition d'arrêt | **Une seule demande par client** sur une période de `[DURÉE À DÉFINIR, ex. 12 mois]` ; jamais de relance ; opposition ; réclamation en cours (dans ce cas, traiter la réclamation, sans lien avec un avis) |
| Base légale | Intérêt légitime (à confirmer) |

Règles Google (à respecter strictement) :
- **Envoyer la même demande à tous les clients**, satisfaits ou non. Pas de question préalable du type « êtes-vous satisfait ? » qui orienterait seulement les satisfaits vers Google (filtrage interdit).
- **Aucune contrepartie** : ni remise, ni cadeau, ni participation à un tirage, ni avantage de parrainage.
- Ne pas demander d'avis 5 étoiles ni suggérer un contenu.
- Ne pas faire rédiger d'avis par le personnel, la famille ou des tiers ; pas d'avis depuis l'atelier sur un appareil de l'atelier.

Message :
> Bonjour [Prénom], merci d'avoir confié votre [modèle] à Ride Factory. Si vous avez un instant, votre avis sur Google aide d'autres motards à nous trouver : [lien de la fiche Google]. Merci d'avance, RIDE FACTORY

WhatsApp :
> Salut [Prénom], merci pour ta confiance. Si tu as deux minutes, ton avis sur Google nous aide beaucoup : [lien]. Bonne route. [Prénom], Ride Factory

### S9 — Réponses aux avis Google
Règles : répondre à **tous** les avis, dans un délai de `[DÉLAI À DÉFINIR, ex. 48 h ouvrables]`, signer « [Prénom], RIDE FACTORY ». Ne jamais divulguer de détails de l'intervention, de montant ou de donnée personnelle. Ne jamais proposer de contrepartie pour modifier ou retirer un avis. Pas de réponse copiée-collée identique.

**Avis positif**
> Merci [Prénom] pour votre retour. [Détail réel et non sensible, ex. : Content que votre trail soit prêt pour le voyage.] Au plaisir de vous revoir à l'atelier. [Prénom], RIDE FACTORY

**Avis neutre (3 étoiles, ou positif avec réserve)**
> Merci [Prénom] pour votre avis. Nous prenons note de votre remarque sur [point évoqué, ex. le délai]. Nous y travaillons. Si vous voulez en parler, appelez-nous au +32 470 55 66 96 ou écrivez à info@ride-factory.be. [Prénom], RIDE FACTORY

**Avis négatif**
> Bonjour [Prénom], merci d'avoir pris le temps d'écrire. Nous sommes désolés que votre expérience n'ait pas été à la hauteur. Nous souhaitons comprendre ce qui s'est passé et trouver une solution : pouvez-vous nous contacter au +32 470 55 66 96 ou à info@ride-factory.be ? [Prénom], RIDE FACTORY

Règles complémentaires pour les avis négatifs :
- Escalade immédiate au gérant ; pas de réponse sous le coup de l'émotion ; validation de la réponse par le gérant.
- Si la personne n'est pas identifiable comme client : réponse factuelle et polie (« Nous ne retrouvons pas votre passage dans nos dossiers ; contactez-nous pour en parler »).
- Si l'avis semble contraire aux règles de Google (faux, insultant, hors sujet) : le **signaler via l'outil de Google**, ne pas accuser publiquement l'auteur.
- Avis comportant des données personnelles de tiers ou des propos diffamatoires : signaler et consulter le conseil si nécessaire.

**Prérequis** : accès à la fiche Google Business Profile (aujourd'hui **aucun accès**, voir `BUSINESS_CONTEXT.md` et `business/seo/GOOGLE_BUSINESS_PROFILE.md`).

---

## 3. Mise en œuvre dans Fleety

### 3.1 Principe (cohérent avec D-045 et D-052)
Fleety **n'envoie rien automatiquement** à ce jour : il prépare des listes et des messages, et c'est le garage qui envoie depuis son téléphone (lien `wa.me` prérempli, SMS de l'appareil) ou par l'email Fleety (Resend) déjà utilisé pour les devis et factures. Les scénarios ci-dessous suivent ce principe : **des listes « à relancer » avec message prêt et bouton « fait »**, horodatées par la base. Un envoi automatique éventuel serait une décision ultérieure (consentement, journalisation, interrupteur, conformité WhatsApp Business).

### 3.2 Ce qui existe déjà
| Besoin | Existant dans Fleety |
|---|---|
| Statuts de devis | `quotes.status` : issued, accepted, refused, superseded ; `issued_at`, `valid_until`, `decided_at` |
| Statuts de rendez-vous | `appointments.status` : planned, arrived, cancelled, no_show |
| Statuts d'OR | `work_orders.status` : … awaiting_approval, ready_for_pickup, delivered |
| Rappels d'entretien | `vehicles.next_service_*`, `service_reminded_at`, fonction `service_due(org)`, liste « Entretiens à prévoir » (D-045) |
| Envoi WhatsApp / email | Liens `wa.me` préremplis et email Resend (D-052) |
| RGPD | Export, anonymisation (`customers.anonymized_at`), conservation |

### 3.3 Ce qu'il faudrait ajouter (proposition, à soumettre à l'équipe Fleety : décision à ouvrir, rien n'est modifié ici)
| Élément | Proposition |
|---|---|
| Consentements | Sur `customers` : `consent_service_reminders_at`, `consent_marketing_at`, `consent_source`, `consent_channels`, `opted_out_at` (opposition globale). Horodatés par la base, comme `service_reminded_at`. |
| Suivi des relances de devis | Sur `quotes` : `followup_1_at`, `followup_2_at` ; fonction `quotes_to_follow_up(org)` qui liste les devis « issued » à J+3 et J+10 non relancés, hors clients en opposition. |
| Confirmation de rendez-vous | Sur `appointments` : `confirmed_at`, `reminder_sent_at` ; liste « RDV à confirmer » (J-2). |
| Clients silencieux | Liste des OR en `awaiting_approval` depuis plus de 2 jours et `ready_for_pickup` depuis plus de 3 jours (calcul depuis `work_order_events`). |
| Anciens clients | Fonction listant les clients dont la dernière facture date de 12 mois, **filtrée sur `consent_marketing_at` non nul** (ou exception client existant si validée) et `opted_out_at` nul. |
| Avis Google | Sur `organizations` : `google_review_url` ; sur `customers` : `review_requested_at` ; liste « Demandes d'avis à envoyer » pour les OR livrés à J+2, une seule fois par période. Aucun champ de satisfaction en amont. |
| Modèles de messages | Textes de ce document stockés comme modèles par garage (langue figée FR/NL comme les documents), variables : prénom, modèle, numéro de devis, dates, lien. |
| Tableau de bord | Carte « À relancer aujourd'hui » regroupant S1 à S8, avec boutons WhatsApp / SMS / Email / Appeler / Fait. |
| Journal | Chaque relance marquée « faite » est journalisée (`activity_log`, sans contenu de message). |

### 3.4 Ordre de mise en œuvre suggéré
1. Consentements et opposition (prérequis à tout le reste).
2. S1–S2 (devis) et S4 (rendez-vous) : impact direct sur le chiffre d'affaires, base légale la plus simple.
3. S8 (avis Google) dès que le lien de la fiche est disponible.
4. S5 (clients silencieux).
5. S7 (entretien périodique, déjà en grande partie présent) après avis juridique sur D-045.
6. S6 (anciens clients) en dernier, après validation juridique de la prospection.
