/**
 * Réels « série piston » (1080 × 1920) : coupe moteur au trait, pilotée phrase par phrase par la voix off.
 * Chaque phrase de la timeline donne un état visé (culasse déposée, zoom, outils, fumée…) ; on passe d'un état
 * à l'autre en douceur (voir reelEtat.ts). Sous-titres mot à mot, puis carte de fin.
 * Charte : posts illustrés épurés (fond clair, trait fin, dégradé orange, Inter, JetBrains Mono).
 */
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { inter, mono, Titre } from './SitePosts';
import { Moteur3D, camera3D, projeter } from './Moteur3D';
import { Amortisseur3D, ancreAmortisseur } from './Amortisseur3D';
import { Frein3D, ancreFrein, anglesDisque } from './Frein3D';
import { Embrayage3D, ancreEmbrayage, anglesEmbrayage } from './Embrayage3D';
import { Pneu3D, ancrePneu, anglesRoue } from './Pneu3D';
import { angles, etatA, etatsCumules, type Etat, type Etiquette, type Timeline } from './reelEtat';

const C = { fond: '#F5F5F7', texte: '#1D1D1F', second: '#636366', accent: '#C2410C', degrade: ['#EA580C', '#DC2626', '#E11D48'] as const };

// Géométrie (repère du dessin, identique au réel « moteur 4 temps »)
const CX = 540, CY = 1120, R = 110, L = 300, PISTON_H = 130, AXE = 60, TOIT = 600;
const G = 390, D = 690; // alésage
const SOUP = { adm: 450, ech: 630 } as const;
const CAME_Y = 250;
const ECRAN = { x: 540, y: 1000 }; // centre de la zone d'image à l'écran

const rad = (d: number) => (d * Math.PI) / 180;
const norm180 = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
const borne = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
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
function arc(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => `${(cx + r * Math.cos(rad(a))).toFixed(1)} ${(cy + r * Math.sin(rad(a))).toFixed(1)}`;
  return `M${p(a0)} A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${p(a1)}`;
}

const CULASSE = [
  'M320 420 V200 Q320 160 360 160 H720 Q760 160 760 200 V420', 'M760 480 V600 H715', 'M365 600 H320 V480',
  'M388 600 H412', 'M488 600 H592', 'M668 600 H692',
  'M412 600 Q412 500 320 480', 'M488 600 Q488 450 320 420', 'M592 600 Q592 450 760 420', 'M668 600 Q668 500 760 480',
  `M${SOUP.adm - 30} 430 H${SOUP.adm + 30}`, `M${SOUP.ech - 30} 430 H${SOUP.ech + 30}`,
];
const BOUGIE = ['M528 600 V560 H552 V600', 'M517 560 V520 H563 V560', 'M525 520 V360 H555 V520', 'M533 360 V340 H547 V360'];
const CYLINDRE = ['M388 600 V1000', 'M692 600 V1000', 'M365 600 V1000', 'M715 600 V1000', 'M365 600 H388', 'M692 600 H715'];
const CARTER = [`M365 1000 V${CY} A175 175 0 0 0 715 ${CY} V1000`];

