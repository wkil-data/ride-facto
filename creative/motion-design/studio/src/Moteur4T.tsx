/**
 * Réel « Le moteur 4 temps » (série motion design, 1080 × 1920, 18 s).
 * Coupe d'un monocylindre dessinée au trait, dans la charte des posts illustrés épurés.
 * La cinématique est réelle : bielle-manivelle, arbres à cames à demi-vitesse du vilebrequin, soupapes commandées par les cames.
 * Pas de musique intégrée : le son se choisit dans Instagram à la publication.
 */
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { inter, mono, Titre } from './SitePosts';

const C = { fond: '#F5F5F7', texte: '#1D1D1F', second: '#636366', accent: '#C2410C', degrade: ['#EA580C', '#DC2626', '#E11D48'] as const };

// Calendrier (images, 30 i/s)
const INTRO = 75; // dessin du moteur et titre
const TEMPS = 72; // durée d'un temps (2,4 s)
const CYCLE_FIN = INTRO + 4 * TEMPS; // 363
const RAPIDE = 72; // accélération
const OUTRO = CYCLE_FIN + RAPIDE; // 435
export const MOTEUR4T_DUREE = 540;

// Géométrie (coordonnées du dessin)
const CX = 540, CY = 1120; // axe du vilebrequin
const R = 110, L = 300; // rayon de manivelle, longueur de bielle
const PISTON_H = 130, AXE = 60; // hauteur du piston, position de l'axe sous la tête
const TOIT = 600; // toit de la chambre de combustion
const ALESAGE = [390, 690] as const;
const SOUPAPES = { adm: 450, ech: 630 } as const;
const CAME_Y = 250;

const rad = (d: number) => (d * Math.PI) / 180;
const norm180 = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;

/** Angle du vilebrequin (degrés, 0 = point mort haut) selon l'image. */
function angle(f: number) {
  if (f < INTRO) return 0;
  if (f < CYCLE_FIN) return (720 * (f - INTRO)) / (4 * TEMPS);
  const t = f - CYCLE_FIN, v0 = 720 / (4 * TEMPS), a = (40 - v0) / RAPIDE;
  if (t < RAPIDE) return 720 + v0 * t + 0.5 * a * t * t;
  const fin = 720 + v0 * RAPIDE + 0.5 * a * RAPIDE * RAPIDE;
  return fin + 40 * (t - RAPIDE);
}

/** Rayon de la came selon l'écart à la direction du bossage. */
const rayonCame = (phi: number) => {
  const p = norm180(phi);
  return Math.abs(p) < 55 ? 30 + 40 * Math.cos(rad((p * 90) / 55)) ** 2 : 30;
};

