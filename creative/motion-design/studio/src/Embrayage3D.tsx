/**
 * Embrayage multidisque à bain d'huile en 3D, vu en écorché, pour la série « embrayage ».
 * Même principe que Moteur3D.tsx : tout est construit ici, rien n'est chargé de l'extérieur, aucune marque.
 * Repère : 1 unité = 100 px du dessin ; axe de l'embrayage vertical (y). De bas en haut : couronne primaire (entraînée
 * par le vilebrequin), cloche à fentes, empilage de disques garnis (crabots dans les fentes de la cloche) et de disques
 * lisses (dents intérieures dans la noix cannelée), plateau de pression serré par des ressorts hélicoïdaux ;
 * la tige de débrayage monte dans l'arbre de boîte et soulève le plateau quand on tire le levier.
 * États utilisés (reelEtat.ts) : roue (vitesse moteur), debraye (levier tiré, 0 à 1), patine (glissement), usure
 * (garnitures), chaleurDisque (échauffement), demonte (empilage éclaté vers le haut), focus et étiquettes.
 */
import React, { useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Ambiance, camera3D, couronne, DIR_CAM, facesCoupe, FOV, H, ressort, useMateriaux, W } from './Moteur3D';
import { etatA, type Etat, type Timeline } from './reelEtat';

const E = {
  y0: -0.2, rCloche: 2.62, ep: 0.1, fond: 0.16, hCloche: 2.05, doigts: 12,
  rGarniOut: 2.38, rGarniIn: 1.62, rCrabot: 2.58, rLisseOut: 2.32, rLisseIn: 1.34, rNoix: 1.26,
  nGarnis: 7, lisse: 0.07, rRessorts: 0.78, nRessorts: 5, rArbre: 0.32, rTige: 0.11,
};
const OUV = 1.9; // ouverture de l'écorché (radians), face à la caméra
const garniEp = (usure: number) => 0.17 - 0.07 * usure;
const jeuDebraye = (d: number) => 0.055 * d;
const ouvert = (a: number) => Math.abs((((a - DIR_CAM + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) - Math.PI) < OUV / 2 + 0.08;

/** Angles de la cloche (côté moteur) et de la noix (côté roue), image par image. */
export function anglesEmbrayage(tl: Timeline, cumul: Etat[]) {
  const cloche = new Float64Array(tl.duree + 1), noix = new Float64Array(tl.duree + 1);
  let a = 0, b = 0;
  for (let f = 0; f <= tl.duree; f++) {
    cloche[f] = a; noix[f] = b;
    const e = etatA(tl, cumul, f).etat;
    const v = 0.07 * e.roue;
    a += v;
    b += v * (1 - Math.max(e.debraye, 0.55 * e.patine));
  }
  return { cloche, noix };
}

/** Hauteurs de l'empilage (bas de chaque disque), plateau compris. */
function empilage(e: Etat) {
  const g = garniEp(e.usure), j = jeuDebraye(e.debraye);
  const base = E.y0 + E.fond + 0.02;
  const disques: { y: number; garni: boolean; h: number }[] = [];
  let y = base;
  for (let i = 0; i < E.nGarnis * 2 - 1; i++) {
    const garni = i % 2 === 0, h = garni ? g : E.lisse;
    // éclaté : chaque disque monte d'autant plus qu'il est haut dans la pile
    disques.push({ y: y + 0.55 * i * e.demonte, garni, h });
    y += h + j;
  }
  const plateau = y + 0.02 + 0.55 * (E.nGarnis * 2 - 1) * e.demonte + 0.6 * e.demonte;
  return { disques, plateau, haut: y };
}

/** Point d'ancrage 3D des étiquettes. */
export function ancreEmbrayage(cible: string, e: Etat): [number, number, number] {
  const s = empilage(e);
  const cote = (r: number, y: number): [number, number, number] => [r * Math.cos(DIR_CAM + OUV / 2 + 0.2), y, -r * Math.sin(DIR_CAM + OUV / 2 + 0.2)];
  const d = (i: number) => s.disques[Math.min(i, s.disques.length - 1)];
  // face de coupe du côté droit de l'image (angle DIR_CAM + OUV / 2) : les repères s'y posent
  const face = (r: number, y: number): [number, number, number] => [r * Math.cos(DIR_CAM + OUV / 2 - 0.03), y, -r * Math.sin(DIR_CAM + OUV / 2 - 0.03)];
  const mG = (E.rGarniIn + E.rGarniOut) / 2, mL = (E.rLisseIn + E.rLisseOut) / 2;
  switch (cible) {
    case 'cloche': return cote(E.rCloche, E.y0 + 1.3);
    case 'couronne': case 'pignon': return cote(2.95, E.y0 - 0.35);
    case 'garni': case 'disque': return face(mG, d(6).y + d(6).h / 2);
    case 'garniture': return face(mG + 0.2, d(8).y + d(8).h / 2);
    case 'lisse': return face(mL, d(9).y + E.lisse / 2);
    case 'crabot': case 'fente': return cote(E.rCrabot, d(4).y);
    case 'noix': return face((E.rArbre + E.rNoix) / 2, E.y0 + 1.0);
    case 'plateau': return face(1.6, s.plateau + 0.1);
    case 'ressort': return [E.rRessorts * Math.cos(DIR_CAM + 0.6), s.plateau + 0.7, -E.rRessorts * Math.sin(DIR_CAM + 0.6)];
    case 'tige': return [E.rTige, E.y0 - 1.2, 0.35];
    case 'arbre': return face((E.rTige + E.rArbre) / 2, E.y0 - 1.7);
    case 'huile': return cote(2.0, E.y0 + 0.3);
    default: return [0, s.plateau, 0];
  }
}

/** Roue dentée pleine (couronne primaire), extrudée verticalement de y = 0 à y = h. */
function dentee(rPied: number, rTete: number, n: number, h: number, rTrou: number) {
  const s = new THREE.Shape();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, p = (Math.PI * 2) / n;
    const pts: [number, number][] = [[rPied, a], [rTete, a + p * 0.18], [rTete, a + p * 0.48], [rPied, a + p * 0.66]];
    pts.forEach(([r, b], k) => (i === 0 && k === 0 ? s.moveTo(r * Math.cos(b), r * Math.sin(b)) : s.lineTo(r * Math.cos(b), r * Math.sin(b))));
  }
  s.closePath();
  s.holes.push(new THREE.Path().absarc(0, 0, rTrou, 0, Math.PI * 2, true));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    s.holes.push(new THREE.Path().absarc(1.7 * Math.cos(a), 1.7 * Math.sin(a), 0.28, 0, Math.PI * 2, true));
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1, curveSegments: 64 });
  g.rotateX(-Math.PI / 2);
  return g;
}

