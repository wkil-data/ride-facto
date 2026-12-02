import React from 'react';
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig, OffthreadVideo } from 'remotion';
import { C, F } from './theme';
import { Display, Kicker, Logo, Reveal, Rule, Slashes, Texture } from './parts';

const ease = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const, easing: Easing.out(Easing.cubic) };

/** Fin commune : logo + accroche + adresse. */
const EndCard: React.FC<{ tagline: string; u: number }> = ({ tagline, u }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 12], [0, 1], ease);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: o, gap: 24 * u }}>
      <Logo width={620 * u} style={{ margin: -150 * u }} />
      <div style={{ fontFamily: F.body, fontSize: 34 * u, color: C.offwhite, letterSpacing: 2 * u }}>{tagline}</div>
      <div style={{ fontFamily: F.body, fontSize: 24 * u, color: C.grey, letterSpacing: 6 * u, marginTop: 12 * u }}>MONS · RIDE-FACTORY.BE</div>
    </AbsoluteFill>
  );
};

/* ---------- Vidéo 1 — Brand Reveal (8 s) ---------- */
export const BrandReveal: React.FC<{ tagline: string }> = ({ tagline }) => {
  const f = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  const slashP = interpolate(f, [6, 40], [0, 1], ease);
  const slashOut = interpolate(f, [100, 116], [1, 0], ease);
  const logoO = interpolate(f, [104, 130], [0, 1], ease);
  const logoS = interpolate(f, [104, 200], [1.04, 1], ease);
  return (
    <AbsoluteFill style={{ background: C.black }}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: slashOut }}>
        <div style={{ transform: `scale(${2.4})` }}><Slashes size={200 * u} progress={slashP} /></div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 6 * u, opacity: slashOut }}>
        <div style={{ marginTop: 520 * u, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 * u }}>
          <Reveal start={44}><Display size={110 * u}>RIDE</Display></Reveal>
          <Reveal start={52}><Display size={110 * u}>FACTORY</Display></Reveal>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: logoO }}>
        <div style={{ transform: `scale(${logoS})`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Logo width={760 * u} style={{ margin: -190 * u }} />
          <Reveal start={150} style={{ marginTop: 40 * u }}>
            <div style={{ fontFamily: F.body, fontWeight: 500, fontSize: 40 * u, color: C.offwhite, letterSpacing: 1 * u }}>{tagline}</div>
          </Reveal>
          <div style={{ marginTop: 28 * u }}><Rule start={165} width={140 * u} /></div>
        </div>
      </AbsoluteFill>
      <Texture />
      <div style={{ display: 'none' }}>{fps}</div>
    </AbsoluteFill>
  );
};

/* ---------- Séquence de mots (Vidéos 2, 3, 4) ---------- */
type Beat = { kicker?: string; text: string; accent?: boolean };

export const WordSequence: React.FC<{ beats: Beat[]; beatFrames: number; tagline: string; clips?: string[]; contours?: boolean }> = ({ beats, beatFrames, tagline, clips = [], contours }) => {
  const { width, height } = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  const endStart = beats.length * beatFrames;
  return (
    <AbsoluteFill style={{ background: C.black }}>
      {contours && <Contours />}
      {beats.map((b, i) => (
        <Sequence key={i} from={i * beatFrames} durationInFrames={beatFrames}>
          {clips[i] ? (
            <AbsoluteFill style={{ opacity: 0.55 }}>
              <OffthreadVideo src={clips[i]} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </AbsoluteFill>
          ) : null}
          <BeatCard beat={b} u={u} dur={beatFrames} />
        </Sequence>
      ))}
      <Sequence from={endStart}>
        <EndCard tagline={tagline} u={u} />
      </Sequence>
      <Texture />
    </AbsoluteFill>
  );
};

const BeatCard: React.FC<{ beat: Beat; u: number; dur: number }> = ({ beat, u, dur }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [dur - 8, dur], [1, 0], ease);
  return (
    <AbsoluteFill style={{ justifyContent: 'center', padding: 110 * u, opacity: out }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 * u }}>
        {beat.kicker ? <Reveal start={0}><Kicker size={28 * u}>{beat.kicker}</Kicker></Reveal> : null}
        <Reveal start={3}>
          <Display size={(beat.text.length > 14 ? 132 : 170) * u} color={beat.accent ? C.orange : C.offwhite}>{beat.text}</Display>
        </Reveal>
        <Rule start={8} width={160 * u} dur={14} />
      </div>
    </AbsoluteFill>
  );
};

