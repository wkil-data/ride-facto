import { FaqItem } from './contentTypes';

/**
 * FAQ générale du site.
 * Toute information dépendant de l'organisation de l'atelier (délais, paiement, garanties)
 * reste « à confirmer lors de la prise de rendez-vous » tant qu'elle n'est pas validée.
 */
export const FAQ_GROUPS: { title: string; items: FaqItem[] }[] = [
  {
    title: 'Rendez-vous et dépôt',
    items: [
      {
        q: 'Comment prendre rendez-vous ?',
        a: "Par téléphone ou WhatsApp au +32 470 55 66 96, par e-mail à info@ride-factory.be ou via le formulaire du site. Indiquez le modèle de votre moto et l'intervention souhaitée.",
      },
      {
        q: 'Puis-je passer sans rendez-vous ?',
        a: "L'atelier fonctionne sur rendez-vous. Contactez-nous avant de venir pour que nous puissions vous recevoir dans de bonnes conditions.",
      },
      {
        q: 'Puis-je déposer ma moto sur remorque ?',
        a: "Oui, le dépôt sur remorque est possible, notamment pour les motos tout-terrain non homologuées ou en panne. Précisez-le lors de la prise de rendez-vous.",
      },
      {
        q: 'Quelles informations préparer avant le rendez-vous ?',
        a: "Le modèle et l'année, le kilométrage ou les heures moteur, l'historique d'entretien si vous l'avez, et une description des symptômes. Une vidéo ou un enregistrement d'un bruit aide beaucoup.",
      },
      {
        q: 'Travaillez-vous sur toutes les marques ?',
        a: "L'atelier est multimarque : route, trail, enduro, motocross et motos anciennes. Pour un modèle très spécifique, indiquez-le lors de la prise de rendez-vous.",
      },
    ],
  },
  {
    title: 'Entretien et réparation',
    items: [
      {
        q: "À quelle fréquence faut-il faire l'entretien ?",
        a: "La référence est le carnet du constructeur, en kilomètres, en heures moteur ou en temps. Un usage intensif en tout-terrain peut justifier des contrôles plus rapprochés.",
      },
      {
        q: 'Réalisez-vous un diagnostic avant de réparer ?',
        a: "Oui. Nous cherchons la cause réelle avant de remplacer une pièce, et aucune réparation n'est lancée sans votre accord.",
      },
      {
        q: 'Refaites-vous les moteurs 2 temps et 4 temps ?',
        a: "Oui, de la réfection du haut moteur à la réfection complète, après diagnostic. Voir notre page réfection moteur.",
      },
      {
        q: 'Combien de temps ma moto restera-t-elle à l\'atelier ?',
        a: "Cela dépend de l'intervention, de la charge de l'atelier et de la disponibilité des pièces. Une estimation vous est donnée lors de la prise de rendez-vous, à confirmer après diagnostic.",
      },
      {
        q: 'Me montrez-vous les pièces remplacées ?',
        a: "Oui, sur demande, et nous vous expliquons ce qui a été fait.",
      },
    ],
  },
  {
    title: 'Pneus',
    items: [
      {
        q: 'Montez-vous les bib mousse ?',
        a: "Oui, nous montons les bib mousse en enduro, avec contrôle de la compatibilité entre bib, pneu et jante.",
      },
      {
        q: 'Puis-je apporter mes roues démontées ?',
        a: "C'est généralement possible. Précisez-le lors de la prise de rendez-vous.",
      },
      {
        q: 'Puis-je fournir mes propres pneus ?',
        a: "C'est à confirmer lors de la prise de rendez-vous.",
      },
      {
        q: 'Quelle pression utiliser ?',
        a: "Sur route, suivez les valeurs du constructeur. En tout-terrain, la pression dépend du pneu, du terrain, du poids et du système (chambre ou bib mousse) : il n'existe pas de valeur universelle, nous vous donnons des repères selon votre usage.",
      },
    ],
  },
  {
    title: 'Préparation et voyage',
    items: [
      {
        q: 'Préparez-vous les motos pour un voyage ?',
        a: "Oui, trails et maxi-trails notamment : révision, pneus, transmission, protections et conseils pour le kit de secours, selon votre itinéraire.",
      },
      {
        q: 'Combien de temps avant le départ faut-il venir ?',
        a: "Le plus tôt possible, surtout si des pièces sont à commander. Le délai est à confirmer lors de la prise de rendez-vous.",
      },
      {
        q: 'Préparez-vous les motos de compétition ?',
        a: "Oui, en enduro, motocross et rallye, pour la partie mécanique et fiabilisation. Apportez le règlement technique de l'épreuve.",
      },
      {
        q: 'Remettez-vous en route les motos restées longtemps à l\'arrêt ?',
        a: "Oui. Nous inspectons la moto avant tout démarrage, puis nous la remettons en route dans le bon ordre.",
      },
    ],
  },
  {
    title: 'Devis et paiement',
    items: [
      {
        q: 'Puis-je obtenir un devis ?',
        a: "Oui. Pour un entretien standard, une estimation est possible à partir du modèle. Pour une panne ou une réfection, le devis est établi après diagnostic.",
      },
      {
        q: 'Pouvez-vous me donner un prix par téléphone ?',
        a: "Pour une panne ou une réfection, non : le prix dépend de l'état réel de la moto. Pour les interventions courantes, une première estimation est possible, à confirmer à l'atelier.",
      },
      {
        q: 'Que se passe-t-il si une réparation supplémentaire est nécessaire ?',
        a: "Nous vous contactons avant toute intervention non prévue. Rien n'est réalisé sans votre accord.",
      },
      {
        q: 'Quels moyens de paiement acceptez-vous ?',
        a: "À confirmer lors de la prise de rendez-vous.",
      },
      {
        q: 'Le diagnostic est-il facturé ?',
        a: "Les conditions du diagnostic sont à confirmer lors de la prise de rendez-vous.",
      },
    ],
  },
];
