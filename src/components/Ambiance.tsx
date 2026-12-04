import { useEffect } from 'react';
import type React from 'react';

/** Courbes de niveau (carte topographique), calculées une fois : identiques côté serveur et navigateur. */
function courbes(cx: number, cy: number, n: number, pas: number, graine: number) {
  const chemins: string[] = [];
  for (let k = 1; k <= n; k++) {
    const r = k * pas;
    const pts: string[] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const bruit = 1 + 0.16 * Math.sin(3 * a + graine + k * 0.35) + 0.09 * Math.sin(5 * a - graine * 2 + k * 0.2) + 0.05 * Math.cos(7 * a + k);
      pts.push(`${(cx + Math.cos(a) * r * bruit * 1.35).toFixed(1)},${(cy + Math.sin(a) * r * bruit).toFixed(1)}`);
    }
    chemins.push(`M${pts.join('L')}Z`);
  }
  return chemins;
}
const RELIEF = [...courbes(1020, 230, 15, 38, 0.7), ...courbes(160, 760, 11, 42, 2.1)];

/** Relief animé en fond de section. `ton` : couleur du trait (encre sur fond clair, blanc sur fond sombre). */
export function Relief({ ton = '#1D1D1F', force = 1 }: { ton?: string; force?: number }) {
  return (
    <svg className="relief absolute inset-0 w-full h-full" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      {RELIEF.map((d, i) => (
        <path key={i} d={d} stroke={ton} strokeOpacity={(0.04 + (i % 4) * 0.018) * force} strokeWidth="1" style={{ animationDelay: `${-i * 2.3}s` }} />
      ))}
    </svg>
  );
}

/** Trois halos de couleur (orange, ambre, rose) qui dérivent lentement. */
type Teinte = React.CSSProperties & { '--halo': string };

export function Halos({ intensite = 0.3 }: { intensite?: number }) {
  return (
    <>
      <div className="halo halo-a w-[480px] h-[480px] md:w-[860px] md:h-[860px] -left-[220px] -top-[8%]" style={{ '--halo': '#FF5A00', opacity: intensite } as Teinte} />
      <div className="halo halo-b w-[420px] h-[420px] md:w-[760px] md:h-[760px] -right-[220px] top-[6%]" style={{ '--halo': '#FFB020', opacity: intensite * 0.9 } as Teinte} />
      <div className="halo halo-c w-[380px] h-[380px] md:w-[640px] md:h-[640px] left-[30%] -bottom-[260px]" style={{ '--halo': '#F43F5E', opacity: intensite * 0.7 } as Teinte} />
    </>
  );
}

/**
 * Fait apparaître en douceur les éléments marqués `data-apparition` quand ils entrent à l'écran.
 * Seuls ceux qui sont encore sous l'écran sont masqués : rien ne clignote, et sans JavaScript tout reste visible.
 */
export function useApparition(dependance?: unknown) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-apparition]:not(.a-venir)')).filter(
      (e) => e.getBoundingClientRect().top > window.innerHeight * 0.92
    );
    elements.forEach((e) => e.classList.add('a-venir'));
    const obs = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    elements.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [dependance]);
}
