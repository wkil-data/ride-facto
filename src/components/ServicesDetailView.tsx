import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/services';
import { ResponsiveImage } from './ResponsiveImage';

interface ServicesDetailViewProps {
  onSelectServiceForBooking: (serviceName: string) => void;
  onNavigateHome?: () => void;
}

export function ServicesDetailView({ onSelectServiceForBooking, onNavigateHome }: ServicesDetailViewProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('entretien');

  const currentService = SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];

  return (
    <div className="pt-28 pb-24 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {onNavigateHome && (
          <div className="mb-8">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#636366] hover:text-[#1D1D1F] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour à l’accueil</span>
            </button>
          </div>
        )}

        <div className="max-w-2xl mb-12">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] mb-4">
            Services & Protocoles
          </p>
          <h1
            className="fondu font-heading font-bold text-[#1D1D1F] tracking-[-0.04em] leading-[1.02] mb-6"
            style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.25rem)', textWrap: 'balance' }}
          >
            Nos prestations d’atelier.
          </h1>
          <p className="text-base text-[#636366] leading-relaxed">
            Sélectionnez un pôle technique pour consulter la liste complète des opérations réalisées à Mons.
          </p>
        </div>

        {/* Clean Segmented Tabs */}
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 bg-[#E8E8ED] rounded-xl mb-12">
          {SERVICES_DATA.map((srv) => {
            const isSelected = srv.id === selectedServiceId;
            return (
              <button
                key={srv.id}
                onClick={() => setSelectedServiceId(srv.id)}
                className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-white text-[#1D1D1F] shadow-xs'
                    : 'text-[#636366] hover:text-[#1D1D1F]'
                }`}
              >
                <span className="font-mono text-xs text-[#C2410C] mr-2">{srv.number}</span>
                <span className="capitalize">{srv.title.toLowerCase()}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Service Editorial Layout */}
        <div className="bg-white border border-[#E0E0E5] rounded-2xl p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-[#636366] mb-3">
                <span className="text-[#C2410C] font-semibold">{currentService.number}</span>
                <span className="mx-2">·</span>
                <span>Délai estimé : {currentService.leadTime}</span>
              </div>

              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1D1D1F] mb-4 capitalize">
                {currentService.title.toLowerCase()}
              </h2>

              <p className="text-base text-[#1D1D1F] leading-relaxed mb-4">
                {currentService.shortDesc}
              </p>

              <p className="text-sm text-[#636366] leading-relaxed mb-8">
                {currentService.fullDescription}
              </p>

              <div className="border-t border-[#E0E0E5] pt-6 mb-8">
                <h3 className="text-sm font-semibold text-[#1D1D1F] mb-4">
                  Opérations réalisées à l’atelier
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#636366]">
                  {currentService.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#C2410C] select-none">—</span>
                      <span className="text-[#1D1D1F]/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E0E0E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-[#636366]">
                {currentService.recommendedFor.join(' · ')}
              </div>
              <button
                onClick={() => onSelectServiceForBooking(currentService.title)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF5A00] hover:bg-[#E04E00] text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Réserver cette prestation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] lg:h-full rounded-xl overflow-hidden bg-[#1D1D1F]">
            <ResponsiveImage
              src={currentService.image}
              alt={currentService.imageAlt}
              width={1600}
              height={893}
              sizes="(max-width: 1024px) 100vw, 460px"
              priority
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