const cacheRessorts = new Map<number, THREE.BufferGeometry>();
function ressortGeo(h: number) {
  const k = Math.round(h * 200);
  if (!cacheRessorts.has(k)) cacheRessorts.set(k, ressort(0.2, k / 200, 5));
  return cacheRessorts.get(k)!;
}

type Props = { e: Etat; f: number; poids: (nom: string) => number; secousse: number; cloche: number; noix: number };

const Scene: React.FC<Props> = ({ e, f, poids, secousse, cloche, noix }) => {
  const mat0 = useMateriaux();
  const mat = useMemo(() => {
    const coupe = mat0.coupe.clone();
    coupe.polygonOffset = true; coupe.polygonOffsetFactor = -2; coupe.polygonOffsetUnits = -2;
    return { ...mat0, coupe };
  }, [mat0]);
  const propres = useMemo(() => {
    const m = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial({ envMapIntensity: 1.6, ...o });
    return {
      alu: m({ color: '#BFC3C9', metalness: 0.6, roughness: 0.34 }),
      aluSombre: m({ color: '#8C9198', metalness: 0.55, roughness: 0.4 }),
      garni: m({ color: '#6B5340', metalness: 0.05, roughness: 0.92 }),
      ame: m({ color: '#9EA3AA', metalness: 0.7, roughness: 0.35 }),
      lisse: m({ color: '#D3D7DC', metalness: 0.9, roughness: 0.16, clearcoat: 0.5 }),
      plateau: m({ color: '#B3B8BF', metalness: 0.65, roughness: 0.3, clearcoat: 0.4 }),
    };
  }, []);
  const g = garniEp(e.usure);
  const geo = useMemo(() => ({
    fond: couronne(E.rArbre + 0.05, E.rCloche, E.fond, OUV),
    coupeFond: facesCoupe(E.rArbre + 0.05, E.rCloche, E.fond, OUV),
    couronneP: dentee(2.86, 3.05, 64, 0.34, E.rArbre + 0.05),
    noix: couronne(E.rArbre + 0.02, E.rNoix, 2.0, OUV),
    coupeNoix: facesCoupe(E.rArbre + 0.02, E.rNoix, 2.0, OUV),
    lisse: couronne(E.rLisseIn, E.rLisseOut, E.lisse, OUV),
    coupeLisse: facesCoupe(E.rLisseIn, E.rLisseOut, E.lisse, OUV),
    plateau: couronne(0.5, E.rLisseOut, 0.2, OUV),
    coupePlateau: facesCoupe(0.5, E.rLisseOut, 0.2, OUV),
    arbre: couronne(E.rTige + 0.03, E.rArbre, 3.2, OUV),
    coupeArbre: facesCoupe(E.rTige + 0.03, E.rArbre, 3.2, OUV),
  }), []);
  const garniGeo = useMemo(() => ({
    ame: couronne(E.rGarniIn, E.rGarniOut, 0.035, OUV),
    garniture: couronne(E.rGarniIn + 0.04, E.rGarniOut - 0.03, (g - 0.035) / 2, OUV),
    coupe: facesCoupe(E.rGarniIn, E.rGarniOut, g, OUV),
  }), [g]);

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

  // Garnitures qui chauffent en patinant ; disques lisses qui bleuissent
  const matGarni = useMemo(() => propres.garni.clone(), [propres]);
  matGarni.color = new THREE.Color('#6B5340').lerp(new THREE.Color('#2A211B'), 0.6 * e.chaleurDisque);
  matGarni.emissive = new THREE.Color('#FF3D00');
  matGarni.emissiveIntensity = 0.5 * e.chaleurDisque * (0.9 + 0.1 * Math.sin(f / 4));
  const wGarni = focusActif ? poids('garni') : 0;
  if (wGarni > 0.01 && e.chaleurDisque < 0.05) { matGarni.emissive = new THREE.Color('#FF5A00'); matGarni.emissiveIntensity = 0.32 * wGarni; }
  const matLisse = useMemo(() => propres.lisse.clone(), [propres]);
  matLisse.color = new THREE.Color('#D3D7DC').lerp(new THREE.Color('#5B5F86'), 0.55 * e.chaleurDisque);
  const wLisse = focusActif ? poids('lisse') : 0;
  matLisse.emissive = new THREE.Color('#FF5A00');
  matLisse.emissiveIntensity = 0.3 * wLisse;

  const s = empilage(e);
  const yRessortBas = s.plateau + 0.2, hRessort = 1.0 - 0.12 * e.debraye;
  const yBride = yRessortBas + hRessort;
  const yTigeHaut = s.plateau + 0.1;
  const yNoixHaut = E.y0 + E.fond + 2.0;

  // Éléments qui tournent : angles (repère de la forme) ; ceux qui passent dans l'écorché sont masqués.
  const doigts = Array.from({ length: E.doigts }, (_, i) => cloche + (i / E.doigts) * Math.PI * 2 + Math.PI / E.doigts);
  const crabots = Array.from({ length: E.doigts }, (_, i) => cloche + (i / E.doigts) * Math.PI * 2);
  const cannelures = Array.from({ length: 24 }, (_, i) => noix + (i / 24) * Math.PI * 2);
  const vis = Array.from({ length: E.nRessorts }, (_, i) => noix + (i / E.nRessorts) * Math.PI * 2 + 0.3);
  const pos = (r: number, a: number, y: number): [number, number, number] => [r * Math.cos(a), y, -r * Math.sin(a)];

  return (
    <>
      <Ambiance />
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 12, 9]} intensity={2.2} />
      <directionalLight position={[-8, 4, -6]} intensity={0.8} color="#FFE2CC" />
      <directionalLight position={[0, -6, 8]} intensity={0.35} color="#DDE6FF" />

      {/* Arbre primaire de boîte en écorché, tige de débrayage dedans */}
      <mesh position={[0, E.y0 - 1.2, 0]} geometry={geo.arbre} material={accent(mat.acierSombre, 'arbre')} />
      {geo.coupeArbre.map((gg, i) => <mesh key={i} position={[0, E.y0 - 1.2, 0]} geometry={gg} material={mat.coupe} />)}
      <mesh position={[0, (E.y0 - 2.0 + yTigeHaut) / 2, 0]} material={accent(mat.acier, 'tige')}>
        <cylinderGeometry args={[E.rTige, E.rTige, yTigeHaut - (E.y0 - 2.0), 24]} />
      </mesh>

      {/* Couronne primaire (entraînée par le vilebrequin), solidaire de la cloche */}
      <mesh position={[0, E.y0 - 0.38, 0]} rotation-y={cloche} geometry={geo.couronneP} material={accent(mat.acier, 'couronne')} />

      {/* Cloche : fond en écorché et doigts entre les fentes */}
      <mesh position={[0, E.y0, 0]} geometry={geo.fond} material={accent(propres.alu, 'cloche')} />
      {geo.coupeFond.map((gg, i) => <mesh key={i} position={[0, E.y0, 0]} geometry={gg} material={mat.coupe} />)}
      {doigts.filter((a) => !ouvert(a)).map((a, i) => (
        <mesh key={i} position={pos(E.rCloche - E.ep / 2, a, E.y0 + E.fond + E.hCloche / 2)} rotation-y={a} material={accent(propres.alu, 'cloche')}>
          <boxGeometry args={[E.ep * 1.6, E.hCloche, 0.95]} />
        </mesh>
      ))}

      {/* Noix cannelée (côté boîte) */}
      <mesh position={[0, E.y0 + E.fond, 0]} geometry={geo.noix} material={accent(propres.aluSombre, 'noix')} />
      {geo.coupeNoix.map((gg, i) => <mesh key={i} position={[0, E.y0 + E.fond, 0]} geometry={gg} material={mat.coupe} />)}
      {cannelures.filter((a) => !ouvert(a)).map((a, i) => (
        <mesh key={i} position={pos(E.rNoix + 0.04, a, E.y0 + E.fond + 1.0)} rotation-y={a} material={accent(propres.aluSombre, 'noix')}>
          <boxGeometry args={[0.1, 2.0, 0.12]} />
        </mesh>
      ))}

      {/* Empilage : disques garnis (crabots dans les fentes de la cloche) et disques lisses (dents dans la noix) */}
      {s.disques.map((d, i) => d.garni ? (
        <group key={i} position={[0, d.y, 0]}>
          <mesh geometry={garniGeo.garniture} material={accent(matGarni, 'garniture')} />
          <mesh position={[0, (g - 0.035) / 2, 0]} geometry={garniGeo.ame} material={propres.ame} />
          <mesh position={[0, (g + 0.035) / 2, 0]} geometry={garniGeo.garniture} material={accent(matGarni, 'garniture')} />
          {garniGeo.coupe.map((gg, k) => <mesh key={k} geometry={gg} material={mat.coupe} />)}
          {crabots.filter((a) => !ouvert(a)).map((a, k) => (
            <mesh key={k} position={pos((E.rGarniOut + E.rCrabot) / 2, a, g / 2)} rotation-y={a} material={propres.ame}>
              <boxGeometry args={[E.rCrabot - E.rGarniOut + 0.08, 0.035, 0.42]} />
            </mesh>
          ))}
        </group>
      ) : (
        <group key={i} position={[0, d.y, 0]}>
          <mesh geometry={geo.lisse} material={matLisse} />
          {geo.coupeLisse.map((gg, k) => <mesh key={k} geometry={gg} material={mat.coupe} />)}
          {cannelures.filter((_, k) => k % 2 === 0).filter((a) => !ouvert(a)).map((a, k) => (
            <mesh key={k} position={pos(E.rLisseIn - 0.03, a + 0.13, E.lisse / 2)} rotation-y={a + 0.13} material={matLisse}>
              <boxGeometry args={[0.1, E.lisse, 0.13]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Plateau de pression, ressorts et vis (tournent avec la noix) */}
      <mesh position={[0, s.plateau, 0]} geometry={geo.plateau} material={accent(propres.plateau, 'plateau')} />
      {geo.coupePlateau.map((gg, i) => <mesh key={i} position={[0, s.plateau, 0]} geometry={gg} material={mat.coupe} />)}
      <mesh position={[0, s.plateau + 0.05, 0]} material={mat.acier}>
        <cylinderGeometry args={[0.5, 0.5, 0.1, 32]} />
      </mesh>
      {vis.map((a, i) => (
        <group key={i} position={pos(E.rRessorts, a, 0)}>
          <mesh position={[0, yRessortBas, 0]} material={accent(mat.ressort, 'ressort')} geometry={ressortGeo(hRessort)} />
          {e.demonte < 0.05 ? <mesh position={[0, (yNoixHaut + yBride) / 2, 0]} material={mat.acierSombre}>
            <cylinderGeometry args={[0.07, 0.07, Math.max(0.01, yBride - yNoixHaut), 12]} />
          </mesh> : null}
          <mesh position={[0, yBride + 0.03, 0]} material={mat.acier}>
            <cylinderGeometry args={[0.26, 0.26, 0.06, 24]} />
          </mesh>
          <mesh position={[0, yBride + 0.13, 0]} material={mat.acierSombre}>
            <cylinderGeometry args={[0.13, 0.13, 0.14, 6]} />
          </mesh>
        </group>
      ))}
    </>
  );
};

/** Calque 3D plein cadre, fondu en haut (sous-titres) et en bas (puces), comme Moteur3D. */
export const Embrayage3D: React.FC<Props & { opacite: number }> = ({ opacite, ...p }) => (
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
