import { ArrowUpRight, Navigation } from 'lucide-react';
import type React from 'react';
import { Relief } from './Ambiance';
import { SITE } from '../config/site';

interface LocationSectionProps {
  onOpenBooking: () => void;
}

export function LocationSection({ onOpenBooking }: LocationSectionProps) {
  const addressUrl = 'https://www.google.com/maps/dir/?api=1&destination=Petite+Rue+des+Pr%C3%A9s+1+7000+Mons+Belgique';
  const openWazeUrl = 'https://waze.com/ul?q=Petite%20Rue%20des%20Pr%C3%A9s%201%207000%20Mons';

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white border-t border-[#E0E0E5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Clean Contact Details */}
          <div data-apparition className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] mb-4">
                Localisation & Accès
              </p>
              <h2
                className="titre-section font-heading text-[#1D1D1F] mb-8"
              >
                Nous retrouver <span className="degrade">à Mons.</span>
              </h2>

              <div className="divide-y divide-[#E0E0E5] border-t border-[#E0E0E5] text-sm">
                <div className="py-4 flex justify-between gap-4">
                  <span className="text-[#636366]">Adresse</span>
                  <div className="text-right">
                    <div className="font-medium text-[#1D1D1F]">Petite Rue des Prés 1</div>
                    <div className="text-xs text-[#636366] mt-0.5">7000 Mons, Belgique (accès E19 / E42)</div>
                  </div>
                </div>
                <div className="py-4 flex justify-between gap-4">
                  <span className="text-[#636366]">Horaires</span>
                  <div className="text-right">
                    <div className="font-medium text-[#1D1D1F] tabular-nums">Lun – Sam · 09:00 – 18:00</div>
                    <div className="text-xs text-[#636366] mt-0.5">Fermé le dimanche</div>
                  </div>
                </div>
                <div className="py-4 flex justify-between gap-4">
                  <span className="text-[#636366]">Téléphone & WhatsApp</span>
                  <a
                    href="tel:+32470556696"
                    className="font-mono font-medium text-[#1D1D1F] hover:text-[#FF5A00] transition-colors tabular-nums"
                  >
                    0470/55.66.96
                  </a>
                </div>
                <div className="py-4 flex justify-between gap-4">
                  <span className="text-[#636366]">Email</span>
                  <a
                    href="mailto:info@ride-factory.be"
                    className="font-medium text-[#1D1D1F] hover:text-[#FF5A00] transition-colors"
                  >
                    info@ride-factory.be
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#FF5A00] hover:bg-[#E04E00] text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Prendre rendez-vous</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={addressUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 bg-[#E8E8ED] hover:bg-[#E0E0E5] text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-3.5 h-3.5 text-[#C2410C]" />
                <span>Google Maps</span>
              </a>

              <a
                href={openWazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 bg-[#E8E8ED] hover:bg-[#E0E0E5] text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Waze</span>
              </a>
            </div>
          </div>

          {/* Right Column: Minimalist Architectural Map Card */}
          <div data-apparition className="lg:col-span-6 relative bg-[#F5F5F7] border border-[#E0E0E5] rounded-2xl min-h-[340px] flex flex-col justify-between overflow-hidden">
            <div className="relative flex-1 flex items-center justify-center p-8">
              <div className="halo halo-a w-[320px] h-[320px] left-[20%] top-[10%] pointer-events-none" style={{ '--halo': '#FF5A00', opacity: 0.22 } as React.CSSProperties} aria-hidden="true" />
              <Relief force={1.6} />
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'radial-gradient(#D2D2D7 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
              <svg
                className="absolute inset-0 w-full h-full stroke-[#D2D2D7] fill-none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M-50,120 Q180,90 400,220 T800,260" strokeWidth="2.5" />
                <path d="M120,-20 L260,420" strokeWidth="2" />
                <path d="M-10,300 L600,100" strokeWidth="1.5" strokeDasharray="5 5" />
              </svg>

              <div className="relative z-10 verre border border-white/70 rounded-xl p-6 text-center max-w-xs shadow-[0_24px_48px_-24px_rgba(29,29,31,0.35)]">
                <span className="relative flex w-3 h-3 mx-auto mb-3" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#FF5A00] opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex w-3 h-3 rounded-full bg-[#FF5A00]" />
                </span>
                <div className="font-heading font-bold text-lg text-[#1D1D1F]">
                  Ride Factory Atelier
                </div>
                <div className="text-sm text-[#636366] mt-1">
                  Petite Rue des Prés 1<br />
                  7000 Mons, Belgique
                </div>
                <div className="text-[11px] font-mono text-[#636366] mt-3 pt-3 border-t border-[#E0E0E5] tabular-nums">
                  50.4602° N, 3.9420° E
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-white border-t border-[#E0E0E5] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#636366]">
              <span className="mr-auto">Stationnement camionnette et remorque devant l’atelier</span>
              <a
                href={addressUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D1D1F] hover:text-[#FF5A00] font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <span>Itinéraire</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D1D1F] hover:text-[#FF5A00] font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <span>Avis Google</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