const fixe = { fill: 'none', stroke: C.texte, strokeOpacity: 0.5, strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

/** Une pièce mobile : trait gris dessous, trait en dégradé par-dessus selon la mise en avant (0 à 1). */
const Piece: React.FC<{ w: number; children: (stroke: string, op: number) => React.ReactNode }> = ({ w, children }) => (
  <>
    {w < 1 ? <g>{children('#1D1D1F', 0.38)}</g> : null}
    {w > 0 ? <g opacity={w}>{children('url(#deg)', 1)}</g> : null}
  </>
);

export const ReelPiston: React.FC<{ tl: Timeline }> = ({ tl }) => {
  const f = useCurrentFrame();
  const cumul = useMemo(() => etatsCumules(tl), [tl]);
  const ths = useMemo(() => angles(tl, cumul), [tl, cumul]);
  const disque = useMemo(() => (tl.scene === 'frein' ? anglesDisque(tl, cumul) : new Float64Array(1)), [tl, cumul]);
  const roueP = useMemo(() => (tl.scene === 'pneu' ? anglesRoue(tl, cumul) : null), [tl, cumul]);
  const emb = useMemo(() => (tl.scene === 'embrayage' ? anglesEmbrayage(tl, cumul) : null), [tl, cumul]);
  const I = etatA(tl, cumul, f);
  const e: Etat = I.etat;
  const th = ths[Math.min(f, ths.length - 1)];
  const m = ((th % 720) + 720) % 720;
  const enOutro = f >= tl.outro.debut;
  const sortie = interpolate(f, [tl.outro.debut, tl.outro.debut + 15], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Mise en avant : poids de chaque pièce, en fondu entre l'état précédent et l'état visé.
  const poids = (nom: string) => {
    const p = (liste: string[]) => (liste.length === 0 ? 1 : liste.includes(nom) ? 1 : 0);
    return p(I.avant.focus) + (p(e.focus) - p(I.avant.focus)) * I.t;
  };

  // Secousse au blocage
  const ligne = I.ligne >= 0 ? tl.lignes[I.ligne] : null;
  const secousse = ligne?.etat.stop === 1 ? 9 * Math.exp(-Math.max(0, I.depuis - 6) / 10) * Math.sin(f * 2.6) * (I.depuis > 6 ? 1 : 0) : 0;

  // Cinématique
  const mx = CX + R * Math.sin(rad(th)), my = CY - R * Math.cos(rad(th));
  const axeY = CY - (R * Math.cos(rad(th)) + Math.sqrt(L * L - (R * Math.sin(rad(th))) ** 2));
  const haut = axeY - AXE + e.pistonDy;
  const leveeAdm = rayonCame(90 - (th / 2 + 45)) - 30, leveeEch = rayonCame(90 - (th / 2 + 135)) - 30;
  const dyCulasse = -300 * e.culasse, opCulasse = 1 - e.culasse;
  const dyCyl = -460 * e.cylindre, opCyl = (1 - e.cylindre) * e.murs;
  const anneauDy = (i: number) => -e.segments * (50 + (2 - i) * 24);
  const axeDx = 330 * e.axe;

  // Gaz dans le cylindre (moteur en marche)
  let gaz = 'rgba(0,0,0,0)';
  if (e.gaz > 0.01) {
    if (m < 180) gaz = `rgba(255,90,0,${(0.06 + 0.1 * (m / 180)) * e.gaz})`;
    else if (m < 360) gaz = `rgba(255,90,0,${(0.16 + 0.16 * ((m - 180) / 180)) * e.gaz})`;
    else if (m < 540) {
      const k = Math.exp(-(m - 360) / 130);
      gaz = `rgba(${Math.round(255 - 113 * (1 - k))},${Math.round(90 + 52 * (1 - k))},${Math.round(147 * (1 - k))},${(0.18 + 0.5 * k) * e.gaz})`;
    } else gaz = `rgba(142,142,147,${0.2 * (1 - (m - 540) / 180) * e.gaz})`;
  }
  const flamme = e.gaz > 0.01 && m >= 356 && m < 470 ? Math.exp(-(m - 356) / 40) * e.gaz : 0;
  const etincelle = e.gaz > 0.5 && m > 352 && m < 376 && e.regime > 0.5;

  // Caméra
  const camera2D = `translate(${ECRAN.x + secousse} ${ECRAN.y}) scale(${e.zoom}) translate(${-e.cx} ${-e.cy})`;
  const en3D = tl.rendu === '3d';
  // Pièce montrée en 3D : le moteur par défaut (séries existantes inchangées).
  const piece = tl.scene ?? 'moteur';
  const cam3 = en3D ? camera3D(e, f, secousse) : null;
  const versEcran = (x: number, y: number) =>
    cam3 ? projeter(cam3, (x - CX) / 100, -(y - CY) / 100, 0) : { x: ECRAN.x + secousse + (x - e.cx) * e.zoom, y: ECRAN.y + (y - e.cy) * e.zoom };
  // En 3D, les annotations (flèches, loupe, repères…) restent dessinées au trait, posées sur le plan du moteur.
  const trait = !en3D;
  const camera = (() => {
    if (!cam3) return camera2D;
    const p0 = versEcran(CX, CY), px = versEcran(CX + 100, CY), py = versEcran(CX, CY + 100);
    const a = (px.x - p0.x) / 100, b = (px.y - p0.y) / 100, c = (py.x - p0.x) / 100, d = (py.y - p0.y) / 100;
    return `matrix(${a} ${b} ${c} ${d} ${p0.x - a * CX - c * CY} ${p0.y - b * CX - d * CY})`;
  })();

  const mobile = (stroke: string, w = 3.4) => ({ fill: '#FFFFFF', stroke, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const });
  const fondPiston = e.chaleur > 0.01 ? `rgb(255,${Math.round(255 - 50 * e.chaleur)},${Math.round(255 - 65 * e.chaleur)})` : '#FFFFFF';

  // Ancres des étiquettes (repère du dessin)
  const ancre = (cible: string): [number, number] => {
    switch (cible) {
      case 'piston': return [D, haut + 66];
      case 'tete': return [D, haut + 6];
      case 'gorges': case 'segment2': return [D + 4, haut + 28 + anneauDy(1)];
      case 'segment1': return [D + 4, haut + 16 + anneauDy(0)];
      case 'segment3': return [D + 4, haut + 40 + anneauDy(2)];
      case 'axe': return [620 + axeDx, haut + 54];
      case 'clips': return [666 + 70 * e.clips, haut + 74];
      case 'jupe': return [D, haut + 112];
      case 'cylindre': return [715, 900 + dyCyl];
      case 'bielle': return [(CX + mx) / 2 + 22, (axeY + my) / 2];
      case 'vilebrequin': return [CX + 132, CY];
      case 'bougie': return [563, 540 + dyCulasse - 180 * e.bougie];
      default: return [D, haut];
    }
  };

  // Étiquettes : nouvelles en fondu entrant, anciennes en fondu sortant, écartées verticalement si besoin.
  const cle = (x: Etiquette) => `${x.cible}|${x.texte}`;
  const nouvelles = new Set(e.etiquettes.map(cle));
  const etiquettes = [
    ...e.etiquettes.map((x) => ({ x, op: I.avant.etiquettes.some((y) => cle(y) === cle(x)) ? 1 : I.t })),
    ...I.avant.etiquettes.filter((x) => !nouvelles.has(cle(x))).map((x) => ({ x, op: 1 - I.t })),
  ]
    .filter((v) => v.op > 0.01)
    .map((v) => {
      const p = piece === 'amortisseur' && cam3 ? projeter(cam3, ...ancreAmortisseur(v.x.cible, e, f))
        : piece === 'frein' && cam3 ? projeter(cam3, ...ancreFrein(v.x.cible, e))
        : piece === 'embrayage' && cam3 ? projeter(cam3, ...ancreEmbrayage(v.x.cible, e))
        : piece === 'pneu' && cam3 ? projeter(cam3, ...ancrePneu(v.x.cible, e))
        : versEcran(...ancre(v.x.cible));
      return { ...v, ax: p.x, ay: p.y, ly: p.y };
    })
    .sort((a, b) => a.ay - b.ay);
  for (let i = 1; i < etiquettes.length; i++) etiquettes[i].ly = Math.max(etiquettes[i].ly, etiquettes[i - 1].ly + 58);

  // Sous-titres : mots révélés au rythme de la voix
  const lignePourTexte = enOutro ? null : ligne;
  // Espace insécable devant : ; ? ! (typographie française) : la ponctuation ne part jamais seule à la ligne.
  const mots = lignePourTexte ? lignePourTexte.texte.replace(/ ([:;?!])/g, '\u00A0$1').split(' ') : [];
  const avancement = lignePourTexte ? borne((f - lignePourTexte.voixDebut) / Math.max(1, lignePourTexte.voixFin - lignePourTexte.voixDebut)) : 0;
  const total = mots.join(' ').length;
  let cumulMots = 0;

  // Puces
  const puces = e.puces.map((p, i) => {
    const deja = I.avant.puces.includes(p);
    const op = deja ? 1 : borne((I.depuis - 4 - i * 9) / 10);
    return { p, op };
  });
  const pucesSortantes = I.avant.puces.filter((p) => !e.puces.includes(p)).map((p) => ({ p, op: 1 - I.t }));

  const tours = borne(e.tours + e.varie * 0.16 * Math.sin(f / 8));
  const t01 = (v: number, a: number, b: number) => borne((v - a) / (b - a));

  return (
    <AbsoluteFill style={{ background: C.fond, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: '50%', top: 1000, width: 1150, height: 1150, transform: 'translate(-50%, -50%)', background: 'radial-gradient(circle, #FF5A00 0%, transparent 65%)', opacity: (0.07 + 0.25 * flamme + 0.12 * e.chaleur) * sortie }} />

      {en3D && piece === 'amortisseur' ? <Amortisseur3D e={e} f={f} poids={poids} secousse={secousse} opacite={sortie} /> : null}
      {en3D && piece === 'frein' ? <Frein3D e={e} f={f} poids={poids} secousse={secousse} opacite={sortie} angle={disque[Math.min(f, disque.length - 1)]} /> : null}
      {en3D && piece === 'embrayage' && emb ? <Embrayage3D e={e} f={f} poids={poids} secousse={secousse} opacite={sortie} cloche={emb.cloche[Math.min(f, emb.cloche.length - 1)]} noix={emb.noix[Math.min(f, emb.noix.length - 1)]} /> : null}
      {en3D && piece === 'pneu' && roueP ? <Pneu3D e={e} f={f} poids={poids} secousse={secousse} opacite={sortie} angle={roueP[Math.min(f, roueP.length - 1)]} /> : null}
      {en3D && piece === 'moteur' ? <Moteur3D e={e} th={th} f={f} poids={poids} secousse={secousse} opacite={sortie} /> : null}
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, opacity: sortie }}>
        <defs>
          <linearGradient id="deg" x1="300" y1="200" x2="780" y2="1300" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={C.degrade[0]} /><stop offset="0.5" stopColor={C.degrade[1]} /><stop offset="1" stopColor={C.degrade[2]} />
          </linearGradient>
          <radialGradient id="flamme" cx="540" cy="610" r="220" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFB020" /><stop offset="0.5" stopColor="#FF5A00" /><stop offset="1" stopColor="#F43F5E" stopOpacity="0" />
          </radialGradient>
          {/* Zone de l'image : fondu en haut (sous-titres) et en bas (puces) */}
          <linearGradient id="fonduZone" x1="0" y1="0" x2="0" y2="1920" gradientUnits="userSpaceOnUse">
            <stop offset={460 / 1920} stopColor="#fff" stopOpacity="0" />
            <stop offset={540 / 1920} stopColor="#fff" stopOpacity="1" />
            <stop offset={1580 / 1920} stopColor="#fff" stopOpacity="1" />
            <stop offset={1660 / 1920} stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="zone" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920">
            <rect x="0" y="0" width="1080" height="1920" fill="url(#fonduZone)" />
          </mask>
        </defs>

        <g mask="url(#zone)">
        <g transform={camera}>
          {trait ? (<>
{/* Lueur de chaleur */}
          {e.chaleur > 0.01 ? <circle cx={CX} cy={haut + 70} r={230} fill="#F43F5E" opacity={0.12 * e.chaleur} /> : null}

          </>) : null}
          {/* Gaz, pression et flamme (seulement si la culasse est en place) */}
          {opCulasse > 0.05 ? (
            <g opacity={opCulasse}>
              {trait ? <rect x={G} y={TOIT} width={D - G} height={Math.max(0, haut - TOIT)} fill={gaz} /> : null}
              {trait && e.pression > 0.01 ? <rect x={G} y={TOIT} width={D - G} height={Math.max(0, haut - TOIT)} fill="#FF5A00" opacity={0.28 * e.pression} /> : null}
              {trait && flamme > 0 ? <rect x={G} y={TOIT} width={D - G} height={Math.max(0, haut - TOIT)} fill="url(#flamme)" opacity={flamme * 0.9} /> : null}
              {e.pression > 0.3 && haut - TOIT > 30
                ? [450, 540, 630].map((x, i) => {
                    const y = TOIT + 6 + ((f * 0.8 + i * 9) % Math.max(10, haut - TOIT - 26));
                    return <path key={x} d={`M${x - 12} ${y} L${x} ${y + 12} L${x + 12} ${y}`} fill="none" stroke="#EA580C" strokeWidth={3} strokeLinecap="round" opacity={e.pression} />;
                  })
                : null}
            </g>
          ) : null}

          {trait ? (<>
{/* Film d'huile sur la paroi */}
          {e.huile > 0.01 && opCyl > 0.05
            ? [393, 687].flatMap((x) =>
                Array.from({ length: 18 }, (_, i) => {
                  const y = 612 + i * 22;
                  const visible = e.racle > 0.5 ? y > haut + 44 : true;
                  return visible ? <circle key={`${x}-${i}`} cx={x} cy={y + dyCyl} r={3.2} fill="#9A3412" opacity={0.55 * e.huile * opCyl} /> : null;
                })
              )
            : null}

          {/* Cylindre et carter (fixes) */}
          <g transform={`translate(0 ${dyCyl})`} opacity={opCyl}>
            {CYLINDRE.map((d, i) => <path key={i} d={d} {...fixe} />)}
          </g>
          <g opacity={e.bas}>{CARTER.map((d, i) => <path key={i} d={d} {...fixe} />)}</g>

          {/* Vilebrequin */}
          <g opacity={e.bas}>
            <Piece w={poids('vilebrequin')}>
              {(s) => (
                <>
                  <circle cx={CX} cy={CY} r={132} {...mobile(s)} />
                  <circle cx={CX} cy={CY} r={26} {...mobile(s)} />
                  {[-28, 28].map((d) => <circle key={d} cx={CX - 82 * Math.sin(rad(th + d))} cy={CY + 82 * Math.cos(rad(th + d))} r={14} {...mobile(s)} />)}
                </>
              )}
            </Piece>
          </g>

          {/* Bielle */}
          <g opacity={e.bielle}>
            <Piece w={poids('bielle')}>
              {(s) => {
                const dx = mx - CX, dy = my - axeY, n = Math.hypot(dx, dy), ux = -dy / n, uy = dx / n;
                const p = (x: number, y: number, k: number, sg: number) => `${(x + sg * k * ux).toFixed(1)} ${(y + sg * k * uy).toFixed(1)}`;
                return (
                  <>
                    <path d={`M${p(CX, axeY, 14, 1)} L${p(mx, my, 22, 1)} L${p(mx, my, 22, -1)} L${p(CX, axeY, 14, -1)} Z`} {...mobile(s)} />
                    <circle cx={mx} cy={my} r={34} {...mobile(s)} />
                    <circle cx={mx} cy={my} r={18} {...mobile(s)} />
                    <circle cx={CX} cy={axeY} r={26} {...mobile(s)} />
                  </>
                );
              }}
            </Piece>
          </g>

          {/* Piston */}
          <g opacity={e.piston}>
            <path d={`M${G} ${haut} H${D} V${haut + PISTON_H - 10} Q${D} ${haut + PISTON_H} ${D - 10} ${haut + PISTON_H} H${G + 10} Q${G} ${haut + PISTON_H} ${G} ${haut + PISTON_H - 10} Z`} fill={fondPiston} />
            <Piece w={Math.max(poids('tete'), poids('piston'))}>
              {(s) => (
                <>
                  <path d={`M${G} ${haut + 46} V${haut} H${D} V${haut + 46}`} {...mobile(s)} fill="none" />
                  {[16, 28, 40].map((o) => <path key={o} d={`M${G} ${haut + o} H${D}`} {...mobile(s, 1.6)} fill="none" />)}
                </>
              )}
            </Piece>
            <Piece w={Math.max(poids('jupe'), poids('piston'))}>
              {(s) => <path d={`M${G} ${haut + 46} V${haut + PISTON_H - 10} Q${G} ${haut + PISTON_H} ${G + 10} ${haut + PISTON_H} H${D - 10} Q${D} ${haut + PISTON_H} ${D} ${haut + PISTON_H - 10} V${haut + 46}`} {...mobile(s)} fill="none" />}
            </Piece>
            {/* Rayures sur la jupe */}
            {e.rayures > 0.01
              ? [430, 470, 520, 575, 625].map((x, i) => <path key={x} d={`M${x} ${haut + 70 + (i % 2) * 8} l${8 - (i % 3) * 6} 42`} stroke="#DC2626" strokeWidth={2.4} strokeLinecap="round" opacity={0.85 * e.rayures} />)
              : null}
          </g>

          {/* Axe et clips */}
          <g opacity={e.piston}>
            <Piece w={Math.max(poids('axe'), poids('piston'))}>
              {(s) => <rect x={420 + axeDx} y={haut + 48} width={240} height={24} rx={12} {...mobile(s)} />}
            </Piece>
            <Piece w={Math.max(poids('clips'), poids('piston'))}>
              {(s) => {
                const op = e.clips < 0.7 ? 1 : (1 - e.clips) / 0.3;
                return (
                  <g opacity={op}>
                    <ellipse cx={414 - 70 * e.clips} cy={haut + 60} rx={5} ry={16} {...mobile(s, 3)} />
                    <ellipse cx={666 + 70 * e.clips} cy={haut + 60} rx={5} ry={16} {...mobile(s, 3)} />
                  </g>
                );
              }}
            </Piece>
          </g>

          </>) : null}
          {/* Segments */}
          <g opacity={e.piston}>
            {trait ? <Piece w={Math.max(poids('segments'), poids('piston'))}>
              {(s) => (
                <>
                  {[0, 1, 2].map((i) => (
                    <rect key={i} x={G - 4} y={haut + 13 + i * 12 + anneauDy(i)} width={D - G + 8} height={6} rx={3} {...mobile(s, 2.4)} />
                  ))}
                </>
              )}
            </Piece> : null}
            {e.coupes > 0.01
              ? [430, 540, 650].map((x, i) => (
                  <g key={x} opacity={e.coupes}>
                    {trait ? <rect x={x - 5} y={haut + 11 + i * 12 + anneauDy(i)} width={10} height={10} fill={C.fond} /> : null}
                    <path d={`M${x} ${haut + 8 + i * 12 + anneauDy(i)} V${haut - 26 - (2 - i) * 18 + anneauDy(i)}`} stroke={C.accent} strokeWidth={2} strokeDasharray="4 5" />
                  </g>
                ))
              : null}
          </g>

          {trait ? (<>
{/* Fuite : gaz qui passent les segments, huile qui remonte */}
          {e.fuite > 0.01
            ? [395, 685].flatMap((x, j) =>
                Array.from({ length: 5 }, (_, i) => {
                  const s = (f * 0.03 + i / 5 + j * 0.1) % 1;
                  const h = 1 - s;
                  return [
                    <circle key={`g${x}${i}`} cx={x} cy={haut - 10 + s * 120} r={5} fill="#FF5A00" opacity={e.fuite * 0.8 * Math.sin(Math.PI * s)} />,
                    <circle key={`h${x}${i}`} cx={x + (j ? -14 : 14)} cy={haut + 60 - (1 - h) * 110} r={3.5} fill="#9A3412" opacity={e.fuite * 0.7 * Math.sin(Math.PI * s)} />,
                  ];
                })
              )
            : null}

          {/* Culasse, distribution, bougie */}
          <g transform={`translate(0 ${dyCulasse})`} opacity={opCulasse}>
            {CULASSE.map((d, i) => <path key={i} d={d} {...fixe} />)}
            <g transform={`translate(0 ${-180 * e.bougie})`} opacity={1 - e.bougie}>
              {BOUGIE.map((d, i) => <path key={i} d={d} {...fixe} />)}
            </g>
            {[{ cx: SOUP.adm, levee: leveeAdm, psi: th / 2 + 45 }, { cx: SOUP.ech, levee: leveeEch, psi: th / 2 + 135 }].map(({ cx, levee, psi }) => {
              const ys = TOIT + levee, h2 = 280 + levee;
              return (
                <g key={cx}>
                  <Piece w={poids('soupapes')}>
                    {(s) => (
                      <>
                        <path d={`M${cx} ${ys - 16} V${h2 + 26}`} {...mobile(s)} fill="none" />
                        <path d={ressort(cx, h2 + 26, 430)} {...mobile(s, 2.4)} fill="none" />
                        <path d={`M${cx - 38} ${ys} L${cx + 38} ${ys} L${cx + 10} ${ys - 16} L${cx - 10} ${ys - 16} Z`} {...mobile(s)} />
                        <rect x={cx - 26} y={h2} width={52} height={26} rx={4} {...mobile(s)} />
                        <path d={came(cx, psi)} {...mobile(s)} />
                        <circle cx={cx} cy={CAME_Y} r={8} {...mobile(s)} />
                      </>
                    )}
                  </Piece>
                </g>
              );
            })}
            {etincelle ? (
              <g stroke="#FFB020" strokeWidth={5} strokeLinecap="round">
                {[200, 240, 270, 300, 340].map((a) => (
                  <path key={a} d={`M${540 + 10 * Math.cos(rad(a + 180))} ${612 - 10 * Math.sin(rad(a + 180))} L${540 + 34 * Math.cos(rad(a + 180))} ${612 - 34 * Math.sin(rad(a + 180))}`} />
                ))}
              </g>
            ) : null}
            {/* Fumée à la sortie d'échappement */}
            {e.fumee > 0.01
              ? Array.from({ length: 7 }, (_, i) => {
                  const s = (f * 0.018 + i / 7) % 1;
                  return <circle key={i} cx={780 + s * 170} cy={450 - s * 150} r={10 + s * 46} fill="#8E8E93" opacity={e.fumee * 0.32 * (1 - s) * Math.min(1, s * 6)} />;
                })
              : null}
          </g>

          {/* Compressiomètre */}
          {e.outilCompression > 0.01 ? (
            <g opacity={borne(e.outilCompression * 1.5)}>
              <path d="M540 560 V170 Q540 135 575 135 H865 Q900 135 900 170 V315" fill="none" stroke="url(#deg)" strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - e.outilCompression} />
              <g opacity={t01(e.outilCompression, 0.6, 1)}>
                <circle cx={900} cy={420} r={105} {...mobile('url(#deg)')} />
                {Array.from({ length: 19 }, (_, i) => {
                  const a = 135 + i * 15, r1 = i % 3 === 0 ? 74 : 84;
                  return <path key={i} d={`M${900 + r1 * Math.cos(rad(a))} ${420 + r1 * Math.sin(rad(a))} L${900 + 92 * Math.cos(rad(a))} ${420 + 92 * Math.sin(rad(a))}`} stroke={C.texte} strokeOpacity={0.5} strokeWidth={2} />;
                })}
                {(() => {
                  const a = 135 + 270 * (e.aiguille + 0.012 * Math.sin(f * 1.3) * (e.regime > 0.5 ? 1 : 0));
                  return <path d={`M900 420 L${900 + 70 * Math.cos(rad(a))} ${420 + 70 * Math.sin(rad(a))}`} stroke="#DC2626" strokeWidth={4} strokeLinecap="round" />;
                })()}
                <circle cx={900} cy={420} r={9} fill="#DC2626" />
              </g>
            </g>
          ) : null}

          {/* Comparateur d'alésage */}
          {e.alesage > 0.01 ? (() => {
            const yh = 650 + 320 * e.alesageH;
            return (
              <g opacity={e.alesage}>
                <path d={`M540 496 V${yh - 8}`} stroke="url(#deg)" strokeWidth={6} strokeLinecap="round" />
                <circle cx={540} cy={450} r={46} {...mobile('url(#deg)')} />
                <path d={`M540 450 L${540 + 30 * Math.cos(rad(-60 + 40 * Math.sin(e.alesageH * 9)))} ${450 + 30 * Math.sin(rad(-60 + 40 * Math.sin(e.alesageH * 9)))}`} stroke="#DC2626" strokeWidth={3} strokeLinecap="round" />
                <rect x={398} y={yh - 6} width={284} height={12} rx={6} {...mobile('url(#deg)')} />
                {[650, 810, 970].map((y) => (
                  <path key={y} d={`M372 ${y} H354 M726 ${y} H708`} stroke={C.accent} strokeWidth={2} opacity={e.alesageH * 970 >= (y - 650) * 3 ? 1 : 0.2} />
                ))}
              </g>
            );
          })() : null}

          {/* Micromètre autour de la jupe */}
          {e.micrometre > 0.01 ? (
            <g opacity={e.micrometre} transform={`translate(0 ${(1 - e.micrometre) * 80})`}>
              <path d={`M360 ${haut + 108} V${haut + 190} Q360 ${haut + 210} 380 ${haut + 210} H700 Q720 ${haut + 210} 720 ${haut + 190} V${haut + 108}`} fill="none" stroke="url(#deg)" strokeWidth={5} strokeLinecap="round" />
              <rect x={346} y={haut + 92} width={42} height={16} rx={3} {...mobile('url(#deg)', 3)} />
              <rect x={692} y={haut + 92} width={42} height={16} rx={3} {...mobile('url(#deg)', 3)} />
              <rect x={734} y={haut + 84} width={96} height={32} rx={6} {...mobile('url(#deg)', 3)} />
              {[750, 766, 782, 798, 814].map((x) => <path key={x} d={`M${x} ${haut + 88} V${haut + 112}`} stroke={C.texte} strokeOpacity={0.5} strokeWidth={1.6} />)}
            </g>
          ) : null}

          {/* Jeu à la coupe : segment vu de dessus et jauge d'épaisseur */}
          {e.jauge > 0.01 ? (
            <g opacity={e.jauge}>
              <path d={arc(540, 800, 170, 4, 356)} fill="none" stroke="url(#deg)" strokeWidth={12} strokeLinecap="round" />
              <g transform={`translate(${220 * (1 - t01(e.jauge, 0.3, 1))} 0)`}>
                <rect x={700} y={797} width={240} height={6} rx={2} fill={C.texte} opacity={0.7} />
                <rect x={900} y={784} width={120} height={32} rx={8} {...mobile('url(#deg)', 3)} />
              </g>
            </g>
          ) : null}

          </>) : null}
          {/* Flèche de poussée (combustion) */}
          {e.flecheCombustion > 0.01 ? (
            <g opacity={e.flecheCombustion} transform={`translate(0 ${8 * Math.sin(f / 5)})`}>
              <path d="M770 640 V800 M748 776 L770 800 L792 776" fill="none" stroke="url(#deg)" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ) : null}

          {/* Rotation du vilebrequin */}
          {e.rotation > 0.01 ? (
            <g opacity={e.rotation * e.bas} transform={`rotate(${th * 0.25} ${CX} ${CY})`}>
              <path d={arc(CX, CY, 205, -40, 200)} fill="none" stroke="url(#deg)" strokeWidth={5} strokeLinecap="round" />
              {(() => {
                const a = rad(200), x = CX + 205 * Math.cos(a), y = CY + 205 * Math.sin(a);
                return <path d={`M${x - 16} ${y + 14} L${x} ${y} L${x + 18} ${y + 12}`} fill="none" stroke="#E11D48" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" transform={`rotate(110 ${x} ${y})`} />;
              })()}
            </g>
          ) : null}

          {/* Claquement */}
          {e.claquement > 0.01
            ? [370, 710].map((x, j) => {
                const p = Math.abs(Math.cos(rad(th))) ** 10;
                return (
                  <g key={x} opacity={e.claquement * p} stroke="#DC2626" strokeWidth={3.5} fill="none" strokeLinecap="round">
                    {[0, 1, 2].map((k) => <path key={k} d={arc(j ? x - 30 : x + 30, haut + 90, 30 + k * 14, j ? -35 : 145, j ? 35 : 215)} />)}
                  </g>
                );
              })
            : null}

          {/* Loupe */}
          {e.loupe > 0.01 ? (
            <g opacity={e.loupe} transform={`translate(600 ${haut + 50}) scale(${0.8 + 0.2 * e.loupe}) translate(-600 ${-(haut + 50)})`}>
              <circle cx={600} cy={haut + 50} r={86} fill="#FFFFFF" fillOpacity={0.25} stroke="url(#deg)" strokeWidth={5} />
              <path d={`M${600 + 61} ${haut + 50 + 61} L${600 + 130} ${haut + 50 + 130}`} stroke="url(#deg)" strokeWidth={14} strokeLinecap="round" />
            </g>
          ) : null}

          {/* Flèche de sens sur la tête du piston */}
          {e.fleche > 0.01 ? (
            <g opacity={e.fleche}>
              <path d={`M470 ${haut - 34} H610 M592 ${haut - 48} L612 ${haut - 34} L592 ${haut - 20}`} fill="none" stroke="url(#deg)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              <text x={626} y={haut - 24} fontFamily={mono} fontWeight={600} fontSize={28} fill={C.accent}>ÉCH</text>
            </g>
          ) : null}

          {/* Ordre de serrage de la culasse */}
          {e.couple > 0.01
            ? [[345, 190], [735, 570], [735, 190], [345, 570]].map(([x, y], i) => {
                const op = t01(e.couple, i / 4, i / 4 + 0.12);
                return (
                  <g key={i} opacity={op}>
                    <circle cx={x} cy={y} r={26} {...mobile('url(#deg)', 3)} />
                    <text x={x} y={y + 10} textAnchor="middle" fontFamily={inter} fontWeight={700} fontSize={28} fill={C.accent}>{i + 1}</text>
                  </g>
                );
              })
            : null}

          {trait ? (<>
{/* Vidange */}
          {e.vidange > 0.01
            ? Array.from({ length: 5 }, (_, i) => {
                const s = (f * 0.025 + i / 5) % 1;
                const y = 1300 + s * 150;
                return <path key={i} d={`M540 ${y} q-11 18 0 24 q11 -6 0 -24 Z`} fill="#9A3412" opacity={e.vidange * 0.75 * (1 - s)} />;
              })
            : null}

          </>) : null}
          {/* Compte-tours */}
          {e.compteTours > 0.01 ? (
            <g opacity={e.compteTours}>
              <path d={arc(880, 1010, 100, 150, 390)} fill="none" stroke={C.texte} strokeOpacity={0.25} strokeWidth={10} strokeLinecap="round" />
              <path d={arc(880, 1010, 100, 150, 150 + 240 * Math.max(0.01, tours))} fill="none" stroke="url(#deg)" strokeWidth={10} strokeLinecap="round" />
              <path d={`M880 1010 L${880 + 78 * Math.cos(rad(150 + 240 * tours))} ${1010 + 78 * Math.sin(rad(150 + 240 * tours))}`} stroke="#DC2626" strokeWidth={4} strokeLinecap="round" />
              <circle cx={880} cy={1010} r={8} fill="#DC2626" />
            </g>
          ) : null}
        </g>
        </g>

        {/* Étiquettes (repère de l'écran) */}
        {etiquettes.map(({ x, op, ax, ay, ly }) => {
          const largeur = x.texte.length * 16.5;
          const lx = Math.min(Math.max(ax + 56, 770), 1050 - largeur);
          return (
            <g key={cle(x)} opacity={op}>
              <circle cx={ax} cy={ay} r={7} fill="#EA580C" />
              <path d={`M${ax + 10} ${ay} L${lx - 26} ${ly} H${lx - 12}`} fill="none" stroke={C.texte} strokeOpacity={0.45} strokeWidth={2} />
              <text x={lx} y={ly + 10} fontFamily={inter} fontWeight={650} fontSize={30} letterSpacing="-0.01em" fill={C.texte} stroke={C.fond} strokeWidth={7} strokeLinejoin="round" paintOrder="stroke">{x.texte}</text>
            </g>
          );
        })}
      </svg>

      {/* En-tête et sous-titres */}
      {!enOutro ? (
        <div style={{ position: 'absolute', left: 96, right: 96, top: 150 }}>
          <div style={{ fontFamily: mono, fontWeight: 500, fontSize: 23, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.second }}>
            <span style={{ color: C.accent }}>{tl.serie ?? 'Piston'} {tl.numero}/{tl.total ?? 10}</span>
            <span style={{ margin: '0 14px', opacity: 0.4 }}>/</span>
            {tl.titre}
          </div>
          {lignePourTexte ? (
            <div
              key={I.ligne}
              style={{
                marginTop: 30, fontFamily: inter, fontWeight: 700, fontSize: 54, lineHeight: 1.16, letterSpacing: '-0.03em', color: C.texte, textWrap: 'balance',
                opacity: interpolate(I.depuis, [0, 8], [0, 1], { extrapolateRight: 'clamp' }),
                transform: `translateY(${interpolate(I.depuis, [0, 12], [18, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) })}px)`,
              }}
            >
              {mots.map((mot, i) => {
                const pos = cumulMots / Math.max(1, total);
                cumulMots += mot.length + 1;
                const dit = avancement >= pos;
                return (
                  <span key={i} style={{ opacity: dit ? 1 : 0.28, transition: 'none' }}>
                    {mot}
                    {i < mots.length - 1 ? ' ' : ''}
                  </span>
                );
              })}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Puces */}
      {!enOutro ? (
        <div style={{ position: 'absolute', left: 80, right: 80, top: 1530, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14 }}>
          {[...puces, ...pucesSortantes].map(({ p, op }) => (
            <div
              key={p}
              style={{
                opacity: op, transform: `translateY(${(1 - op) * 14}px)`, fontFamily: inter, fontWeight: 600, fontSize: 30, letterSpacing: '-0.01em',
                color: C.texte, background: '#FFFFFF', border: '1.5px solid rgba(29,29,31,0.08)', borderRadius: 999, padding: '14px 26px',
                boxShadow: '0 10px 30px -18px rgba(29,29,31,0.35)',
              }}
            >
              {p}
            </div>
          ))}
        </div>
      ) : null}

      {/* Progression */}
      <div style={{ position: 'absolute', left: 96, right: 96, top: 1700, height: 4, borderRadius: 2, background: 'rgba(29,29,31,0.08)', opacity: sortie }}>
        <div style={{ width: `${(f / tl.outro.debut) * 100}%`, height: '100%', borderRadius: 2, background: `linear-gradient(90deg, ${C.degrade[0]}, ${C.degrade[2]})` }} />
      </div>

      {/* Carte de fin : la phrase d'appel, et le logo en petit, discret, en bas au milieu */}
      {enOutro ? (
        <AbsoluteFill>
          {(() => {
            const entree = (d: number) => ({
              opacity: interpolate(f, [tl.outro.debut + d, tl.outro.debut + d + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              transform: `translateY(${interpolate(f, [tl.outro.debut + d, tl.outro.debut + d + 12], [24, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) })}px)`,
            });
            return (
              <>
                <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'flex-start', padding: '0 96px', gap: 30 }}>
                  <div style={entree(8)}><Titre texte={tl.outro.titre} taille={96} couleur={C.texte} degrade={C.degrade} /></div>
                  {tl.outro.texte ? <div style={{ ...entree(16), fontFamily: inter, fontSize: 38, color: C.second, letterSpacing: '-0.01em' }}>{tl.outro.texte}</div> : null}
                </AbsoluteFill>
                <div style={{ ...entree(20), position: 'absolute', left: 0, right: 0, bottom: 150, display: 'flex', justifyContent: 'center' }}>
                  <Img src={staticFile('logo-sombre.svg')} style={{ width: 150, height: 'auto', opacity: 0.8 }} />
                </div>
              </>
            );
          })()}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/** Timeline d'exemple pour le studio (les vraies sont générées par reels.mjs). */
export const TIMELINE_EXEMPLE: Timeline = {
  id: 'exemple', numero: '01', titre: 'Le fonctionnement du piston', fps: 30, duree: 240,
  lignes: [
    { debut: 0, fin: 100, voixDebut: 6, voixFin: 96, texte: 'Le piston, c’est la pièce qui transforme l’explosion en mouvement.', etat: { regime: 3, gaz: 1 } },
    { debut: 100, fin: 190, voixDebut: 104, voixFin: 186, texte: 'La bielle transmet cette poussée au vilebrequin.', etat: { rotation: 1, etiquettes: [{ cible: 'bielle', texte: 'Bielle' }, { cible: 'vilebrequin', texte: 'Vilebrequin' }] } },
  ],
  outro: { debut: 190, voixDebut: 196, voixFin: 230, titre: 'Moteur fatigué ?|*On s’en occupe.*', texte: 'Réfection moteur deux-temps et quatre-temps, à Mons.' },
};
