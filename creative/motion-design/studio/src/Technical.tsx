/**
 * Série « Plan technique » : pièces mécaniques dessinées au trait orange sur noir carbone, lignes de cote,
 * annotations en JetBrains Mono. Aucune photo, aucune image générée, aucun logo de marque tiers.
 * Les annotations ne donnent jamais de valeur chiffrée inventée (« VALEUR CONSTRUCTEUR » plutôt qu'un couple).
 */
import React from 'react';
import { AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';
import { C, F } from './theme';
import { Display, Reveal, Texture } from './parts';

const mono = loadMono('normal', { weights: ['400', '600'], subsets: ['latin'] }).fontFamily;
export const COORDS = '50.46°N 3.94°E';

export type Piece = 'pignon' | 'chaine' | 'pneu' | 'batterie' | 'goutte' | 'bougie' | 'manometre' | 'filtre' | 'disque' | 'piston' | 'cle';

const TAU = Math.PI * 2;

/** Zone réellement dessinée de chaque pièce dans la boîte 1000 × 1000 (x0, y0, x1, y1). */
const BBOX: Record<Piece, [number, number, number, number]> = {
  pignon: [48, 48, 952, 952],
  pneu: [38, 38, 962, 962],
  chaine: [0, 400, 1000, 600],
  batterie: [170, 205, 830, 780],
  goutte: [250, 140, 750, 870],
  bougie: [380, 80, 620, 840],
  manometre: [150, 170, 850, 960],
  filtre: [230, 170, 770, 850],
  disque: [55, 55, 945, 945],
  piston: [270, 200, 730, 790],
  cle: [90, 160, 910, 840],
};

/** Rotation propre à certaines pièces (la clé est dessinée à plat puis inclinée). */
const BASE_ROT: Partial<Record<Piece, number>> = { cle: -35 };
const pt = (r: number, a: number) => `${(500 + r * Math.cos(a)).toFixed(1)} ${(500 + r * Math.sin(a)).toFixed(1)}`;
const circle = (r: number, cx = 500, cy = 500) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

/** Tracés de chaque pièce dans une boîte 1000 × 1000. Chaque entrée est un trait animable. */
function paths(piece: Piece): string[] {
  switch (piece) {
    case 'pignon': {
      const n = 40, rRoot = 400, rTip = 452;
      let d = '';
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU, s = TAU / n;
        d += `${i === 0 ? 'M' : 'L'}${pt(rRoot, a)} L${pt(rTip, a + s * 0.22)} L${pt(rTip, a + s * 0.42)} L${pt(rRoot, a + s * 0.64)} `;
      }
      d += 'Z';
      const holes = Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * TAU + Math.PI / 6;
        return circle(62, 500 + 270 * Math.cos(a), 500 + 270 * Math.sin(a));
      });
      const bolts = Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * TAU;
        return circle(20, 500 + 165 * Math.cos(a), 500 + 165 * Math.sin(a));
      });
      return [d, circle(345), ...holes, circle(118), ...bolts, circle(58)];
    }
    case 'chaine': {
      const out: string[] = [];
      for (let i = -1; i < 6; i++) {
        const x = 40 + i * 180, y = 500, h = 95;
        out.push(`M${x} ${y - h} H${x + 180} A${h} ${h} 0 0 1 ${x + 180} ${y + h} H${x} A${h} ${h} 0 0 1 ${x} ${y - h} Z`);
        out.push(circle(48, x + 180, y), circle(22, x + 180, y));
      }
      return out;
    }
    case 'pneu': {
      const out = [circle(395), circle(330), circle(300), circle(60), circle(28)];
      const n = 30;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU, w = 0.06;
        out.push(`M${pt(395, a - w)} L${pt(462, a - w * 0.8)} L${pt(462, a + w * 0.8)} L${pt(395, a + w)}`);
      }
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * TAU;
        out.push(`M${pt(60, a)} L${pt(300, a + (i % 2 ? 0.35 : -0.35))}`);
      }
      return out;
    }
    case 'batterie':
      return [
        'M170 330 H830 V780 H170 Z',
        'M170 400 H830',
        'M270 330 V270 H370 V330', 'M630 330 V270 H730 V330',
        'M300 230 H340 M320 210 V250', 'M660 230 H700',
        'M260 480 H740 V700 H260 Z',
        'M290 510 H390 V670 H290 Z', 'M410 510 H510 V670 H410 Z', 'M530 510 H630 V670 H530 Z',
        'M680 560 L650 620 H690 L660 680',
      ];
    case 'goutte':
      return [
        'M500 140 C 500 140 250 450 250 620 A 250 250 0 0 0 750 620 C 750 450 500 140 500 140 Z',
        'M500 240 C 500 240 330 470 330 620 A 170 170 0 0 0 670 620 C 670 470 500 240 500 240 Z',
        'M300 690 H700', 'M320 740 H680', 'M360 790 H640',
      ];
    case 'manometre': {
      const cx = 500, cy = 520, out: string[] = [circle(330, cx, cy), circle(296, cx, cy)];
      for (let i = 0; i <= 20; i++) {
        const a = ((135 + i * 13.5) * Math.PI) / 180, r1 = i % 5 === 0 ? 228 : 252;
        out.push(`M${(cx + r1 * Math.cos(a)).toFixed(1)} ${(cy + r1 * Math.sin(a)).toFixed(1)} L${(cx + 280 * Math.cos(a)).toFixed(1)} ${(cy + 280 * Math.sin(a)).toFixed(1)}`);
      }
      const an = (300 * Math.PI) / 180;
      out.push(`M${cx} ${cy} L${(cx + 215 * Math.cos(an)).toFixed(1)} ${(cy + 215 * Math.sin(an)).toFixed(1)}`, circle(30, cx, cy));
      out.push('M465 850 V920 H535 V850', 'M480 920 V955 H520 V920');
      return out;
    }
    case 'filtre': {
      const e = (cy: number, rx: number, ry: number, half = false) =>
        half ? `M${500 - rx} ${cy} A${rx} ${ry} 0 0 0 ${500 + rx} ${cy}` : `M${500 - rx} ${cy} A${rx} ${ry} 0 1 0 ${500 + rx} ${cy} A${rx} ${ry} 0 1 0 ${500 - rx} ${cy}`;
      return [e(250, 260, 70), e(250, 120, 32), 'M240 250 V770', 'M760 250 V770', e(770, 260, 70, true), e(420, 260, 70, true), e(600, 260, 70, true)];
    }
    case 'disque': {
      let d = '';
      const n = 180;
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * TAU, r = 420 + 22 * Math.sin(a * 12);
        d += `${i === 0 ? 'M' : 'L'}${pt(r, a)} `;
      }
      const holes = Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * TAU;
        return circle(14, 500 + 335 * Math.cos(a), 500 + 335 * Math.sin(a));
      });
      const bolts = Array.from({ length: 5 }, (_, i) => {
        const a = (i / 5) * TAU - Math.PI / 2;
        return circle(18, 500 + 180 * Math.cos(a), 500 + 180 * Math.sin(a));
      });
      return [d + 'Z', circle(250), ...holes, circle(110), ...bolts];
    }
    case 'piston':
      return [
        'M280 270 Q500 200 720 270 V700 Q720 780 640 780 H360 Q280 780 280 700 Z',
        'M280 310 H720', 'M280 345 H720', 'M280 380 H720',
        circle(72, 500, 560), circle(42, 500, 560),
        'M300 700 Q300 640 360 640 M700 700 Q700 640 640 640',
      ];
    case 'cle': {
      const hex = Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * TAU;
        return `${i === 0 ? 'M' : 'L'}${(830 + 50 * Math.cos(a)).toFixed(1)} ${(500 + 50 * Math.sin(a)).toFixed(1)}`;
      }).join(' ') + ' Z';
      return [
        'M79.6 455 L150 455 L150 545 L79.6 545 A110 110 0 1 0 79.6 455 Z',
        'M286 470 H740', 'M286 530 H740',
        'M740 470 A95 95 0 1 1 740 530',
        hex,
      ];
    }
    case 'bougie':
      return [
        'M470 80 H530 V200 H470 Z', 'M430 200 H570 V420 H430 Z', 'M440 250 H560', 'M440 300 H560', 'M440 350 H560',
        'M400 420 H600 L620 470 L600 520 H400 L380 470 Z', 'M440 520 H560 V700 H440 Z',
        'M440 560 L560 590 M440 610 L560 640 M440 660 L560 690', 'M490 700 V800 H510 V700', 'M500 800 V840 H560',
      ];
  }
}

