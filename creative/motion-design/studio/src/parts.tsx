import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';
import { C, F } from './theme';

/** Les trois barres obliques orange du logo Ride Factory. */
export const Slashes: React.FC<{ size: number; progress?: number; color?: string }> = ({ size, progress = 1, color = C.orange }) => {
  const w = size * 0.22;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
      {[0, 1, 2].map((i) => {
        const p = Math.min(1, Math.max(0, progress * 3 - i));
        return (
          <polygon
            key={i}
            points={`${10 + i * 28 + 30},0 ${10 + i * 28 + 30 + 18},0 ${10 + i * 28 + 18},100 ${10 + i * 28},100`}
            fill={color}
            opacity={p}
            transform={`translate(0 ${(1 - p) * 12})`}
          />
        );
      })}
      <desc>{w}</desc>
    </svg>
  );
};

/** Logo officiel détouré (creative/brand/logo-ride-factory-transparent.png). `width` = largeur de l'ancien carré. */
export const Logo: React.FC<{ width: number; style?: React.CSSProperties }> = ({ width, style }) => {
  const { margin: _m, ...rest } = style ?? {};
  return <Img src={staticFile('logo-t.png')} style={{ width: width * 0.94, height: 'auto', ...rest }} />;
};

/** Grain léger + vignette pour un rendu industriel, sans effet appuyé. */
export const Texture: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)' }} />
    <svg width="100%" height="100%" style={{ position: 'absolute', opacity: 0.07, mixBlendMode: 'screen' }}>
      <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /></filter>
      <rect width="100%" height="100%" filter="url(#n)" />
    </svg>
  </AbsoluteFill>
);

/** Texte qui apparaît par glissement, avec masque. */
export const Reveal: React.FC<{ start: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties; out?: number }> = ({ start, dur = 14, children, style, out }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const o = out === undefined ? 1 : interpolate(f, [out, out + 10], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ overflow: 'hidden', ...style }}>
      <div style={{ transform: `translateY(${(1 - p) * 105}%)`, opacity: o }}>{children}</div>
    </div>
  );
};

export const Rule: React.FC<{ start: number; width: number; color?: string; dur?: number }> = ({ start, width, color = C.orange, dur = 18 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  return <div style={{ width: width * p, height: 4, background: color }} />;
};

export const Kicker: React.FC<{ children: React.ReactNode; size: number; color?: string }> = ({ children, size, color = C.orange }) => (
  <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: size, letterSpacing: size * 0.18, color, textTransform: 'uppercase' }}>{children}</div>
);

export const Display: React.FC<{ children: React.ReactNode; size: number; color?: string; style?: React.CSSProperties }> = ({ children, size, color = C.offwhite, style }) => (
  <div style={{ fontFamily: F.display, fontWeight: 800, fontSize: size, lineHeight: 0.92, letterSpacing: -size * 0.01, color, textTransform: 'uppercase', ...style }}>
    {typeof children === 'string' ? children.replace(/-/g, '\u2011') : children}
  </div>
);
