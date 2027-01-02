/**
 * État visuel des réels « série piston », image par image.
 * Module pur (sans React ni Remotion) : utilisé par la composition et par le script de rendu (bruitages calés sur l'image).
 */

export type Etiquette = { cible: string; texte: string };

export type Etat = {
  zoom: number; cx: number; cy: number;
  culasse: number; cylindre: number; murs: number; bas: number; piston: number; pistonDy: number; bielle: number;
  segments: number; coupes: number; axe: number; clips: number;
  regime: number; angle: number; gaz: number; pression: number; chaleur: number;
  fumee: number; huile: number; fuite: number; racle: number; claquement: number;
  flecheCombustion: number; rotation: number;
  outilCompression: number; aiguille: number; bougie: number;
  alesage: number; alesageH: number; micrometre: number; jauge: number;
  compteTours: number; tours: number; varie: number;
  loupe: number; fleche: number; couple: number; vidange: number; stop: number; rayures: number;
  /** Scènes amortisseur et frein (0 par défaut : sans effet sur le moteur). */
  course: number; rebond: number; precharge: number; flux: number; fuiteHuile: number; reglage: number;
  serrage: number; usure: number; chaleurDisque: number; bulles: number; liquide: number; roue: number; demonte: number;
  /** Scène embrayage : levier tiré (0 à 1), glissement des disques. */
  debraye: number; patine: number;
  /** Scène pneu : gonflage de la chambre, bib mousse à la place de la chambre. */
  gonflage: number; mousse: number;
  etiquettes: Etiquette[]; puces: string[]; focus: string[];
};

export type Son = { type: string; a: number };
export type Ligne = {
  /** Fraction de la phrase (0 à 1) où doit tomber une explosion. */
  combustion?: number; debut: number; fin: number; voixDebut: number; voixFin: number; texte: string; etat: Partial<Etat>; lent?: string[]; sons?: Son[] };
export type Timeline = {
  id: string; numero: string; titre: string; serie?: string; total?: number; fps: number; duree: number; depart?: Partial<Etat>;
  lignes: Ligne[];
  outro: { debut: number; voixDebut: number; voixFin: number; titre: string; texte: string };
  audio?: string;
  /** '3d' : moteur en 3D (Moteur3D.tsx) au lieu du dessin au trait. */
  rendu?: '2d' | '3d';
  /** Pièce montrée en 3D (par défaut : le moteur). */
  scene?: 'moteur' | 'amortisseur' | 'frein' | 'embrayage' | 'pneu';
};

export const DEFAUT: Etat = {
  zoom: 0.88, cx: 540, cy: 728,
  culasse: 0, cylindre: 0, murs: 1, bas: 1, piston: 1, pistonDy: 0, bielle: 1,
  segments: 0, coupes: 0, axe: 0, clips: 0,
  regime: 0, angle: 0, gaz: 0, pression: 0, chaleur: 0,
  fumee: 0, huile: 0, fuite: 0, racle: 0, claquement: 0,
  flecheCombustion: 0, rotation: 0,
  outilCompression: 0, aiguille: 0, bougie: 0,
  alesage: 0, alesageH: 0, micrometre: 0, jauge: 0,
  compteTours: 0, tours: 0, varie: 0,
  loupe: 0, fleche: 0, couple: 0, vidange: 0, stop: 0, rayures: 0,
  course: 0, rebond: 0, precharge: 0, flux: 0, fuiteHuile: 0, reglage: 0,
  serrage: 0, usure: 0, chaleurDisque: 0, bulles: 0, liquide: 0, roue: 0, demonte: 0,
  debraye: 0, patine: 0,
  gonflage: 1, mousse: 0,
  etiquettes: [], puces: [], focus: [],
};

/** Durée d'une transition ordinaire (images). */
export const TRANSITION = 20;

const lisse = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

/** États cumulés : E[0] avant la première phrase, E[k + 1] après la phrase k. */
export function etatsCumules(tl: Timeline): Etat[] {
  const out: Etat[] = [{ ...DEFAUT, ...(tl.depart ?? {}) }];
  for (const l of tl.lignes) out.push({ ...out[out.length - 1], ...l.etat });
  return out;
}

export type Instant = { etat: Etat; avant: Etat; ligne: number; t: number; depuis: number };

export function etatA(tl: Timeline, cumul: Etat[], f: number): Instant {
  let k = -1;
  for (let i = 0; i < tl.lignes.length; i++) if (f >= tl.lignes[i].debut) k = i;
  if (k < 0) return { etat: cumul[0], avant: cumul[0], ligne: -1, t: 1, depuis: f };
  const l = tl.lignes[k];
  const a = cumul[k], b = cumul[k + 1];
  const t = lisse((f - l.debut) / TRANSITION);
  const tLent = lisse((f - l.debut) / Math.max(1, l.voixFin - l.debut));
  const lents = new Set(l.lent ?? []);
  const e = { ...b } as Record<string, unknown>;
  for (const cle of Object.keys(b)) {
    const va = (a as Record<string, unknown>)[cle], vb = (b as Record<string, unknown>)[cle];
    if (typeof va === 'number' && typeof vb === 'number') {
      const tt = lents.has(cle) ? tLent : t;
      e[cle] = va + (vb - va) * tt;
    }
  }
  return { etat: e as Etat, avant: a, ligne: k, t, depuis: f - l.debut };
}

/** Angle du vilebrequin pour chaque image (intégrale du régime, en degrés par image). */
export function angles(tl: Timeline, cumul: Etat[]): Float64Array {
  const th = new Float64Array(tl.duree + 1);
  let somme = 0;
  for (let f = 0; f <= tl.duree; f++) {
    const e = etatA(tl, cumul, f).etat;
    th[f] = somme + e.angle;
    somme += e.regime;
  }
  // Calage des explosions : une phrase peut demander qu'une combustion tombe à un moment précis
  // (fraction de la phrase). Le moteur accélère un peu avant, sans jamais tourner à l'envers.
  const ajout = new Float64Array(tl.duree + 1);
  tl.lignes.forEach((l, k) => {
    if (typeof l.combustion !== 'number') return;
    const cible = Math.round(l.voixDebut + l.combustion * (l.voixFin - l.voixDebut));
    if (cible > tl.duree) return;
    const m = (((th[cible] + ajout[cible]) % 720) + 720) % 720;
    const d = (((356 - m) % 720) + 720) % 720;
    const depuis = k > 0 ? tl.lignes[k - 1].debut : 0;
    for (let f = depuis; f <= tl.duree; f++) {
      const u = f >= cible ? 1 : (f - depuis) / Math.max(1, cible - depuis);
      ajout[f] += d * u * u * (3 - 2 * u);
    }
  });
  for (let f = 0; f <= tl.duree; f++) th[f] += ajout[f];
  return th;
}