function came(cx: number, psi: number) {
  let d = '';
  for (let i = 0; i <= 72; i++) {
    const a = i * 5, r = rayonCame(a - psi);
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(rad(a))).toFixed(1)} ${(CAME_Y + r * Math.sin(rad(a))).toFixed(1)} `;
  }
  return d + 'Z';
}

function ressort(cx: number, y1: number, y2: number) {
  const n = 9, h = (y2 - y1) / n;
  let d = `M${cx - 22} ${y1}`;
  for (let i = 0; i < n; i++) d += ` L${cx + (i % 2 ? -22 : 22)} ${(y1 + (i + 1) * h).toFixed(1)}`;
  return d;
}

const ETAPES = [
  { nom: 'Admission', texte: 'Le piston descend, la soupape d’admission s’ouvre : le mélange air-essence entre.' },
  { nom: 'Compression', texte: 'Soupapes fermées, le piston remonte et comprime le mélange.' },
  { nom: 'Combustion', texte: 'La bougie allume le mélange. L’explosion repousse le piston : c’est le temps moteur.' },
  { nom: 'Échappement', texte: 'La soupape d’échappement s’ouvre, le piston remonte et chasse les gaz brûlés.' },
];

// Lignes fixes du moteur
const FIXE = [
  // culasse
  'M320 420 V200 Q320 160 360 160 H720 Q760 160 760 200 V420',
  'M760 480 V600 H715', 'M365 600 H320 V480',
  // toit de chambre et sièges de soupapes
  'M388 600 H412', 'M488 600 H592', 'M668 600 H692',
  // conduits d'admission (à gauche) et d'échappement (à droite)
  'M412 600 Q412 500 320 480', 'M488 600 Q488 450 320 420',
  'M592 600 Q592 450 760 420', 'M668 600 Q668 500 760 480',
  // appuis de ressorts
  `M${SOUPAPES.adm - 30} 430 H${SOUPAPES.adm + 30}`, `M${SOUPAPES.ech - 30} 430 H${SOUPAPES.ech + 30}`,
  // cylindre (chemise et paroi)
  'M388 600 V1000', 'M692 600 V1000', 'M365 600 V1000', 'M715 600 V1000',
  // carter
  `M365 1000 V${CY} A175 175 0 0 0 715 ${CY} V1000`,
  // bougie
  'M528 600 V560 H552 V600', 'M517 560 V520 H563 V560', 'M525 520 V360 H555 V520', 'M533 360 V340 H547 V360',
];

export const Moteur4T: React.FC = () => {
  const f = useCurrentFrame();
  const th = angle(f);
  const m = ((th % 720) + 720) % 720;
  const cyclique = f >= INTRO;

  // Bielle-manivelle
  const mx = CX + R * Math.sin(rad(th)), my = CY - R * Math.cos(rad(th));
  const axeY = CY - (R * Math.cos(rad(th)) + Math.sqrt(L * L - (R * Math.sin(rad(th))) ** 2));
  const haut = axeY - AXE;

  // Cames (demi-vitesse) et levée des soupapes
  const psiAdm = th / 2 + 45, psiEch = th / 2 + 135;
  const leveeAdm = rayonCame(90 - psiAdm) - 30, leveeEch = rayonCame(90 - psiEch) - 30;

  // Gaz dans le cylindre
  let gaz = 'rgba(255,90,0,0)';
  if (cyclique) {
    if (m < 180) gaz = `rgba(255,90,0,${0.06 + 0.1 * (m / 180)})`;
    else if (m < 360) gaz = `rgba(255,90,0,${0.16 + 0.16 * ((m - 180) / 180)})`;
    else if (m < 540) {
      const k = Math.exp(-(m - 360) / 130);
      gaz = `rgba(${Math.round(255 - 113 * (1 - k))},${Math.round(90 + 52 * (1 - k))},${Math.round(147 * (1 - k))},${0.18 + 0.5 * k})`;
    } else gaz = `rgba(142,142,147,${0.2 * (1 - (m - 540) / 180)})`;
  }
  const etincelle = cyclique && f < OUTRO && m > 352 && m < 376;
  const flamme = cyclique && m >= 356 && m < 470 ? Math.exp(-(m - 356) / 40) : 0;

  // Apparition du dessin, puis fondu à la fin
  const trace = interpolate(f, [0, 48], [0, 1], { extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const mobiles = interpolate(f, [30, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sortie = interpolate(f, [OUTRO, OUTRO + 18], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const traitFixe = { fill: 'none', stroke: C.texte, strokeOpacity: 0.5, strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const traitMobile = { fill: '#FFFFFF', stroke: 'url(#deg)', strokeWidth: 3.4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

  const soupape = (cx: number, levee: number) => {
    const ys = TOIT + levee, haut2 = 280 + levee;
    return (
      <g>
        <path d={`M${cx} ${ys - 16} V${haut2 + 26}`} {...traitMobile} fill="none" />
        <path d={ressort(cx, haut2 + 26, 430)} {...traitMobile} fill="none" strokeWidth={2.4} />
        <path d={`M${cx - 38} ${ys} L${cx + 38} ${ys} L${cx + 10} ${ys - 16} L${cx - 10} ${ys - 16} Z`} {...traitMobile} />
        <rect x={cx - 26} y={haut2} width={52} height={26} rx={4} {...traitMobile} />
      </g>
    );
  };

  // Particules dans les conduits
  const particules = (sens: 'adm' | 'ech', force: number) => {
    if (force <= 0.02) return null;
    return Array.from({ length: 7 }, (_, i) => {
      const s = (f * 0.035 + i / 7) % 1;
      const [p0, p1, p2] = sens === 'adm' ? [[300, 450], [450, 455], [450, 650]] : [[630, 650], [630, 455], [780, 450]];
      const x = (1 - s) ** 2 * p0[0] + 2 * s * (1 - s) * p1[0] + s * s * p2[0];
      const y = (1 - s) ** 2 * p0[1] + 2 * s * (1 - s) * p1[1] + s * s * p2[1];
      return <circle key={i} cx={x} cy={y} r={7} fill={sens === 'adm' ? '#FF5A00' : '#8E8E93'} opacity={force * 0.75 * Math.sin(Math.PI * s)} />;
    });
  };

  // Textes
  const etape = cyclique && f < CYCLE_FIN ? Math.floor((f - INTRO) / TEMPS) : -1;
  const debutEtape = INTRO + Math.max(etape, 0) * TEMPS;
  const entree = (debut: number) => ({
    opacity: interpolate(f, [debut, debut + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    transform: `translateY(${interpolate(f, [debut, debut + 12], [24, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) })}px)`,
  });

  return (
    <AbsoluteFill style={{ background: C.fond, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: '50%', top: 1060, width: 1100, height: 1100, transform: 'translate(-50%, -50%)', background: 'radial-gradient(circle, #FF5A00 0%, transparent 65%)', opacity: 0.08 + 0.25 * flamme * sortie }} />

      {/* Moteur */}
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, opacity: sortie }}>
        <defs>
          <linearGradient id="deg" x1="380" y1="300" x2="700" y2="1300" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={C.degrade[0]} /><stop offset="0.5" stopColor={C.degrade[1]} /><stop offset="1" stopColor={C.degrade[2]} />
          </linearGradient>
          <radialGradient id="flamme" cx="540" cy="610" r="220" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFB020" /><stop offset="0.5" stopColor="#FF5A00" /><stop offset="1" stopColor="#F43F5E" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform="translate(540 470) scale(0.98) translate(-540 -160)">
          {/* Gaz */}
          <rect x={ALESAGE[0]} y={TOIT} width={ALESAGE[1] - ALESAGE[0]} height={Math.max(0, haut - TOIT)} fill={gaz} />
          {flamme > 0 ? <rect x={ALESAGE[0]} y={TOIT} width={ALESAGE[1] - ALESAGE[0]} height={Math.max(0, haut - TOIT)} fill="url(#flamme)" opacity={flamme * 0.9} /> : null}
          {cyclique ? particules('adm', leveeAdm / 40) : null}
          {cyclique ? particules('ech', leveeEch / 40) : null}

          {/* Parties fixes */}
          {FIXE.map((d, i) => <path key={i} d={d} {...traitFixe} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - trace} />)}

          <g opacity={mobiles}>
            {/* Vilebrequin */}
            <circle cx={CX} cy={CY} r={132} {...traitMobile} />
            <circle cx={CX} cy={CY} r={26} {...traitMobile} />
            {[-28, 28].map((d) => (
              <circle key={d} cx={CX - 82 * Math.sin(rad(th + d))} cy={CY + 82 * Math.cos(rad(th + d))} r={14} {...traitMobile} />
            ))}
            {/* Bielle */}
            {(() => {
              const dx = mx - CX, dy = my - axeY, n = Math.hypot(dx, dy), ux = -dy / n, uy = dx / n;
              const p = (x: number, y: number, e: number, s: number) => `${(x + s * e * ux).toFixed(1)} ${(y + s * e * uy).toFixed(1)}`;
              return (
                <>
                  <path d={`M${p(CX, axeY, 14, 1)} L${p(mx, my, 22, 1)} L${p(mx, my, 22, -1)} L${p(CX, axeY, 14, -1)} Z`} {...traitMobile} />
                  <circle cx={mx} cy={my} r={34} {...traitMobile} />
                  <circle cx={mx} cy={my} r={18} {...traitMobile} />
                </>
              );
            })()}
            {/* Piston */}
            <path d={`M${ALESAGE[0]} ${haut} H${ALESAGE[1]} V${haut + PISTON_H - 10} Q${ALESAGE[1]} ${haut + PISTON_H} ${ALESAGE[1] - 10} ${haut + PISTON_H} H${ALESAGE[0] + 10} Q${ALESAGE[0]} ${haut + PISTON_H} ${ALESAGE[0]} ${haut + PISTON_H - 10} Z`} {...traitMobile} />
            {[16, 28, 40].map((o) => <path key={o} d={`M${ALESAGE[0]} ${haut + o} H${ALESAGE[1]}`} {...traitMobile} fill="none" strokeWidth={2} />)}
            <circle cx={CX} cy={axeY} r={24} {...traitMobile} />
            <circle cx={CX} cy={axeY} r={10} {...traitMobile} />
            {/* Distribution */}
            {soupape(SOUPAPES.adm, leveeAdm)}
            {soupape(SOUPAPES.ech, leveeEch)}
            <path d={came(SOUPAPES.adm, psiAdm)} {...traitMobile} />
            <path d={came(SOUPAPES.ech, psiEch)} {...traitMobile} />
            <circle cx={SOUPAPES.adm} cy={CAME_Y} r={8} {...traitMobile} />
            <circle cx={SOUPAPES.ech} cy={CAME_Y} r={8} {...traitMobile} />
          </g>

          {/* Étincelle */}
          {etincelle ? (
            <g stroke="#FFB020" strokeWidth={5} strokeLinecap="round">
              {[200, 240, 270, 300, 340].map((a) => (
                <path key={a} d={`M${540 + 10 * Math.cos(rad(a + 180))} ${612 - 10 * Math.sin(rad(a + 180))} L${540 + 34 * Math.cos(rad(a + 180))} ${612 - 34 * Math.sin(rad(a + 180))}`} />
              ))}
            </g>
          ) : null}
        </g>
      </svg>

      {/* En-tête : titre pendant l'intro, puis le temps en cours */}
      <div style={{ position: 'absolute', left: 96, right: 96, top: 150, opacity: sortie }}>
        {f < INTRO ? (
          <div style={entree(4)}>
            <div style={{ fontFamily: mono, fontWeight: 500, fontSize: 24, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.second, marginBottom: 26 }}>
              <span style={{ color: C.accent }}>01</span><span style={{ margin: '0 14px', opacity: 0.4 }}>/</span>Moteur
            </div>
            <Titre texte="Le moteur|*4 temps.*" taille={112} couleur={C.texte} degrade={C.degrade} />
          </div>
        ) : etape >= 0 ? (
          <div key={etape} style={entree(debutEtape)}>
            <div style={{ fontFamily: mono, fontWeight: 500, fontSize: 24, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.second, marginBottom: 22 }}>
              <span style={{ color: C.accent }}>Temps {etape + 1}</span><span style={{ margin: '0 14px', opacity: 0.4 }}>/</span>4
            </div>
            <Titre texte={`*${ETAPES[etape].nom}.*`} taille={104} couleur={C.texte} degrade={C.degrade} />
            <div style={{ fontFamily: inter, fontWeight: 400, fontSize: 36, lineHeight: 1.38, letterSpacing: '-0.01em', color: C.second, marginTop: 22, maxWidth: 880 }}>{ETAPES[etape].texte}</div>
          </div>
        ) : (
          <div style={entree(CYCLE_FIN)}>
            <div style={{ fontFamily: mono, fontWeight: 500, fontSize: 24, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.accent, marginBottom: 22 }}>En vrai</div>
            <Titre texte="Tout ça, des dizaines|de fois *par seconde.*" taille={88} couleur={C.texte} degrade={C.degrade} />
          </div>
        )}
      </div>

      {/* Progression des 4 temps */}
      <div style={{ position: 'absolute', left: 96, right: 96, top: 1650, display: 'flex', gap: 16, opacity: sortie * mobiles }}>
        {ETAPES.map((e, i) => {
          const avance = f >= CYCLE_FIN ? 1 : interpolate(f, [INTRO + i * TEMPS, INTRO + (i + 1) * TEMPS], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const actif = i === etape;
          return (
            <div key={e.nom} style={{ flex: 1 }}>
              <div style={{ height: 5, borderRadius: 3, background: 'rgba(29,29,31,0.1)', overflow: 'hidden' }}>
                <div style={{ width: `${avance * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.degrade[0]}, ${C.degrade[2]})` }} />
              </div>
              <div style={{ fontFamily: mono, fontWeight: 500, fontSize: 18, letterSpacing: '0.1em', textTransform: 'uppercase', color: actif ? C.accent : C.second, opacity: actif ? 1 : 0.7, marginTop: 14 }}>{e.nom}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 96, top: 1730, fontFamily: mono, fontSize: 20, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.second, opacity: 0.8 * sortie * mobiles }}>
        1 cycle = 2 tours de vilebrequin
      </div>

      {/* Fin */}
      {f >= OUTRO ? (
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'flex-start', padding: '0 96px', gap: 34 }}>
          <div style={entree(OUTRO + 10)}>
            <Img src={staticFile('logo-sombre.svg')} style={{ width: 300, height: 'auto' }} />
          </div>
          <div style={entree(OUTRO + 18)}>
            <Titre texte="Moteur fatigué ?|*On s’en occupe.*" taille={100} couleur={C.texte} degrade={C.degrade} />
          </div>
          <div style={{ ...entree(OUTRO + 26), fontFamily: inter, fontSize: 38, color: C.second, letterSpacing: '-0.01em' }}>Réfection moteur 2T et 4T, à Mons.</div>
          <div style={{ ...entree(OUTRO + 34), fontFamily: mono, fontWeight: 500, fontSize: 26, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.accent, marginTop: 10 }}>
            ride-factory.be · 0472 98 72 53
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
