import { ArrowRight } from 'lucide-react';
import heroWorkshopImg from '../assets/images/hero_enduro_workshop_1791293882530.webp';
import { ResponsiveImage } from './ResponsiveImage';
import { Halos, Relief } from './Ambiance';
import { SITE } from '../config/site';

interface HeroProps {
  onOpenBooking: () => void;
  onScrollToAtelier: () => void;
}

// Titre affiché mot par mot (effet repris d'off-road.be). Le dernier groupe est en dégradé animé.
const MOTS = ['Toutes', 'motos.', 'ADN'];
const MOT_FORT = 'tout-terrain.';
const D0 = 0.05;
const PAS = 0.06;
const D_FORT = D0 + MOTS.length * PAS + 0.04;

export function Hero({ onOpenBooking, onScrollToAtelier }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-24 bg-[#F5F5F7] text-[#1D1D1F]">
      {/* Ambiance : halos chauds qui dérivent + courbes de niveau */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Halos intensite={0.34} />
        <Relief />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-[#F5F5F7]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-14 lg:mb-16">
          {/* Disciplines */}
          <div className="fondu inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs sm:text-[13px] font-semibold text-[#C2410C] uppercase tracking-[0.22em] mb-6 sm:mb-7" style={{ animationDelay: '0.05s' }}>
            <span>Enduro</span>
            <span className="text-[#C7C7CC]" aria-hidden="true">·</span>
            <span>Trail</span>
            <span className="text-[#C7C7CC]" aria-hidden="true">·</span>
            <span>Motocross</span>
            <span className="text-[#C7C7CC]" aria-hidden="true">·</span>
            <span>Rallye raid</span>
          </div>

          <h1
            className="font-heading font-bold tracking-[-0.045em] leading-[0.98] mb-7 sm:mb-8"
            style={{ fontSize: 'clamp(3.1rem, 9vw, 6.5rem)' }}
          >
            <span className="sr-only">Ride Factory, garage moto à Mons — </span>
            <span className="block">
              {MOTS.slice(0, 2).map((m, i) => (
                <span key={m}>
                  {i > 0 && ' '}
                  <span className="mot" style={{ animationDelay: `${D0 + i * PAS}s` }}>{m}</span>
                </span>
              ))}
            </span>{' '}
            <span className="block pb-[0.08em]">
              <span className="mot" style={{ animationDelay: `${D0 + 2 * PAS}s` }}>{MOTS[2]}</span>{' '}
              <span className="mot" style={{ animationDelay: `${D_FORT}s` }}>
                <span className="degrade-anime">{MOT_FORT}</span>
              </span>
            </span>
          </h1>

          <p className="fondu font-heading font-semibold text-xl sm:text-[26px] text-[#1D1D1F] tracking-[-0.02em] max-w-2xl mx-auto mb-3 leading-snug" style={{ animationDelay: `${D_FORT + 0.3}s` }}>
            Notre terrain de jeu commence là où la route s’arrête.
          </p>

          <p className="fondu text-base sm:text-lg text-[#636366] max-w-xl mx-auto mb-9 leading-relaxed" style={{ animationDelay: `${D_FORT + 0.4}s` }}>
            Garage moto à Mons — entretien, réparation, diagnostic, réfection moteur, pneus et préparation. Vous roulez, nous nous occupons du reste.
          </p>

          <div className="fondu flex flex-wrap items-center justify-center gap-5 sm:gap-7" style={{ animationDelay: `${D_FORT + 0.55}s` }}>
            <button
              onClick={onOpenBooking}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[44px] bg-[#1D1D1F] hover:bg-[#FF5A00] text-white hover:text-[#1D1D1F] font-semibold text-[15px] rounded-lg shadow-[0_12px_30px_-14px_rgba(29,29,31,0.6)] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A00] focus-visible:ring-offset-2"
            >
              <span>Prendre rendez-vous</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              onClick={onScrollToAtelier}
              className="group inline-flex items-center gap-2 text-[15px] font-semibold text-[#1D1D1F] hover:text-[#C2410C] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 py-3 min-h-[44px]"
            >
              <span>Découvrir l’atelier</span>
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </button>
          </div>

          {/* Repères techniques */}
          <p className="fondu mt-10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#636366] tabular-nums" style={{ animationDelay: `${D_FORT + 0.75}s` }}>
            Mons <span className="text-[#C7C7CC]" aria-hidden="true">·</span> 50.45°N 3.95°E<span className="hidden sm:inline"> <span className="text-[#C7C7CC]" aria-hidden="true">·</span> {SITE.hoursDisplay}</span>
          </p>
        </div>

        {/* Visuel de l’atelier */}
        <div className="monte relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#1D1D1F] shadow-[0_40px_80px_-40px_rgba(29,29,31,0.55)] ring-1 ring-black/5">
          <ResponsiveImage
            src={heroWorkshopImg}
            alt="Moto enduro orange sur béquille au milieu d’un atelier, établis et outillage en arrière-plan"
            width={1600}
            height={840}
            sizes="(max-width: 1200px) 100vw, 1104px"
            priority
            className="w-full h-full object-cover object-center"
          />
          <span className="absolute bottom-3 right-3 rounded bg-black/60 px-2 py-1 text-[11px] text-white">Visuel d’illustration</span>
        </div>
      </div>
    </section>
  );
}