/** Dessin d'une pièce, tracé progressivement (progress 0 → 1), rotation optionnelle en degrés. */
export const PieceDrawing: React.FC<{
  piece: Piece; size: number; progress?: number; rotate?: number; stroke?: number; color?: string; gradient?: string[]; style?: React.CSSProperties;
}> = ({ piece, size, progress = 1, rotate = 0, stroke = 5, color = C.orange, gradient, style }) => {
  const list = paths(piece);
  const gid = `g-${piece}-${(gradient ?? []).join('').replace(/#/g, '')}`;
  return (
    <svg width={size} height={size} viewBox="0 0 1000 1000" style={{ overflow: 'visible', ...style }}>
      {gradient ? (
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1000" y2="1000" gradientUnits="userSpaceOnUse">
            {gradient.map((c, i) => <stop key={i} offset={i / (gradient.length - 1)} stopColor={c} />)}
          </linearGradient>
        </defs>
      ) : null}
      <g transform={`rotate(${rotate + (BASE_ROT[piece] ?? 0)} 500 500)`} fill="none" stroke={gradient ? `url(#${gid})` : color} strokeWidth={stroke} strokeLinejoin="round" strokeLinecap="round">
        {list.map((d, i) => {
          const local = Math.min(1, Math.max(0, progress * (1 + list.length * 0.08) - i * 0.08));
          return <path key={i} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - local} />;
        })}
      </g>
    </svg>
  );
};

