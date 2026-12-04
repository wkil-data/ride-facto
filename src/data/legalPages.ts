/**
 * Pages légales. Faits repris de CLAUDE.md (exploitant, BCE, siège) et du fonctionnement réel du site
 * (public/api/lead.php : aucune donnée stockée sur le serveur, e-mail vers info@ride-factory.be).
 * Les CGV complètes attendent la validation du gérant : content/a-valider/conditions-generales.md.
 */
export interface LegalPage {
  slug: 'mentions-legales' | 'confidentialite' | 'conditions-generales';
  title: string;
  metaTitle: string;
  metaDescription: string;
  updated: string; // AAAA-MM-JJ
  body: string; // Markdown simple
}

export const LEGAL_PAGES: LegalPage[] = [
  {
    slug: 'mentions-legales',
    title: 'Mentions légales',
    metaTitle: 'Mentions légales | Ride Factory Mons',
    metaDescription:
      'Mentions légales du site ride-factory.be : éditeur WILDERNESS SRL (BCE BE0803.247.694), atelier Ride Factory à Mons, hébergeur et propriété intellectuelle.',
    updated: '2026-12-04',
    body: `## Éditeur du site

Le site ride-factory.be est édité par **WILDERNESS SRL**, société à responsabilité limitée de droit belge, qui exploite l'atelier Ride Factory.

- Siège social : Rue Bonneels 13, 1210 Saint-Josse-ten-Noode, Belgique
- Numéro d'entreprise (BCE) et TVA : BE0803.247.694
- Atelier : Ride Factory, Petite Rue des Prés 1, 7000 Mons, Belgique
- Téléphone : 0470 55 66 96
- E-mail : [info@ride-factory.be](mailto:info@ride-factory.be)

## Activité

Atelier d'entretien, de réparation et de préparation de motocycles, toutes marques, spécialité tout-terrain.

## Hébergement

Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Chypre.

## Propriété intellectuelle

Les textes, le logo et la mise en page de ce site appartiennent à WILDERNESS SRL. Toute reproduction sans autorisation écrite est interdite. Les marques de motos citées appartiennent à leurs propriétaires respectifs et ne sont mentionnées que pour indiquer les motos prises en charge à l'atelier.

## Images

Certaines images du site sont des visuels d'illustration. Elles ne représentent ni l'atelier, ni l'équipe, ni des travaux réalisés pour des clients.

## Données personnelles

Voir la [politique de confidentialité](/confidentialite).`,
  },
  {
    slug: 'confidentialite',
    title: 'Politique de confidentialité',
    metaTitle: 'Confidentialité et données personnelles | Ride Factory',
    metaDescription:
      'Comment Ride Factory traite les données envoyées par les formulaires du site : finalité, base légale, durée de conservation, aucun cookie de suivi, vos droits.',
    updated: '2026-12-04',
    body: `## Responsable du traitement

WILDERNESS SRL (Ride Factory), Rue Bonneels 13, 1210 Saint-Josse-ten-Noode, BCE BE0803.247.694. Contact : [info@ride-factory.be](mailto:info@ride-factory.be).

## Données collectées

Lorsque vous envoyez une demande de rendez-vous, de devis ou un message, nous recevons les informations que vous saisissez : nom, prénom, adresse e-mail, téléphone, marque, modèle, année et kilométrage ou heures moteur de votre moto, date souhaitée, description de votre demande et, si vous en ajoutez, des photos.

## Finalité et base légale

Ces données servent uniquement à répondre à votre demande, à organiser votre rendez-vous et à suivre l'intervention sur votre moto. Le traitement repose sur l'exécution de mesures précontractuelles ou du contrat à votre demande (article 6.1.b du RGPD).

## Comment elles circulent

La demande est transmise par e-mail à la boîte info@ride-factory.be et un accusé de réception vous est envoyé. Le site lui-même ne conserve pas vos données : il ne garde qu'un journal technique sans donnée personnelle et une empreinte irréversible de votre adresse IP pendant une heure, pour limiter les envois abusifs.

Si vous nous contactez par WhatsApp ou par téléphone, les conditions de ces services s'appliquent en plus de la présente politique.

## Durée de conservation

Les échanges sont conservés le temps nécessaire au traitement de votre demande et au suivi de votre moto. Les documents comptables (devis acceptés, factures) sont conservés pendant la durée imposée par la loi.

## Cookies

Le site ne dépose aucun cookie de mesure d'audience ni de publicité. Les polices de caractères sont servies depuis notre propre hébergement. Si un outil de mesure est ajouté un jour, il ne sera activé qu'après votre accord, via un bandeau de consentement.

## Vos droits

Vous pouvez demander l'accès à vos données, leur rectification, leur effacement, la limitation du traitement ou vous y opposer, en écrivant à [info@ride-factory.be](mailto:info@ride-factory.be). Vous pouvez aussi introduire une réclamation auprès de l'Autorité de protection des données, rue de la Presse 35, 1000 Bruxelles (autoriteprotectiondonnees.be).`,
  },
  {
    slug: 'conditions-generales',
    title: 'Conditions générales',
    metaTitle: 'Conditions générales de l’atelier | Ride Factory Mons',
    metaDescription:
      'Conditions générales de l’atelier moto Ride Factory à Mons : ordre de réparation ou devis validé avant toute intervention, pièces remplacées restituées.',
    updated: '2026-12-04',
    body: `## Avant l'intervention

Toute intervention mécanique fait l'objet d'un ordre de réparation préalable ou d'un devis validé par le client. Aucun travail supplémentaire n'est réalisé sans votre accord.

## Pièces remplacées

Les pièces d'usure remplacées sont tenues à disposition du propriétaire lors de la restitution du véhicule.

## Conditions complètes

Les conditions applicables à votre intervention (délais, paiement, garantie) vous sont communiquées avec le devis ou l'ordre de réparation. Pour toute question : [info@ride-factory.be](mailto:info@ride-factory.be) ou 0470 55 66 96.`,
  },
];
