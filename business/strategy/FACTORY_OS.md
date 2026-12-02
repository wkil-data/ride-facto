# Factory OS — décision d'architecture

**Décision (2026-12-03) : Factory OS n'est pas un nouvel outil. C'est Fleety + une couche marketing.**

## Pourquoi

Aucune instance Odoo n'a été trouvée. Le « connecteur Odoo » du site était un simple aperçu JSON, sans connexion.
En revanche, `wkil-data/fleety` est un logiciel de gestion de garage moto déjà développé en interne (Next.js 16, Supabase,
région Frankfurt). D'après `fleety/docs/ROADMAP.md`, les phases 0 à 9 sont terminées :

| Besoin Factory OS | Déjà dans Fleety |
|---|---|
| Clients, motos, historique mécanique | Oui (phase 2) |
| Ordres de réparation, Kanban, photos | Oui (phase 3) |
| Devis PDF, acceptation client horodatée | Oui (phase 5) |
| Factures, paiements | Oui (phase 6) |
| Planning / rendez-vous | Oui (phase 7) |
| Stock, fournisseurs, alertes | Oui (phase 8) |
| RGPD (export, suppression) | Oui (phase 9) |
| Prospects / demandes du site | **Non** |
| Rappels d'entretien automatiques | **Non** |
| Demandes d'avis Google | **Non** |
| Marketing, publications, campagnes, KPI | **Non** |

Recréer ces modules ailleurs dupliquerait les données clients et doublerait la maintenance.

## Ce qu'il reste à construire (dans Fleety ou à côté)

1. **Boîte de réception des demandes** : `lead.php` envoie aujourd'hui un email. Étape suivante : une Edge Function Supabase
   `leads-intake` qui crée un prospect dans Fleety (client + moto en brouillon), avec déduplication par email/téléphone.
   Le site garde l'email comme filet de sécurité.
2. **Rappels d'entretien** : tâche planifiée qui lit la date du dernier OR, le kilométrage ou les heures, le type de moto,
   et prépare une relance (consentement obligatoire).
3. **Demande d'avis Google** : à la clôture d'un OR facturé, message simple avec le lien de la fiche (sans filtre de satisfaction).
4. **Tableau de bord marketing** : demandes par source, taux de conversion demande -> OR, panier moyen, CA par service.
   Les données viennent de Fleety ; les données externes (Search Console, Meta) via leurs API une fois les accès donnés.

## Prérequis

- Production Supabase / Vercel de Fleety (décisions D-031, D-041 côté Fleety).
- Un compte Ride Factory réel dans Fleety (aujourd'hui : données démo).