/** Zone dessinée d'une pièce (coordonnées 0-1000), pour la cadrer. */
export const pieceBox = (p: Piece) => BBOX[p];

/** Quadrillage de plan, très discret. */
export const Grid: React.FC<{ step: number }> = ({ step }) => (
  <AbsoluteFill
    style={{
      backgroundImage: `linear-gradient(rgba(242,239,234,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(242,239,234,0.05) 1px, transparent 1px)`,
      backgroundSize: `${step}px ${step}px`,
    }}
  />
);

/** Ligne de cote horizontale avec traits d'extrémité et étiquette. */
export const Cote: React.FC<{ w: number; label: string; u: number; progress?: number }> = ({ w, label, u, progress = 1 }) => (
  <div style={{ position: 'relative', width: w, opacity: progress }}>
    <div style={{ position: 'relative', height: 28 * u }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 14 * u, height: 2 * u, background: C.grey, transform: `scaleX(${progress})`, transformOrigin: 'left' }} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: 2 * u, height: 28 * u, background: C.grey }} />
      <div style={{ position: 'absolute', right: 0, top: 0, width: 2 * u, height: 28 * u, background: C.grey }} />
    </div>
    <div style={{ fontFamily: mono, fontSize: 22 * u, letterSpacing: 2 * u, color: C.grey, textAlign: 'center', marginTop: 10 * u, whiteSpace: 'nowrap' }}>{label}</div>
  </div>
);

const MonoLabel: React.FC<{ children: React.ReactNode; size: number; color?: string; chip?: boolean }> = ({ children, size, color = C.orange, chip }) => (
  <div style={{ fontFamily: mono, fontWeight: 600, fontSize: size, letterSpacing: size * 0.12, color, textTransform: 'uppercase', whiteSpace: 'nowrap', ...(chip ? { background: C.black, padding: `${size * 0.3}px ${size * 0.5}px`, margin: `${-size * 0.3}px ${-size * 0.5}px` } : {}) }}>{children}</div>
);

const LogoVector: React.FC<{ width: number }> = ({ width }) => <Img src={staticFile('logo-vectoriel.svg')} style={{ width, height: 'auto' }} />;

export type TechStillProps = {
  numero: string;
  rubrique: string;
  titre: string;
  sousTitre?: string;
  piece: Piece;
  cote?: string;
  cta?: string;
};

/** Visuel fixe « plan technique » : posts carrés, portraits, stories. */
export const TechStill: React.FC<TechStillProps> = ({ numero, rubrique, titre, sousTitre, piece, cote = 'VALEUR CONSTRUCTEUR', cta }) => {
  const { width, height } = useVideoConfig();
  const u = width / 1080;
  const tall = height / width > 1.5;
  const square = Math.abs(height - width) < 10;
  const round = piece === 'pignon' || piece === 'pneu';
  const pad = 80 * u;
  // Placement du dessin : grandes pièces rondes coupées par le bord droit ; les autres ajustées dans la zone libre
  // au-dessus du bloc titre (pour ne jamais passer sous le texte). En carré : filigrane centré.
  const place = (() => {
    if (square) { const size = 900 * u; return { size, left: (width - size) / 2, top: (height - size) / 2 - 60 * u }; }
    if (round) { const size = (tall ? 1150 : 980) * u; return { size, left: width - size * 0.7, top: tall ? 200 * u : -size * 0.12 }; }
    const [x0, y0, x1, y1] = BBOX[piece];
    const area = { x: pad, y: 150 * u, w: width - 2 * pad, h: (tall ? 820 : 440) * u };
    const size = Math.min(area.w / ((x1 - x0) / 1000), area.h / ((y1 - y0) / 1000), (tall ? 1150 : 980) * u);
    const left = area.x + (area.w - ((x1 - x0) / 1000) * size) / 2 - (x0 / 1000) * size;
    const top = area.y + (area.h - ((y1 - y0) / 1000) * size) / 2 - (y0 / 1000) * size;
    return { size, left, top };
  })();
  const titleSize = (titre.length > 30 ? 112 : titre.length > 18 ? 132 : 156) * u;
  return (
    <AbsoluteFill style={{ background: C.black }}>
      <Grid step={54 * u} />
      <PieceDrawing piece={piece} size={place.size} stroke={square ? 4 : 5} style={{ position: 'absolute', left: place.left, top: place.top, opacity: square ? 0.32 : 0.95 }} />
      <Texture />
      <AbsoluteFill style={{ padding: pad, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <MonoLabel size={24 * u} chip>{`N°${numero} — ${rubrique}`}</MonoLabel>
          <MonoLabel size={20 * u} color={C.grey} chip>{COORDS}</MonoLabel>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30 * u }}>
          {square ? null : <Cote w={Math.max(420, cote.length * 17 + 60) * u} u={u} label={cote} />}
          {square ? null : <div style={{ height: 20 * u }} />}
          <div style={{ width: 120 * u, height: 6 * u, background: C.orange }} />
          <Display size={titleSize} color={C.offwhite} style={{ maxWidth: 900 * u, position: 'relative' }}>{titre}</Display>
          {sousTitre ? <div style={{ fontFamily: F.body, fontSize: 36 * u, lineHeight: 1.35, color: '#BDB9B2', maxWidth: 820 * u }}>{sousTitre}</div> : null}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 24 * u }}>
            <MonoLabel size={20 * u} color={C.grey}>{cta ?? 'Ride Factory — Mons'}</MonoLabel>
            <LogoVector width={230 * u} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export type TechReelProps = {
  rubrique: string;
  scenes: { titre: string; texte?: string; piece: Piece }[];
  sceneFrames: number;
  tagline: string;
  cta: string;
};

