import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { C, F } from './theme';
import { Display, Kicker, Logo, Slashes, Texture } from './parts';

export type StillProps = {
  kicker: string;
  titre: string;
  sousTitre?: string;
  theme?: 'dark' | 'light';
  index?: number;
  total?: number;
  footer?: string;
};

/** Visuel typographique réutilisable : posts carrés, portraits, stories, slides de carrousel, bannières. */
export const TypoStill: React.FC<StillProps> = ({ kicker, titre, sousTitre, theme = 'dark', index, total, footer = 'RIDE FACTORY — MONS' }) => {
  const { width, height } = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  const wide = width / height > 1.4;
  const bg = theme === 'dark' ? C.black : C.offwhite;
  const fg = theme === 'dark' ? C.offwhite : C.black;
  const pad = 96 * u;
  const titleSize = (wide ? 150 : titre.length > 32 ? 118 : titre.length > 20 ? 138 : 160) * u;
  return (
    <AbsoluteFill style={{ background: bg, padding: pad, justifyContent: 'space-between' }}>
      {theme === 'dark' && <Texture />}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Kicker size={26 * u}>{kicker}</Kicker>
        {index !== undefined && total !== undefined ? (
          <div style={{ fontFamily: F.body, fontSize: 24 * u, color: C.grey, letterSpacing: 4 * u }}>
            {String(index).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </div>
        ) : (
          <Slashes size={64 * u} />
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 36 * u, maxWidth: wide ? '70%' : '100%' }}>
        <div style={{ width: 120 * u, height: 6 * u, background: C.orange }} />
        <Display size={titleSize} color={fg}>{titre}</Display>
        {sousTitre ? (
          <div style={{ fontFamily: F.body, fontSize: 38 * u, lineHeight: 1.35, color: theme === 'dark' ? '#BDB9B2' : '#4A4845', maxWidth: 820 * u }}>{sousTitre}</div>
        ) : null}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 22 * u, letterSpacing: 5 * u, color: C.grey }}>{footer}</div>
        {theme === 'dark' ? <Logo width={150 * u} style={{ margin: -40 * u }} /> : <Slashes size={56 * u} />}
      </div>
    </AbsoluteFill>
  );
};

/** Modèle avant / après : deux zones photo à remplir avec de vraies photos d'atelier. */
export const BeforeAfter: React.FC<{ titre: string; avant?: string; apres?: string }> = ({ titre, avant, apres }) => {
  const { width } = useVideoConfig();
  const u = width / 1080;
  const zone = (label: string, src?: string) => (
    <div style={{ flex: 1, position: 'relative', background: C.anthracite, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      {src ? <img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ fontFamily: F.body, color: C.grey, fontSize: 26 * u }}>Photo réelle à insérer</div>}
      <div style={{ position: 'absolute', top: 32 * u, left: 32 * u, background: label === 'APRÈS' ? C.orange : C.black, color: C.offwhite, fontFamily: F.display, fontWeight: 800, fontSize: 40 * u, padding: `${6 * u}px ${18 * u}px` }}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: C.black, flexDirection: 'column' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 * u }}>
        {zone('AVANT', avant)}
        {zone('APRÈS', apres)}
      </div>
      <div style={{ padding: `${40 * u}px ${64 * u}px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Display size={64 * u}>{titre}</Display>
        <Slashes size={56 * u} />
      </div>
    </AbsoluteFill>
  );
};
