/**
 * Roue tout-terrain (pneu à crampons, chambre à air ou bib mousse, jante à rayons) en 3D, pour la série « pneus ».
 * Même principe que Moteur3D.tsx : tout est construit ici, rien n'est chargé de l'extérieur, aucune marque.
 * Repère : 1 unité = 100 px du dessin. La roue est coupée dans le plan qui passe par son axe, face à la caméra :
 * on voit la section du pneu en haut (faces de coupe orange) et la moitié arrière de la roue qui s'éloigne.
 * Repère local de la roue : x = axe de la roue (largeur du pneu), plan de la roue (y, z), z vers la caméra.
 * États utilisés (reelEtat.ts) : roue (vitesse), gonflage (chambre, 0 à 1), mousse (bib mousse à la place de la
 * chambre, 0 à 1), usure (crampons arrondis et plus bas), focus et étiquettes.
 */
import React, { useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry as RoundedBox } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Ambiance, camera3D, FOV, H, useMateriaux, W } from './Moteur3D';
import { etatA, type Etat, type Timeline } from './reelEtat';

const AZ = 0.5; // azimut de base de la caméra, comme dans Moteur3D.tsx
const ROT = AZ + 0.55; // roue tournée de trois quarts : la coupe reste lisible et on voit aussi le flanc et les rayons
const YC = -3.95; // centre de la roue : le haut des crampons arrive vers y = 1,4
const RC = 5.1; // rayon du sommet de la carcasse

// Profils (rayon, position dans la largeur), symétriques
const PNEU: [number, number][] = [
  [3.6, -0.64], [3.78, -0.68], [4.2, -0.78], [4.6, -0.78], [4.9, -0.66], [5.04, -0.42], [5.1, -0.15], [5.1, 0.15], [5.04, 0.42], [4.9, 0.66], [4.6, 0.78], [4.2, 0.78], [3.78, 0.68], [3.6, 0.64],
  [3.6, 0.5], [3.8, 0.52], [4.2, 0.64], [4.55, 0.64], [4.8, 0.53], [4.9, 0.34], [4.93, 0.12], [4.93, -0.12], [4.9, -0.34], [4.8, -0.53], [4.55, -0.64], [4.2, -0.64], [3.8, -0.52], [3.6, -0.5],
];
const JANTE: [number, number][] = [
  [3.0, -0.5], [3.1, -0.76], [3.82, -0.78], [3.84, -0.7], [3.58, -0.7], [3.58, -0.45], [3.3, -0.28], [3.3, 0.28], [3.58, 0.45], [3.58, 0.7], [3.84, 0.7], [3.82, 0.78], [3.1, 0.76], [3.0, 0.5],
];
/** Section de la chambre (ou du bib mousse) : ellipse qui remplit la cavité, plus petite quand elle se dégonfle. */
function chambre(gonflage: number, mousse: number, retrait = 0): [number, number][] {
  const s = 0.7 + 0.3 * Math.max(gonflage, mousse);
  const pts: [number, number][] = [];
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    pts.push([4.3 + (0.6 * s - retrait) * Math.cos(a) - 0.6 * (1 - s), (0.57 * s - retrait) * Math.sin(a)]);
  }
  return pts;
}

const hCrampon = (usure: number) => 0.3 - 0.16 * usure;
const N_RANGS = 56;

/** Angle de la roue image par image (intégrale de la vitesse). */
export function anglesRoue(tl: Timeline, cumul: Etat[]): Float64Array {
  const a = new Float64Array(tl.duree + 1);
  let s = 0;
  for (let f = 0; f <= tl.duree; f++) { a[f] = s; s += 0.012 * etatA(tl, cumul, f).etat.roue; }
  return a;
}

/** Point du repère local de la roue (largeur x, rayon r, en haut de la roue) vers le monde. */
const monde = (x: number, r: number): [number, number, number] => [x * Math.cos(ROT), YC + r, -x * Math.sin(ROT)];

/** Point d'ancrage 3D des étiquettes (côté droit de la coupe). */
export function ancrePneu(cible: string, e: Etat): [number, number, number] {
  switch (cible) {
    case 'crampon': return monde(0.5, RC + hCrampon(e.usure) * 0.7);
    case 'carcasse': case 'sommet': return monde(0.3, 5.02);
    case 'flanc': return monde(0.72, 4.35);
    case 'talon': return monde(0.62, 3.68);
    case 'jante': return monde(0.8, 3.45);
    case 'creux': return monde(0.15, 3.32);
    case 'chambre': case 'mousse': return monde(0.35, 4.28);
    case 'rayon': return monde(0.1, 2.4);
    default: return monde(0, RC);
  }
}

