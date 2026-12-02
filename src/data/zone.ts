import { ZoneArea, FaqItem } from './contentTypes';

/**
 * Page /zone-intervention.
 * Distances indicatives, à vérifier sur un calculateur d'itinéraire avant publication.
 */
export const ZONE_INTRO = `RIDE FACTORY est installé à Mons, Petite Rue des Prés 1. L'atelier accueille des motards de Mons et de tout le Hainaut, et parfois de plus loin, pour une raison simple : trouver un interlocuteur technique qui connaît aussi bien les motos de route que l'enduro, le motocross, le trail et les motos anciennes.

Mons se trouve au croisement de grands axes : l'E19 vers Bruxelles et Valenciennes, l'E42 vers Tournai et Charleroi, et les nationales N56, N6 ou N90 vers Ath, Soignies, Maubeuge et Binche. Venir à l'atelier depuis le Borinage, le Centre, la Wallonie picarde ou le nord de la France reste donc simple.

### Dépôt sur rendez-vous

Toutes les interventions se font **sur rendez-vous**. Cela permet de préparer votre arrivée, de prévoir les pièces quand c'est possible et de vous consacrer le temps nécessaire à la réception de la moto.

### Moto sur remorque

Beaucoup de motos tout-terrain ne sont pas homologuées, et une moto en panne ne roule plus : le **dépôt sur remorque** est possible. Précisez-le lors de la prise de rendez-vous pour que nous organisions la réception.

Vous hésitez sur le service adapté ? Consultez nos pages [entretien](/services/entretien), [réparation et diagnostic](/services/reparation-diagnostic) ou contactez l'atelier.`;

export const ZONE_AREAS: ZoneArea[] = [
  {
    name: 'Mons',
    note: "L'atelier est situé Petite Rue des Prés 1, 7000 Mons. Accès depuis le ring de Mons ; dépôt sur rendez-vous.",
  },
  {
    name: 'Jurbise',
    note: "Au nord de Mons, environ 15 km, par la N56 ou l'E19 (à vérifier).",
  },
  {
    name: 'Saint-Ghislain',
    note: "À l'ouest de Mons, environ 12 km, par l'E19/E42 ou la N50.",
  },
  {
    name: 'Soignies',
    note: "Au nord-est, environ 20 km, par la N6 ou l'E19.",
  },
  {
    name: 'Ath',
    note: "Au nord-ouest, environ 25 km, par la N56 qui relie directement Ath et Mons.",
  },
  {
    name: 'Tournai',
    note: "À l'ouest, environ 50 km, par l'E42. Pratique pour un dépôt sur remorque.",
  },
  {
    name: 'La Louvière',
    note: "À l'est, environ 25 km, par l'E42 ou la N90 (à vérifier).",
  },
  {
    name: 'Binche',
    note: "À l'est, environ 20 km, par la N90.",
  },
  {
    name: 'Charleroi',
    note: "À l'est, environ 50 km, par l'E42.",
  },
  {
    name: 'Beloeil',
    note: "À l'ouest, environ 25 km, par l'E42 ou les nationales via Baudour (à vérifier).",
  },
  {
    name: 'Nord de la France',
    note: "Maubeuge est à environ 25 km par la N6, Valenciennes à environ 40 km par l'E19 (A2 côté français). Distances à vérifier selon votre point de départ.",
  },
];

export const ZONE_FAQ: FaqItem[] = [
  {
    q: 'Faut-il prendre rendez-vous pour déposer sa moto ?',
    a: "Oui, toutes les interventions se font sur rendez-vous, par téléphone ou WhatsApp.",
  },
  {
    q: 'Puis-je amener ma moto sur remorque ?',
    a: "Oui, le dépôt sur remorque est possible. Précisez-le lors de la prise de rendez-vous.",
  },
  {
    q: 'Proposez-vous un service d\'enlèvement de la moto ?',
    a: "Aucun service de collecte n'est confirmé à ce jour. Renseignez-vous lors de la prise de rendez-vous.",
  },
  {
    q: 'Prenez-vous en charge les motards venant de France ?',
    a: "Oui, l'atelier accueille les motards du nord de la France, sur rendez-vous. Les conditions particulières éventuelles sont à confirmer lors de la prise de rendez-vous.",
  },
];
