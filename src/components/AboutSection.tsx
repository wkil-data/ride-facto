import { ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onOpenBooking?: () => void;
}

export function AboutSection({ onOpenBooking }: AboutSectionProps) {
  const pillars = [
    {
      title: 'Prise en charge rapide à Mons',
      desc: 'Déposez votre moto à deux pas des grands axes (E19 / E42) avec accès direct pour remorque et camionnette.',
    },
    {
      title: 'Devis clair avant intervention',
      desc: 'Aucun frais imprévu : diagnostic précis, validation préalable et présentation des pièces remplacées.',
    },
    {
      title: 'Expérience directe du terrain',
      desc: 'Des réglages et contrôles éprouvés chaque week-end en enduro, trail, rallye raid et motocross.',
    },
  ];

  return (
    <section id="about" className="py-24 lg:py-32 bg-white border-t border-[#E0E0E5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Story */}
          <div data-apparition className="lg:col-span-7">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] mb-4">
              Pourquoi choisir Ride Factory
            </p>
            <h2
              className="titre-section font-heading text-[#1D1D1F] mb-6"
            >
              Construit pour <span className="degrade">rouler.</span>
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-[#636366] leading-relaxed max-w-2xl mb-9">
              <p className="text-[#1D1D1F] font-medium">
                Un atelier indépendant pensé pour vous remettre en selle rapidement, avec une mécanique fiable et sans compromis.
              </p>
              <p>
                Installé au cœur de Mons, Ride Factory accueille votre machine du lundi au samedi. Qu’il s’agisse d’un entretien courant, d’une panne ou d’une préparation complète, passez nous voir ou bloquez votre créneau en ligne.
              </p>
            </div>

            {onOpenBooking && (
              <div className="flex flex-wrap items-center gap-5">
                {onOpenBooking && (
                  <button
                    onClick={onOpenBooking}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#1D1D1F] hover:bg-[#C2410C] text-white text-[15px] font-semibold rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Réserver un créneau atelier</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Unboxed Hairline Pillars */}
          <div className="lg:col-span-5 divide-y divide-[#E0E0E5] border-y border-[#E0E0E5]">
            {pillars.map((pillar, idx) => (
              <div key={idx} data-apparition style={{ transitionDelay: `${idx * 0.08}s` }} className="py-6 flex gap-5">
                <span className="font-mono text-xs text-[#C2410C] pt-1 tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                <div>
                <h3 className="font-heading font-semibold text-lg tracking-[-0.02em] text-[#1D1D1F] mb-1">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#636366] leading-relaxed">
                  {pillar.desc}
                </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