/** Surface de révolution d'un profil fermé, sur la moitié arrière de la roue (z ≤ 0 en repère local). */
function revolution(profil: [number, number][], segments = 180) {
  const pts = [...profil, profil[0]].map(([r, x]) => new THREE.Vector2(r, x));
  const g = new THREE.LatheGeometry(pts, segments, Math.PI / 2, Math.PI);
  g.rotateZ(-Math.PI / 2); // axe de révolution y -> x (axe de la roue)
  return g;
}
/** Faces de coupe (haut et bas de la roue) d'un profil fermé. */
function coupes(profil: [number, number][]) {
  return [1, -1].map((sg) => {
    const s = new THREE.Shape(profil.map(([r, x]) => new THREE.Vector2(x, sg * r)));
    return new THREE.ShapeGeometry(s);
  });
}

type Props = { e: Etat; f: number; poids: (nom: string) => number; secousse: number; angle: number };

const Scene: React.FC<Props> = ({ e, f, poids, secousse, angle }) => {
  const mat0 = useMateriaux();
  const propres = useMemo(() => {
    const m = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial({ envMapIntensity: 1.4, ...o });
    return {
      gomme: m({ color: '#2A2B2E', metalness: 0, roughness: 0.78, side: THREE.DoubleSide }),
      crampon: m({ color: '#2E2F33', metalness: 0, roughness: 0.72 }),
      chambre: m({ color: '#3C3E42', metalness: 0, roughness: 0.55, clearcoat: 0.3, side: THREE.DoubleSide }),
      mousse: m({ color: '#56585D', metalness: 0, roughness: 1, side: THREE.DoubleSide }),
      jante: m({ color: '#C3C7CD', metalness: 0.75, roughness: 0.28, clearcoat: 0.5, side: THREE.DoubleSide }),
      rayon: m({ color: '#B9BEC5', metalness: 0.9, roughness: 0.2 }),
      coupe: m({ color: '#DDE0E4', metalness: 0.3, roughness: 0.45, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
      coupeGomme: m({ color: '#EA580C', metalness: 0.1, roughness: 0.6, side: THREE.DoubleSide, envMapIntensity: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
      coupeChambre: m({ color: '#FDBA74', metalness: 0, roughness: 0.7, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
    };
  }, [mat0]);
  const geo = useMemo(() => ({
    pneu: revolution(PNEU), coupePneu: coupes(PNEU),
    jante: revolution(JANTE), coupeJante: coupes(JANTE),
  }), []);
  const gon = Math.round(Math.max(e.gonflage, e.mousse) * 20) / 20;
  const plein = e.mousse > 0.5;
  const geoCh = useMemo(() => {
    const p = chambre(gon, gon);
    // chambre : paroi fine et creuse (anneau) ; bib mousse : section pleine
    const coupe = [1, -1].map((sg) => {
      const sh = new THREE.Shape(p.map(([r, x]) => new THREE.Vector2(x, sg * r)));
      if (!plein) sh.holes.push(new THREE.Path(chambre(gon, gon, 0.05).map(([r, x]) => new THREE.Vector2(x, sg * r))));
      return new THREE.ShapeGeometry(sh);
    });
    return { ch: revolution(p, 120), coupe };
  }, [gon, plein]);

  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const c3 = camera3D(e, f, secousse);
  cam.position.copy(c3.position);
  cam.quaternion.copy(c3.quaternion);
  cam.fov = FOV;
  cam.updateProjectionMatrix();

  const focusActif = e.focus.length > 0;
  const accent = (base: THREE.Material, nom: string) => {
    const w = focusActif ? poids(nom) : 0;
    if (w < 0.01) return base;
    const c2 = base.clone() as THREE.MeshPhysicalMaterial;
    if ('emissive' in c2) { c2.emissive = new THREE.Color('#FF5A00'); c2.emissiveIntensity = 0.32 * w; }
    return c2;
  };
  const matChambre = useMemo(() => propres.chambre.clone(), [propres]);
  matChambre.color = new THREE.Color('#3C3E42').lerp(new THREE.Color('#5E6066'), e.mousse);
  matChambre.roughness = 0.55 + 0.45 * e.mousse;
  const matCoupeCh = useMemo(() => propres.coupeChambre.clone(), [propres]);
  matCoupeCh.color = new THREE.Color('#2A2B2F').lerp(new THREE.Color('#8A8C92'), e.mousse);

  // Crampons : rangs alternés (un au centre et deux aux épaules, puis deux intermédiaires), sur la moitié arrière.
  const h = hCrampon(e.usure);
  const crampons: { x: number; phi: number; r: number; incl: number; k: number }[] = [];
  for (let i = 0; i < N_RANGS; i++) {
    const phi = angle + (i / N_RANGS) * Math.PI * 2;
    const c = Math.cos(phi);
    if (c > 0.02) continue; // moitié avant : coupée
    const xs = i % 2 === 0 ? [[0, RC, 0], [-0.6, 4.98, -0.5], [0.6, 4.98, 0.5]] : [[-0.3, 5.08, -0.15], [0.3, 5.08, 0.15]];
    xs.forEach(([x, r, incl], k) => crampons.push({ x, phi, r, incl, k: i * 3 + k }));
  }
  const rayons = Array.from({ length: 36 }, (_, i) => angle + (i / 36) * Math.PI * 2 + 0.04).filter((p) => Math.cos(p) < -0.02);

  return (
    <>
      <Ambiance />
      <ambientLight intensity={0.3} />
      <directionalLight position={[6, 12, 9]} intensity={2.2} />
      <directionalLight position={[-8, 4, -6]} intensity={0.8} color="#FFE2CC" />
      <directionalLight position={[0, -6, 8]} intensity={0.35} color="#DDE6FF" />

      <group position={[0, YC, 0]} rotation-y={ROT}>
        {/* Carcasse (flancs, sommet, talons) et ses faces de coupe */}
        <mesh geometry={geo.pneu} material={accent(propres.gomme, ['flanc', 'carcasse'].find((n) => focusActif && poids(n) > 0.01) ?? 'carcasse')} />
        {geo.coupePneu.map((g, i) => <mesh key={i} geometry={g} material={propres.coupeGomme} />)}

        {/* Chambre à air ou bib mousse */}
        <mesh geometry={geoCh.ch} material={accent(matChambre, e.mousse > 0.5 ? 'mousse' : 'chambre')} />
        {geoCh.coupe.map((g, i) => <mesh key={i} geometry={g} material={matCoupeCh} />)}

        {/* Jante */}
        <mesh geometry={geo.jante} material={accent(propres.jante, 'jante')} />
        {geo.coupeJante.map((g, i) => <mesh key={i} geometry={g} material={propres.coupe} />)}

        {/* Crampons (arêtes vives quand ils sont neufs, arrondis quand ils sont usés) */}
        {crampons.map((c) => (
          <group key={c.k} position={[c.x, -c.r * Math.sin(c.phi), c.r * Math.cos(c.phi)]} rotation-x={c.phi + Math.PI / 2}>
            <mesh position={[0, h / 2 - 0.02, 0]} rotation-z={-c.incl} material={accent(propres.crampon, 'crampon')}>
              <primitive object={cube(h, e.usure)} attach="geometry" />
            </mesh>
          </group>
        ))}

        {/* Rayons (partent de la jante vers le moyeu, croisés) */}
        {rayons.map((p, i) => {
          const sg = i % 2 === 0 ? 1 : -1, r0 = 3.05, r1 = 0.9;
          const a = new THREE.Vector3(sg * 0.12, -r0 * Math.sin(p), r0 * Math.cos(p));
          const b = new THREE.Vector3(sg * 0.75, -r1 * Math.sin(p + sg * 0.25), r1 * Math.cos(p + sg * 0.25));
          const mid = a.clone().add(b).multiplyScalar(0.5), dir = b.clone().sub(a);
          const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
          return (
            <group key={i}>
              <mesh position={mid} quaternion={q} material={accent(propres.rayon, 'rayon')}>
                <cylinderGeometry args={[0.035, 0.035, dir.length(), 8]} />
              </mesh>
              <mesh position={a} quaternion={q} material={mat0.acier}>
                <cylinderGeometry args={[0.07, 0.07, 0.22, 8]} />
              </mesh>
            </group>
          );
        })}
      </group>
    </>
  );
};

/** Crampon : pavé à arêtes vives, qui s'arrondissent avec l'usure (cache par hauteur et usure). */
const cacheCubes = new Map<string, THREE.BufferGeometry>();
function cube(h: number, usure: number) {
  const k = `${Math.round(h * 100)}|${Math.round(usure * 10)}`;
  if (!cacheCubes.has(k)) {
    const rayon = Math.min(0.02 + 0.09 * usure, h / 2 - 0.005);
    cacheCubes.set(k, new RoundedBox(0.34, h, 0.3, rayon));
  }
  return cacheCubes.get(k)!;
}
/** Calque 3D plein cadre, fondu en haut (sous-titres) et en bas (puces), comme Moteur3D. */
export const Pneu3D: React.FC<Props & { opacite: number }> = ({ opacite, ...p }) => (
  <div style={{
    position: 'absolute', inset: 0, opacity: opacite,
    WebkitMaskImage: 'linear-gradient(to bottom, transparent 23%, #000 29%, #000 82%, transparent 87%)',
    maskImage: 'linear-gradient(to bottom, transparent 23%, #000 29%, #000 82%, transparent 87%)',
  }}>
    <ThreeCanvas width={W} height={H} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} camera={{ fov: FOV, near: 0.1, far: 200 }}>
      <Scene {...p} />
    </ThreeCanvas>
  </div>
);
