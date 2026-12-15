/**
 * Posts Instagram « charte du site » (refonte off-road du 2026-12-04) :
 * police Inter (celle du site hors appareils Apple), titres gras serrés, mots forts en dégradé chaud,
 * carte d'illustration, halos et courbes de niveau. Uniquement des illustrations au trait : aucune photo,
 * aucune image générée, aucun logo de marque tiers.
 * Dans `titre`, les mots entre astérisques (*…*) passent en dégradé.
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile, useVideoConfig } from 'remotion';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';
import { PieceDrawing, pieceBox, type Piece } from './Technical';

export const inter = loadInter('normal', { weights: ['500', '600', '700', '800'], subsets: ['latin', 'latin-ext'] }).fontFamily;
export const mono = loadMono('normal', { weights: ['500', '600'], subsets: ['latin'] }).fontFamily;

const T = {
  clair: {
    fond: '#F5F5F7', carte: '#FFFFFF', texte: '#1D1D1F', second: '#636366', accent: '#C2410C', trait: '#1D1D1F',
    degrade: ['#EA580C', '#DC2626', '#E11D48'], halo: 0.22, logo: 'logo-sombre.svg',
    ombre: '0 40px 80px -40px rgba(29,29,31,0.35)', bord: 'rgba(0,0,0,0.05)',
  },
  sombre: {
    fond: '#000000', carte: '#111113', texte: '#F5F5F7', second: '#A1A1A6', accent: '#FF5A00', trait: '#FFFFFF',
    degrade: ['#FFB020', '#FF5A00', '#F43F5E'], halo: 0.3, logo: 'logo-vectoriel.svg',
    ombre: '0 40px 80px -40px rgba(255,90,0,0.25)', bord: 'rgba(255,255,255,0.08)',
  },
} as const;

const Halo: React.FC<{ couleur: string; x: string; y: string; taille: number; opacite: number }> = ({ couleur, x, y, taille, opacite }) => (
  <div
    style={{
      position: 'absolute', left: x, top: y, width: taille, height: taille, transform: 'translate(-50%, -50%)',
      background: `radial-gradient(circle, ${couleur} 0%, transparent 65%)`, opacity: opacite,
    }}
  />
);

/** Titre : segments *entre astérisques* en dégradé. */
export const Titre: React.FC<{ texte: string; taille: number; couleur: string; degrade: readonly string[] }> = ({ texte, taille, couleur, degrade }) => {
  // « | » force un retour à la ligne.
  const parts = texte.split(/(\*[^*]+\*|\|)/g).filter(Boolean);
  return (
    <div style={{ fontFamily: inter, fontWeight: 700, fontSize: taille, lineHeight: 1.02, letterSpacing: '-0.045em', color: couleur, textWrap: 'balance' }}>
      {parts.map((p, i) =>
        p === '|' ? (
          <br key={i} />
        ) : p.startsWith('*') ? (
          <span
            key={i}
            style={{
              backgroundImage: `linear-gradient(100deg, ${degrade[0]} 0%, ${degrade[1]} 50%, ${degrade[2]} 100%)`,
              WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', paddingBottom: '0.06em',
            }}
          >
            {p.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </div>
  );
};

export type SitePostProps = {
  numero: string;
  rubrique: string;
  titre: string;
  sousTitre?: string;
  piece: Piece;
  theme?: 'clair' | 'sombre';
};

/**
 * Version épurée (2026-12-15, demande du gérant : « plus design, plus épuré, moins chargé ») :
 * fond clair uni, pièce au trait fin sans carte ni cadre, un seul halo très léger, pas de courbes de niveau,
 * pas d’étiquette ni de coordonnées.
 */
export const SitePost: React.FC<SitePostProps> = ({ numero, rubrique, titre, sousTitre, piece, theme = 'clair' }) => {
  const { width, height } = useVideoConfig();
  const u = width / 1080;
  const t = T[theme];
  const pad = 96 * u;
  const ligneMax = Math.max(...titre.replace(/\*/g, '').split('|').map((l) => l.trim().length));
  const taille = Math.max(72, Math.min(104, (width - 2 * pad) / u / (ligneMax * 0.52))) * u;

  // Zone de l'illustration : centrée, avec beaucoup d'air autour.
  const zone = { x: pad, y: 210 * u, w: width - 2 * pad, h: (height > width ? 500 : 340) * u };
  const [x0, y0, x1, y1] = pieceBox(piece);
  const size = Math.min((zone.w * 0.72) / ((x1 - x0) / 1000), zone.h / ((y1 - y0) / 1000));
  const left = zone.x + (zone.w - ((x1 - x0) / 1000) * size) / 2 - (x0 / 1000) * size;
  const top = zone.y + (zone.h - ((y1 - y0) / 1000) * size) / 2 - (y0 / 1000) * size;
  // Trait d'environ 3 px quelle que soit la taille de la pièce.
  const trait = (3.2 * u * 1000) / size;

  return (
    <AbsoluteFill style={{ background: t.fond, overflow: 'hidden' }}>
      <Halo couleur="#FF5A00" x="50%" y={`${((zone.y + zone.h / 2) / height) * 100}%`} taille={900 * u} opacite={0.09} />

      {/* En-tête */}
      <div style={{ position: 'absolute', left: pad, top: 92 * u, fontFamily: mono, fontWeight: 500, fontSize: 21 * u, letterSpacing: '0.18em', textTransform: 'uppercase', color: t.second }}>
        <span style={{ color: t.accent }}>{numero}</span>
        <span style={{ margin: `0 ${14 * u}px`, opacity: 0.4 }}>/</span>
        {rubrique}
      </div>

      <PieceDrawing piece={piece} size={size} stroke={trait} gradient={[...t.degrade]} style={{ position: 'absolute', left, top }} />

      {/* Texte */}
      <div style={{ position: 'absolute', left: pad, right: pad, bottom: 250 * u, display: 'flex', flexDirection: 'column', gap: 28 * u }}>
        <Titre texte={titre} taille={taille} couleur={t.texte} degrade={t.degrade} />
        {sousTitre ? (
          <div style={{ fontFamily: inter, fontWeight: 400, fontSize: 31 * u, lineHeight: 1.4, letterSpacing: '-0.01em', color: t.second, maxWidth: 820 * u }}>{sousTitre}</div>
        ) : null}
      </div>

      {/* Pied : filet fin, logo, site */}
      <div style={{ position: 'absolute', left: pad, right: pad, bottom: 150 * u, height: 1.5 * u, background: t.texte, opacity: 0.08 }} />
      <div style={{ position: 'absolute', left: pad, right: pad, bottom: 76 * u, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Img src={staticFile(t.logo)} style={{ width: 168 * u, height: 'auto' }} />
        <span style={{ fontFamily: inter, fontWeight: 500, fontSize: 24 * u, letterSpacing: '-0.01em', color: t.second }}>ride-factory.be</span>
      </div>
    </AbsoluteFill>
  );
};
