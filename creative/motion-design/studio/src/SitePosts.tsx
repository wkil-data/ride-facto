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

const inter = loadInter('normal', { weights: ['500', '600', '700', '800'], subsets: ['latin', 'latin-ext'] }).fontFamily;
const mono = loadMono('normal', { weights: ['500', '600'], subsets: ['latin'] }).fontFamily;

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

/** Courbes de niveau, même calcul que le site (src/components/Ambiance.tsx). */
function courbes(cx: number, cy: number, n: number, pas: number, graine: number) {
  const out: string[] = [];
  for (let k = 1; k <= n; k++) {
    const r = k * pas, pts: string[] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const b = 1 + 0.16 * Math.sin(3 * a + graine + k * 0.35) + 0.09 * Math.sin(5 * a - graine * 2 + k * 0.2) + 0.05 * Math.cos(7 * a + k);
      pts.push(`${(cx + Math.cos(a) * r * b * 1.35).toFixed(1)},${(cy + Math.sin(a) * r * b).toFixed(1)}`);
    }
    out.push(`M${pts.join('L')}Z`);
  }
  return out;
}

const Relief: React.FC<{ ton: string; graine: number }> = ({ ton, graine }) => {
  const d = [...courbes(900, 260, 14, 40, graine), ...courbes(120, 1150, 10, 44, graine + 1.4)];
  return (
    <svg viewBox="0 0 1080 1350" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} fill="none">
      {d.map((p, i) => <path key={i} d={p} stroke={ton} strokeOpacity={0.05 + (i % 4) * 0.02} strokeWidth={1.4} />)}
    </svg>
  );
};

const Halo: React.FC<{ couleur: string; x: string; y: string; taille: number; opacite: number }> = ({ couleur, x, y, taille, opacite }) => (
  <div
    style={{
      position: 'absolute', left: x, top: y, width: taille, height: taille, transform: 'translate(-50%, -50%)',
      background: `radial-gradient(circle, ${couleur} 0%, transparent 65%)`, opacity: opacite,
    }}
  />
);

/** Titre : segments *entre astérisques* en dégradé. */
const Titre: React.FC<{ texte: string; taille: number; couleur: string; degrade: readonly string[] }> = ({ texte, taille, couleur, degrade }) => {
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
  etiquette?: string;
};

export const SitePost: React.FC<SitePostProps> = ({ numero, rubrique, titre, sousTitre, piece, theme = 'clair', etiquette }) => {
  const { width, height } = useVideoConfig();
  const u = width / 1080;
  const t = T[theme];
  const pad = 84 * u;
  // Taille du titre calculée sur sa plus longue ligne (lignes séparées par « | »), entre 80 et 128 px.
  const ligneMax = Math.max(...titre.replace(/\*/g, '').split('|').map((l) => l.trim().length));
  const taille = Math.max(80, Math.min(128, (width - 2 * 84 * u) / (ligneMax * 0.5))) * u;

  // Carte d'illustration et cadrage de la pièce dans la carte.
  const carte = { x: pad, y: 170 * u, w: width - 2 * pad, h: (height > width ? 560 : 400) * u };
  const [x0, y0, x1, y1] = pieceBox(piece);
  const marge = 56 * u;
  // Place réservée à l'étiquette en bas de la carte.
  const zone = { w: carte.w - 2 * marge, h: carte.h - 2 * marge - (etiquette ? 40 * u : 0) };
  const size = Math.min(zone.w / ((x1 - x0) / 1000), zone.h / ((y1 - y0) / 1000));
  const left = marge + (zone.w - ((x1 - x0) / 1000) * size) / 2 - (x0 / 1000) * size;
  const top = marge + (zone.h - ((y1 - y0) / 1000) * size) / 2 - (y0 / 1000) * size;
  const graine = Number(numero) * 0.9;

  return (
    <AbsoluteFill style={{ background: t.fond, overflow: 'hidden' }}>
      <Halo couleur="#FF5A00" x="8%" y="10%" taille={900 * u} opacite={t.halo} />
      <Halo couleur="#FFB020" x="95%" y="30%" taille={760 * u} opacite={t.halo * 0.8} />
      <Halo couleur="#F43F5E" x="40%" y="105%" taille={820 * u} opacite={t.halo * 0.6} />
      <Relief ton={t.trait} graine={graine} />

      {/* En-tête */}
      <div style={{ position: 'absolute', left: pad, right: pad, top: 80 * u, display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontWeight: 600, fontSize: 22 * u, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
        <span style={{ color: t.accent }}>{`N°${numero} · ${rubrique}`}</span>
        <span style={{ color: t.second }}>50.45°N 3.95°E</span>
      </div>

      {/* Carte d'illustration */}
      <div
        style={{
          position: 'absolute', left: carte.x, top: carte.y, width: carte.w, height: carte.h, borderRadius: 44 * u,
          background: t.carte, boxShadow: t.ombre, border: `${1.5 * u}px solid ${t.bord}`, overflow: 'hidden',
        }}
      >
        <PieceDrawing piece={piece} size={size} stroke={6} gradient={[...t.degrade]} style={{ position: 'absolute', left, top }} />
        {etiquette ? (
          <div style={{ position: 'absolute', left: 32 * u, bottom: 28 * u, fontFamily: mono, fontWeight: 500, fontSize: 19 * u, letterSpacing: '0.14em', color: t.second, textTransform: 'uppercase' }}>
            {etiquette}
          </div>
        ) : null}
      </div>

      {/* Texte */}
      <div style={{ position: 'absolute', left: pad, right: pad, top: carte.y + carte.h + 64 * u, display: 'flex', flexDirection: 'column', gap: 26 * u }}>
        <Titre texte={titre} taille={taille} couleur={t.texte} degrade={t.degrade} />
        {sousTitre ? (
          <div style={{ fontFamily: inter, fontWeight: 500, fontSize: 34 * u, lineHeight: 1.35, letterSpacing: '-0.01em', color: t.second, maxWidth: 860 * u }}>{sousTitre}</div>
        ) : null}
      </div>

      {/* Pied */}
      <div style={{ position: 'absolute', left: pad, right: pad, bottom: 72 * u, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Img src={staticFile(t.logo)} style={{ width: 210 * u, height: 'auto' }} />
        <span style={{ fontFamily: mono, fontWeight: 500, fontSize: 21 * u, letterSpacing: '0.12em', color: t.second, textTransform: 'uppercase' }}>ride-factory.be · Mons</span>
      </div>
    </AbsoluteFill>
  );
};