/** Lignes de niveau topographiques, très discrètes (univers aventure). */
const Contours: React.FC = () => {
  const f = useCurrentFrame();
  const shift = f * 0.4;
  return (
    <AbsoluteFill style={{ opacity: 0.16 }}>
      <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 14 }).map((_, i) => {
          const r = 60 + i * 55;
          const d = `M ${500 - r} 500 C ${500 - r} ${500 - r * 0.8 + Math.sin((i + shift / 40) * 0.9) * 30}, ${500 + r} ${500 - r * 0.9}, ${500 + r} 500 S ${500 - r * 0.7} ${500 + r * 1.05}, ${500 - r} 500 Z`;
          return <path key={i} d={d} fill="none" stroke={i % 4 === 0 ? C.orange : C.offwhite} strokeWidth={i % 4 === 0 ? 1.6 : 1} transform={`translate(${Math.sin(i) * 40} ${shift % 20})`} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- Vidéo 5 — Precision (10 s) : dessin technique ---------- */
export const Precision: React.FC<{ tagline: string }> = ({ tagline }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  const draw = interpolate(f, [0, 150], [0, 1], ease);
  const explode = interpolate(f, [70, 150], [0, 1], ease);
  const fade = interpolate(f, [195, 215], [1, 0], ease);
  const L = 2400;
  const stroke = { fill: 'none', stroke: C.offwhite, strokeWidth: 2.2, strokeDasharray: L, strokeDashoffset: L * (1 - draw) } as const;
  const parts = [
    { y: -1, el: <ellipse cx="0" cy="0" rx="150" ry="40" {...stroke} /> },
    { y: 0, el: <g><rect x="-150" y="-60" width="300" height="160" {...stroke} /><line x1="-150" y1="-20" x2="150" y2="-20" {...stroke} /><line x1="-150" y1="0" x2="150" y2="0" {...stroke} /><line x1="-150" y1="20" x2="150" y2="20" {...stroke} /></g> },
    { y: 1, el: <g><circle cx="0" cy="0" r="34" {...stroke} /><line x1="-120" y1="0" x2="-34" y2="0" {...stroke} /><line x1="34" y1="0" x2="120" y2="0" {...stroke} /></g> },
    { y: 2, el: <g><path d="M -40 -30 L 40 -30 L 70 170 L -70 170 Z" {...stroke} /><circle cx="0" cy="200" r="70" {...stroke} /><circle cx="0" cy="200" r="22" {...stroke} /></g> },
  ];
  return (
    <AbsoluteFill style={{ background: C.black }}>
      <AbsoluteFill style={{ opacity: 0.08 }}>
        <svg width="100%" height="100%">
          <defs><pattern id="g" width={40 * u} height={40 * u} patternUnits="userSpaceOnUse"><path d={`M ${40 * u} 0 L 0 0 0 ${40 * u}`} fill="none" stroke={C.offwhite} strokeWidth="1" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#g)" />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: fade }}>
        <svg width={900 * u} height={1300 * u} viewBox="-450 -560 900 1300">
          <line x1="0" y1="-540" x2="0" y2="720" stroke={C.orange} strokeWidth="1.5" strokeDasharray="14 10" opacity={draw} />
          {parts.map((p, i) => (
            <g key={i} transform={`translate(0 ${p.y * 110 + (p.y - 0.5) * explode * 110})`}>{p.el}</g>
          ))}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} opacity={interpolate(f, [120 + i * 6, 135 + i * 6], [0, 1], ease)}>
              <line x1="160" y1={-110 + i * 135 + (i - 1.5) * 60} x2="300" y2={-110 + i * 135 + (i - 1.5) * 60} stroke={C.orange} strokeWidth="1.5" />
              <text x="310" y={-102 + i * 135 + (i - 1.5) * 60} fill={C.grey} fontFamily={F.body} fontSize="22">{['01', '02', '03', '04'][i]}</text>
            </g>
          ))}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: 'flex-end', padding: 110 * u, opacity: fade }}>
        <Reveal start={150}><Display size={120 * u}>Chaque détail</Display></Reveal>
        <Reveal start={158}><Display size={120 * u} color={C.orange}>compte.</Display></Reveal>
      </AbsoluteFill>
      <Sequence from={210}><EndCard tagline={tagline} u={u} /></Sequence>
      <Texture />
    </AbsoluteFill>
  );
};
