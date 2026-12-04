import { Halos, Relief } from './Ambiance';

const STEPS = [
  { title: 'Votre demande', text: 'Formulaire, téléphone ou WhatsApp : marque, modèle, année et ce que vous constatez. Les photos aident.' },
  { title: 'Diagnostic', text: 'La moto est contrôlée à l’atelier. On cherche la cause, pas seulement le symptôme.' },
  { title: 'Devis validé', text: 'Vous recevez le détail avant toute intervention. Rien n’est fait sans votre accord.' },
  { title: 'Restitution', text: 'On vous explique ce qui a été fait et ce qu’il faudra surveiller. Les pièces remplacées vous sont montrées.' },
];

export function ProcessSection({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section aria-labelledby="process-title" className="sur-sombre relative overflow-hidden py-24 lg:py-32 bg-black text-white">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Halos intensite={0.42} />
        <Relief ton="#FFFFFF" force={1.3} />
      </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-apparition className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 lg:mb-16">
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#FF5A00] mb-4">Comment ça se passe</p>
            <h2 id="process-title" className="titre-section font-heading">
              La mécanique n’est pas <span className="degrade-anime">une approximation.</span>
            </h2>
          </div>
          <button onClick={onOpenBooking} className="self-start md:self-auto shrink-0 px-6 py-3.5 bg-[#FF5A00] hover:bg-white text-[#1D1D1F] text-[15px] font-semibold rounded-lg transition-colors cursor-pointer">
            Prendre rendez-vous
          </button>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {STEPS.map((s, i) => (
            <li key={s.title} data-apparition style={{ transitionDelay: `${i * 0.08}s` }} className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-6 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.07]">
              <span className="font-mono text-sm text-[#FF5A00]">N°{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-heading font-semibold text-xl tracking-[-0.02em] mt-3 mb-2">{s.title}</h3>
              <p className="text-[15px] text-white/65 leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
