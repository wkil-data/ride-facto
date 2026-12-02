import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SITE } from '../config/site';

interface UsedBikeCheckViewProps {
  onOpenBooking: (service?: string) => void;
  onNavigateHome: () => void;
}

const CHECKS = [
  {
    title: 'Moteur',
    items: ['Démarrage à froid et à chaud', 'Bruits, fumées et fuites', 'Compression selon le type de moteur', 'Historique d’entretien présenté'],
  },
  {
    title: 'Partie cycle',
    items: ['Fourche et amortisseur : fuites, jeu, fonctionnement', 'Roulements de roues, de colonne et de biellettes', 'Cadre et bras oscillant : traces de choc ou de réparation'],
  },
  {
    title: 'Transmission et freinage',
    items: ['Chaîne, pignon et couronne', 'Embrayage', 'Disques, plaquettes et liquide de frein'],
  },
  {
    title: 'Électricité et usage',
    items: ['Démarreur, charge et éclairage', 'Compteur d’heures ou kilométrage cohérent', 'Pneus et état général'],
  },
];

export function UsedBikeCheckView({ onOpenBooking, onNavigateHome }: UsedBikeCheckViewProps) {
  return (
    <div className="pt-28 pb-24 bg-[#FAFAF8] min-h-screen text-[#141413]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#6E6D6A] hover:text-[#141413] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à l’accueil</span>
          </button>
        </div>

        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#FF5A00] mb-3">Moto d’occasion</p>
          <h1
            className="font-heading font-extrabold tracking-tight leading-[1.08] mb-4"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
          >
            Contrôle avant achat.
          </h1>
          <p className="text-base text-[#6E6D6A] leading-relaxed">
            Une enduro qui a beaucoup roulé ne se juge pas sur photo. Avant de signer, faites passer la moto à l’atelier :
            vous repartez avec un état clair de ce qui est sain, de ce qui s’use et de ce qui est à prévoir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {CHECKS.map((group) => (
            <div key={group.title} className="bg-white border border-[#E6E4DE] rounded-2xl p-6">
              <h2 className="font-heading font-bold text-lg mb-4">{group.title}</h2>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#141413]/85">
                    <Check className="w-4 h-4 mt-0.5 text-[#FF5A00] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-[#141413] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-heading font-bold text-2xl mb-2">Une moto en vue ?</h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Envoyez-nous la marque, le modèle, l’année et le lien de l’annonce. Nous convenons d’un créneau avec vous et,
              si possible, avec le vendeur. Le contrôle ne remplace pas l’historique d’entretien : demandez toujours les factures.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={() => onOpenBooking('Contrôle avant achat')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF5A00] hover:bg-[#E04E00] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
            >
              Demander un contrôle
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Bonjour, je voudrais faire contrôler une moto avant achat.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 border border-white/25 hover:border-white text-white text-sm font-medium rounded-lg transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
