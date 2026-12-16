/**
 * Visuel publicitaire photo (Meta Ads, 4:5) : photo d'ambiance plein cadre (Unsplash, licence libre, sans logo de marque
 * lisible), titre vendeur blanc avec mots forts en dégradé chaud, badge orange, logo Ride Factory.
 * Photo d'ambiance d'une discipline, jamais présentée comme l'atelier, l'équipe ou une réalisation.
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile, useVideoConfig } from 'remotion';
import { inter, mono, Titre } from './SitePosts';

export type PubPhotoProps = {
  photo: string; // chemin dans public/, ex. photos/unsplash-xxx.jpg
  cadrage?: string; // object-position CSS, ex. '50% 30%'
  badge: string;
  titre: string; // *mots en dégradé*, « | » = retour à la ligne
  sousTitre?: string;
};

const DEGRADE = ['#FFB020', '#FF5A00', '#F43F5E'] as const;

export const PubPhoto: React.FC<PubPhotoProps> = ({ photo, cadrage = '50% 50%', badge, titre, sousTitre }) => {
  const { width } = useVideoConfig();
  const u = width / 1080;
  const pad = 80 * u;
  const ligneMax = Math.max(...titre.replace(/\*/g, '').split('|').map((l) => l.trim().length));
  const taille = Math.max(76, Math.min(124, (width - 2 * pad) / u / (ligneMax * 0.55))) * u;

  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      <Img src={staticFile(photo)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: cadrage }} />
      {/* Lisibilité : voile sombre en haut (logo) et en bas (texte). */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.72) 66%, rgba(0,0,0,0.92) 100%)' }} />

      <div style={{ position: 'absolute', left: pad, right: pad, top: 70 * u, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Img src={staticFile('logo-vectoriel.svg')} style={{ width: 210 * u, height: 'auto' }} />
        <span style={{ fontFamily: mono, fontWeight: 600, fontSize: 22 * u, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.85)' }}>50.46°N 3.94°E</span>
      </div>

      <div style={{ position: 'absolute', left: pad, right: pad, bottom: 170 * u, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 30 * u }}>
        <span
          style={{
            fontFamily: inter, fontWeight: 800, fontSize: 27 * u, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#fff',
            background: 'linear-gradient(100deg, #FF5A00, #E11D48)', borderRadius: 999, padding: `${12 * u}px ${26 * u}px`,
          }}
        >
          {badge}
        </span>
        <div style={{ textShadow: '0 4px 30px rgba(0,0,0,0.35)' }}>
          <Titre texte={titre} taille={taille} couleur="#FFFFFF" degrade={DEGRADE} />
        </div>
        {sousTitre ? (
          <div style={{ fontFamily: inter, fontWeight: 500, fontSize: 34 * u, lineHeight: 1.35, letterSpacing: '-0.01em', color: 'rgba(255,255,255,0.88)', maxWidth: 900 * u }}>{sousTitre}</div>
        ) : null}
      </div>

      <div style={{ position: 'absolute', left: pad, right: pad, bottom: 96 * u, height: 1.5 * u, background: '#fff', opacity: 0.2 }} />
      <div style={{ position: 'absolute', left: pad, right: pad, bottom: 44 * u, display: 'flex', justifyContent: 'space-between', fontFamily: inter, fontWeight: 600, fontSize: 25 * u, color: 'rgba(255,255,255,0.85)' }}>
        <span>Petite Rue des Prés 1, Mons</span>
        <span>ride-factory.be</span>
      </div>
    </AbsoluteFill>
  );
};
