# E-mails du formulaire — délivrabilité

Constat du 2026-12-04 : la demande de test est arrivée dans les **spams** d'info@ride-factory.be.
Le DNS du domaine est correct pour Hostinger Mail (SPF `include:_spf.mail.hostinger.com`, DKIM `hostingermail-a/b/c`,
DMARC `p=none`). La cause : `mail()` de PHP part du serveur web, sans signature DKIM.

## Correctif (code en place, activation par le gérant)

`public/api/lead.php` envoie par le serveur SMTP authentifié de Hostinger (`smtp.hostinger.com:465`) dès qu'il trouve
ses identifiants, sinon il garde `mail()` (aucune coupure). Les identifiants ne sont **jamais** dans le dépôt.

À faire une fois, depuis hPanel (ordinateur conseillé) :

1. **E-mails → Comptes de messagerie → Créer** : `site@ride-factory.be`, mot de passe fort.
2. **Fichiers → Gestionnaire de fichiers** : ouvrir le dossier qui contient `public_html` (dossier du domaine),
   créer le fichier `ride-factory-smtp.php` **à côté** de `public_html` (pas dedans) avec :

   ```php
   <?php return ['user' => 'site@ride-factory.be', 'pass' => 'LE_MOT_DE_PASSE'];
   ```
3. Envoyer une demande de test depuis le site : le journal technique note `smtp-ok`, et l'e-mail arrive en boîte de réception.

Ensuite, durcir DMARC (après 2 à 4 semaines sans problème) : `v=DMARC1; p=quarantine; rua=mailto:info@ride-factory.be`.
