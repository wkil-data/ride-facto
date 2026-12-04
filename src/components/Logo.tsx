import { LOGO_BARS, LOGO_HEIGHT, LOGO_TEXT, LOGO_VIEWBOX, LOGO_WIDTH } from './logoPaths';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  /** 'dark' : lettres foncées pour fond clair ; 'light' : lettres claires pour fond sombre. */
  tone?: 'dark' | 'light';
}

// Hauteur du logo (largeur déduite du ratio 1117 × 283).
const HEIGHT = { sm: 34, md: 40, lg: 52 } as const;

export function Logo({ className = '', size = 'md', showSubtitle = false, tone = 'dark' }: LogoProps) {
  const h = HEIGHT[size];
  const w = Math.round((h * LOGO_WIDTH) / LOGO_HEIGHT);
  const letters = tone === 'light' ? '#F2EFEA' : '#1D1D1F';
  const subtitle = tone === 'light' ? 'text-[#A3A3A3]' : 'text-[#636366]';

  return (
    <span className={`inline-flex flex-col items-start select-none shrink-0 ${className}`}>
      <svg
        viewBox={LOGO_VIEWBOX}
        width={w}
        height={h}
        role="img"
        aria-label="Ride Factory"
        className="block transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      >
        <path fill="#FF5A00" d={LOGO_BARS} />
        <path fill={letters} fillRule="evenodd" d={LOGO_TEXT} />
      </svg>
      {showSubtitle && (
        <span className={`font-mono text-[11px] uppercase tracking-[0.18em] mt-2 ${subtitle}`}>Atelier moto · Mons</span>
      )}
    </span>
  );
}