const Scene: React.FC<{ i: number; total: number; rubrique: string; titre: string; texte?: string; piece: Piece; dur: number }> = ({ i, total, rubrique, titre, texte, piece, dur }) => {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const draw = interpolate(f, [0, dur * 0.55], [0, 1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const spin = piece === 'pignon' || piece === 'pneu' ? interpolate(f, [0, dur], [0, 40]) : 0;
  const drift = interpolate(f, [0, dur], [0, -30 * u]);
  const fade = interpolate(f, [dur - 8, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const size = 1000 * u;
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <PieceDrawing piece={piece} size={size} progress={draw} rotate={spin} stroke={5} style={{ position: 'absolute', left: (width - size) / 2, top: 330 * u + drift }} />
      <AbsoluteFill style={{ padding: 80 * u, justifyContent: 'flex-end', paddingBottom: 300 * u }}>
        <Reveal start={10}>
          <MonoLabel size={26 * u}>{`${String(i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')} — ${rubrique}`}</MonoLabel>
        </Reveal>
        <div style={{ height: 24 * u }} />
        <Reveal start={16} dur={16}>
          <Display size={190 * u}>{titre}</Display>
        </Reveal>
        {texte ? (
          <Reveal start={26}>
            <div style={{ fontFamily: F.body, fontSize: 40 * u, lineHeight: 1.35, color: '#BDB9B2', marginTop: 24 * u, maxWidth: 860 * u }}>{texte}</div>
          </Reveal>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Outro: React.FC<{ tagline: string; cta: string }> = ({ tagline, cta }) => {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const s = interpolate(f, [0, 18], [0.92, 1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.4)) });
  const o = interpolate(f, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 48 * u, opacity: o }}>
      <div style={{ transform: `scale(${s})` }}>
        <LogoVector width={760 * u} />
      </div>
      <Reveal start={12}>
        <div style={{ fontFamily: F.body, fontWeight: 500, fontSize: 44 * u, color: C.offwhite, textAlign: 'center' }}>{tagline}</div>
      </Reveal>
      <Reveal start={20}>
        <div style={{ background: C.orange, color: C.black, fontFamily: F.display, fontWeight: 800, fontSize: 56 * u, padding: `${14 * u}px ${34 * u}px`, textTransform: 'uppercase' }}>{cta}</div>
      </Reveal>
      <Reveal start={26}>
        <MonoLabel size={24 * u} color={C.grey}>{`Petite Rue des Prés 1 — Mons · ${COORDS}`}</MonoLabel>
      </Reveal>
    </AbsoluteFill>
  );
};

/** Reel vertical : une pièce se dessine à chaque étape, puis logo et appel à l'action. */
export const TechReel: React.FC<TechReelProps> = ({ rubrique, scenes, sceneFrames, tagline, cta }) => {
  const { width } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: C.black }}>
      <Grid step={54 * (width / 1080)} />
      {scenes.map((s, i) => (
        <Sequence key={i} from={i * sceneFrames} durationInFrames={sceneFrames}>
          <Scene i={i} total={scenes.length} rubrique={rubrique} dur={sceneFrames} {...s} />
        </Sequence>
      ))}
      <Sequence from={scenes.length * sceneFrames}>
        <Outro tagline={tagline} cta={cta} />
      </Sequence>
      <Texture />
    </AbsoluteFill>
  );
};
