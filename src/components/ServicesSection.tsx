import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { SERVICES_DATA } from '../data/services';
import { ServiceItem } from '../data/types';
import { ResponsiveImage } from './ResponsiveImage';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceName: string) => void;
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  return (
    <section id="atelier" className="py-24 lg:py-32 bg-[#F5F5F7] border-t border-[#E0E0E5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-apparition className="max-w-2xl mb-16 lg:mb-20">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] mb-4">
            L’atelier
          </p>
          <h2
            className="titre-section font-heading text-[#1D1D1F] mb-5"
          >
            Tout ce qu’il faut. <span className="degrade">Rien de superflu.</span>
          </h2>
          <p className="text-lg sm:text-xl text-[#636366] leading-relaxed">
            Chaque intervention mécanique est réalisée selon les tolérances constructeur, avec l’outillage spécifique tout-terrain et une transparence complète.
          </p>
        </div>

        {/* Clean 2x2 Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {SERVICES_DATA.map((service, i) => (
            <article
              key={service.id}
              data-apparition
              style={{ transitionDelay: `${(i % 2) * 0.08}s` }}
              className="carte-vivante group bg-white border border-[#E0E0E5] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#D2D2D7]"
            >
              <div>
                {/* Clean 16:10 Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D1D1F]">
                  <ResponsiveImage
                    src={service.image}
                    alt={service.imageAlt}
                    width={1600}
                    height={893}
                    sizes="(max-width: 768px) 100vw, 540px"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>

                {/* Body */}
                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#636366] mb-3">
                    <span className="font-mono font-medium text-[#C2410C]">{service.number}</span>
                    <span>{service.leadTime}</span>
                  </div>

                  <h3 className="font-heading font-bold text-[26px] text-[#1D1D1F] tracking-[-0.025em] mb-3 capitalize transition-colors duration-200 group-hover:text-[#C2410C]">
                    {service.title.toLowerCase()}
                  </h3>

                  <p className="text-[15px] text-[#636366] leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Concise 3-line summary */}
                  <ul className="space-y-2 border-t border-[#E0E0E5] pt-5 text-sm text-[#1D1D1F]/85">
                    {service.items.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-[#C2410C] select-none">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Clean Action Footer */}
              <div className="px-7 sm:px-8 pb-7 pt-2 flex items-center justify-between gap-4">
                <button
                  onClick={() => setActiveModalService(service)}
                  className="text-sm font-medium text-[#636366] hover:text-[#1D1D1F] transition-colors cursor-pointer py-2.5 min-h-[44px] whitespace-nowrap shrink-0"
                >
                  Détails techniques →
                </button>

                <button
                  onClick={() => onSelectServiceForBooking(service.title)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] bg-[#E8E8ED] hover:bg-[#FF5A00] text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Réserver</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Minimalist Detail Modal */}
      {activeModalService && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveModalService(null)}
        >
          <div
            className="bg-white border border-[#E0E0E5] rounded-2xl max-w-2xl w-full p-6 sm:p-10 relative max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-6 border-b border-[#E0E0E5] mb-6">
              <div>
                <p className="text-xs font-mono text-[#C2410C] mb-1">
                  {activeModalService.number} · {activeModalService.leadTime}
                </p>
                <h3 className="font-heading font-bold text-3xl text-[#1D1D1F] capitalize">
                  {activeModalService.title.toLowerCase()}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalService(null)}
                className="p-2 text-[#636366] hover:text-[#1D1D1F] hover:bg-[#E8E8ED] rounded-lg transition-colors cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              <p className="text-base text-[#1D1D1F] leading-relaxed">
                {activeModalService.fullDescription}
              </p>

              <div>
                <h4 className="text-sm font-semibold text-[#1D1D1F] mb-3">
                  Opérations incluses
                </h4>
                <ul className="space-y-2.5 text-sm text-[#636366]">
                  {activeModalService.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#C2410C] select-none">—</span>
                      <span className="text-[#1D1D1F]/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E0E0E5] text-xs text-[#636366]">
                Compatible : {activeModalService.recommendedFor.join(' · ')}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
                <button
                  onClick={() => setActiveModalService(null)}
                  className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-[#636366] hover:text-[#1D1D1F] cursor-pointer"
                >
                  Fermer
                </button>
                <button
                  onClick={() => {
                    const title = activeModalService.title;
                    setActiveModalService(null);
                    onSelectServiceForBooking(title);
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 bg-[#FF5A00] hover:bg-[#E04E00] text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors cursor-pointer"
                >
                  Prendre rendez-vous
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
