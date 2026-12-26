/**
 * Amortisseur arrière (monoamortisseur à réservoir séparé) en 3D, vu en écorché, pour la série « amortisseurs ».
 * Même principe que Moteur3D.tsx : tout est construit ici, rien n'est chargé de l'extérieur, aucune marque.
 * Repère : 1 unité = 100 px du dessin ; y vers le haut. Fixation haute (cadre) immobile, chape basse (biellette) mobile.
 * États utilisés (reelEtat.ts) : course (enfoncement 0 à 1), rebond (amplitude d'oscillation), precharge, flux (huile
 * qui traverse les clapets), fuiteHuile, reglage (tours des molettes), focus et étiquettes.
 */
import React, { useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Ambiance, camera3D, couronne, DIR_CAM, facesCoupe, FOV, H, useMateriaux, W } from './Moteur3D';
import type { Etat } from './reelEtat';

const borne = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const A = {
  yHaut: 7.0, yCapot: 6.55, yCorps: 2.95, rCorps: 0.64, rInt: 0.5, rTige: 0.16,
  rRessort: 0.95, fil: 0.12, spires: 8,
  xRes: 1.78, rRes: 0.42, yResBas: 4.3, yResHaut: 6.7,
};

/** Position de la chape basse (enfoncement 0 à 1) à l'image f, et sa vitesse. */
export function courseA(e: Etat, f: number) {
  const c = (g: number) => borne(e.course + e.rebond * 0.42 * Math.sin(g / 6.5) * (0.75 + 0.25 * Math.sin(g / 23)));
  return { c: c(f), v: c(f + 1) - c(f) };
}
const dyChape = (c: number) => 1.3 * c;
const yPiston = (c: number) => 4.15 + dyChape(c);
const ySiegeBas = (c: number) => 1.12 + dyChape(c);
const ySiegeHaut = (p: number) => 5.55 - 0.22 * p;
const yFlottant = (c: number) => 5.25 + 0.38 * c;

/** Point d'ancrage 3D des étiquettes. */
export function ancreAmortisseur(cible: string, e: Etat, f: number): [number, number, number] {
  const { c } = courseA(e, f);
  switch (cible) {
    case 'ressort': return [A.rRessort + A.fil, (ySiegeBas(c) + ySiegeHaut(e.precharge)) / 2 - 0.4, 0];
    case 'tige': return [A.rTige, 2.35 + dyChape(c) * 0.5, 0.3];
    case 'piston': return [A.rInt, yPiston(c), 0.2];
    case 'clapets': return [0.4, yPiston(c) + 0.2, 0.25];
    case 'huile': return [0.35, 5.6, 0.2];
    case 'corps': return [A.rCorps, 3.6, 0];
    case 'joint': return [A.rInt, A.yCorps + 0.15, 0.2];
    case 'reservoir': return [A.xRes + A.rRes, 4.8, 0];
    case 'azote': return [A.xRes + A.rRes, 6.25, 0];
    case 'flottant': return [A.xRes + A.rRes, yFlottant(c), 0];
    case 'precharge': return [1.12, ySiegeHaut(e.precharge) + 0.08, 0];
    case 'compression': return [A.xRes + 0.2, A.yResHaut + 0.2, 0];
    case 'detente': return [-0.62, 0.45 + dyChape(c), 0.2];
    case 'chape': return [0.45, 0.4 + dyChape(c), 0.3];
    default: return [A.rCorps, 4.5, 0];
  }
}

/** Anneau plein (sans écorché), extrudé verticalement de y = 0 à y = h. */
function anneau(rIn: number, rOut: number, h: number, segments = 96) {
  const s = new THREE.Shape();
  s.absarc(0, 0, rOut, 0, Math.PI * 2, false);
  s.holes.push(new THREE.Path().absarc(0, 0, rIn, 0, Math.PI * 2, true));
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2, curveSegments: segments });
  g.rotateX(-Math.PI / 2);
  return g;
}

/** Ressort hélicoïdal de hauteur h, coupé du côté de la caméra comme le corps (écorché) : spires et faces de coupe. */
function helice(r: number, fil: number, spires: number, h: number, ouverture = 1.7) {
  const n = spires * 72;
  const pt = (t: number) => {
    const a = t * spires * Math.PI * 2;
    // spires d'extrémité rapprochées (posées à plat sur les coupelles)
    const y = t < 0.06 ? t * 0.35 : t > 0.94 ? 1 - (1 - t) * 0.35 : 0.021 + ((t - 0.06) / 0.88) * 0.958;
    return { a, p: new THREE.Vector3(r * Math.cos(a), fil + y * (h - 2 * fil), -r * Math.sin(a)) };
  };
  const ouvert = (a: number) => Math.abs(((a - DIR_CAM + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI) < ouverture / 2;
  const tubes: THREE.BufferGeometry[] = [], faces: THREE.BufferGeometry[] = [];
  let cur: THREE.Vector3[] = [];
  const fermer = () => {
    if (cur.length > 3) {
      tubes.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cur), cur.length * 2, fil, 12, false));
      for (const [a, b] of [[cur[1], cur[0]], [cur[cur.length - 2], cur[cur.length - 1]]]) {
        const d = b.clone().sub(a).normalize();
        const c = new THREE.CircleGeometry(fil, 16);
        c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d));
        c.translate(b.x, b.y, b.z);
        faces.push(c);
      }
    }
    cur = [];
  };
  for (let i = 0; i <= n; i++) {
    const { a, p } = pt(i / n);
    if (ouvert(a)) fermer(); else cur.push(p);
  }
  fermer();
  return { spires: mergeGeometries(tubes), faces: mergeGeometries(faces) };
}

/** Molette crantée (axe y). */
function molette(r: number, h: number) {
  const s = new THREE.Shape();
  const n = 24;
  for (let i = 0; i <= n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r * 0.9 : r;
    if (i === 0) s.moveTo(rr * Math.cos(a), rr * Math.sin(a)); else s.lineTo(rr * Math.cos(a), rr * Math.sin(a));
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 1 });
  g.rotateX(-Math.PI / 2);
  return g;
}

type Props = { e: Etat; f: number; poids: (nom: string) => number; secousse: number };

const Scene: React.FC<Props> = ({ e, f, poids, secousse }) => {
  const mat = useMateriaux();
  const propres = useMemo(() => {
    const m = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial({ envMapIntensity: 1.6, ...o });
    return {
      peinture: m({ color: '#C8C9CC', metalness: 0.55, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12 }),
      anodise: m({ color: '#2F3237', metalness: 0.7, roughness: 0.35 }),
      chrome: m({ color: '#E4E7EB', metalness: 1, roughness: 0.06, clearcoat: 0.8 }),
      ressort: m({ color: '#A61B1B', metalness: 0.35, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 }),
      caoutchouc: m({ color: '#17181A', metalness: 0, roughness: 0.85 }),
      azote: m({ color: '#9CC4FF', metalness: 0, roughness: 0.1, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide }),
      huile: m({ color: '#B8670F', metalness: 0.05, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide }),
      goutte: m({ color: '#C77A1A', metalness: 0.1, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.9 }),
      flux: new THREE.MeshBasicMaterial({ color: '#FF8A1F', transparent: true, opacity: 1 }),
    };
  }, []);
  const geo = useMemo(() => ({
    corps: couronne(A.rInt, A.rCorps, A.yCapot - A.yCorps),
    coupeCorps: facesCoupe(A.rInt, A.rCorps, A.yCapot - A.yCorps),
    huile: couronne(0, A.rInt - 0.005, A.yCapot - A.yCorps - 0.32),
    palier: couronne(A.rTige + 0.01, A.rInt, 0.3),
    coupePalier: facesCoupe(A.rTige + 0.01, A.rInt, 0.3),
    res: couronne(A.rRes - 0.07, A.rRes, A.yResHaut - A.yResBas),
    coupeRes: facesCoupe(A.rRes - 0.07, A.rRes, A.yResHaut - A.yResBas),
    resHuile: couronne(0, A.rRes - 0.075, 1),
    resGaz: couronne(0, A.rRes - 0.075, 1),
    bague: anneau(A.rCorps + 0.005, 1.1, 0.14),
    contre: anneau(A.rCorps + 0.005, 1.02, 0.1),
    siege: anneau(0.2, 1.16, 0.12),
    molette: molette(0.2, 0.16),
    moletteBas: molette(0.13, 0.12),
  }), []);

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
  const transp = (base: THREE.Material, op: number) => {
    if (op >= 0.999) return base;
    const c2 = base.clone();
    c2.transparent = true; c2.opacity = op; c2.depthWrite = op > 0.6;
    return c2;
  };

  const { c, v } = courseA(e, f);
  const dy = dyChape(c), yp = yPiston(c), yb = ySiegeBas(c), yt = ySiegeHaut(e.precharge), yfl = yFlottant(c);
  const tourMolette = e.reglage * Math.PI * 2;
  const hRessort = Math.round((yt - yb) * 50) / 50;
  const ressort = useMemo(() => helice(A.rRessort, A.fil, A.spires, hRessort), [hRessort]);

  // Huile qui traverse le piston par ses lumières : vers le bas quand l'amortisseur s'enfonce, vers le haut en détente.
  const sens = v > 0.0005 ? -1 : v < -0.0005 ? 1 : 0;
  const vitesse = borne(Math.abs(v) * 40);
  const flux = e.flux > 0.01 && sens !== 0 ? Array.from({ length: 18 }, (_, i) => {
    const s = (f * 0.06 + i / 18) % 1;
    const ang = DIR_CAM + (hash(i) - 0.5) * 1.4; // côté ouvert de l'écorché
    const r = 0.22 + 0.16 * hash(i * 3.3);
    return { x: r * Math.cos(ang), z: -r * Math.sin(ang), y: yp + sens * (-0.55 + s * 1.1), op: e.flux * (0.35 + 0.65 * vitesse) * Math.sin(Math.PI * s) };
  }) : [];
  const gouttes = e.fuiteHuile > 0.01 ? Array.from({ length: 4 }, (_, i) => {
    const s = (f * 0.02 + i / 4) % 1;
    return { y: A.yCorps - 0.05 - s * 2.2, op: e.fuiteHuile * (1 - s) };
  }) : [];

  return (
    <>
      <Ambiance />
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 12, 9]} intensity={2.2} />
      <directionalLight position={[-8, 4, -6]} intensity={0.8} color="#FFE2CC" />
      <directionalLight position={[0, -6, 8]} intensity={0.35} color="#DDE6FF" />

      {/* Fixation haute (cadre) : œil avec sa bague */}
      <mesh position={[0, A.yHaut, 0]} rotation-x={Math.PI / 2} material={accent(propres.anodise, 'corps')}>
        <cylinderGeometry args={[0.34, 0.34, 0.62, 48]} />
      </mesh>
      <mesh position={[0, A.yHaut, 0]} rotation-x={Math.PI / 2} material={mat.acierSombre}>
        <cylinderGeometry args={[0.17, 0.17, 0.66, 32]} />
      </mesh>
      <mesh position={[0, A.yCapot + 0.15, 0]} material={accent(propres.anodise, 'corps')}>
        <cylinderGeometry args={[0.74, 0.78, 0.3, 64]} />
      </mesh>
      {/* Pont vers le réservoir */}
      <mesh position={[A.xRes / 2 + 0.2, A.yCapot + 0.12, 0]} material={accent(propres.anodise, 'reservoir')}>
        <boxGeometry args={[A.xRes - 0.4, 0.34, 0.5]} />
      </mesh>

      {/* Corps en écorché, faces de coupe orange */}
      <mesh position={[0, A.yCorps, 0]} geometry={geo.corps} material={accent(propres.peinture, 'corps')} />
      {geo.coupeCorps.map((g, i) => <mesh key={i} position={[0, A.yCorps, 0]} geometry={g} material={mat.coupe} />)}
      {/* Huile dans le corps */}
      <mesh position={[0, A.yCorps + 0.3, 0]} geometry={geo.huile} material={accent(propres.huile, 'huile')} />
      {/* Palier de tige et joint, en bas du corps */}
      <mesh position={[0, A.yCorps, 0]} geometry={geo.palier} material={accent(mat.acierSombre, 'joint')} />
      {geo.coupePalier.map((g, i) => <mesh key={i} position={[0, A.yCorps, 0]} geometry={g} material={mat.coupe} />)}
      <mesh position={[0, A.yCorps - 0.12, 0]} rotation-x={Math.PI / 2} material={accent(propres.caoutchouc, 'joint')}>
        <torusGeometry args={[0.27, 0.09, 16, 48]} />
      </mesh>

      {/* Tige chromée et piston d'amortissement avec ses clapets (rondelles) */}
      <mesh position={[0, (0.85 + dy + yp) / 2, 0]} material={accent(propres.chrome, 'tige')}>
        <cylinderGeometry args={[A.rTige, A.rTige, yp - 0.85 - dy, 48]} />
      </mesh>
      {e.fuiteHuile > 0.01 ? (
        <mesh position={[0, A.yCorps - 0.6, 0]} material={transp(propres.goutte, 0.55 * e.fuiteHuile)}>
          <cylinderGeometry args={[A.rTige + 0.012, A.rTige + 0.02, 1.0, 48, 1, true]} />
        </mesh>
      ) : null}
      <group position={[0, yp, 0]}>
        <mesh material={accent(mat.acier, 'piston')}>
          <cylinderGeometry args={[A.rInt - 0.01, A.rInt - 0.01, 0.22, 64]} />
        </mesh>
        <mesh material={propres.caoutchouc}>
          <cylinderGeometry args={[A.rInt - 0.004, A.rInt - 0.004, 0.06, 64]} />
        </mesh>
        {[0.42, 0.37, 0.32, 0.27, 0.22].map((r, i) => (
          <React.Fragment key={r}>
            <mesh position={[0, 0.125 + i * 0.032, 0]} material={accent(mat.outil, 'clapets')}>
              <cylinderGeometry args={[r, r, 0.025, 48]} />
            </mesh>
            <mesh position={[0, -0.125 - i * 0.032, 0]} material={accent(mat.outil, 'clapets')}>
              <cylinderGeometry args={[r, r, 0.025, 48]} />
            </mesh>
          </React.Fragment>
        ))}
        <mesh position={[0, 0.34, 0]} material={mat.acierSombre}>
          <cylinderGeometry args={[0.15, 0.15, 0.14, 6]} />
        </mesh>
      </group>
      {flux.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]} material={transp(propres.flux, p.op)}>
          <sphereGeometry args={[0.04, 12, 12]} />
        </mesh>
      ))}

      {/* Chape basse (biellette) avec molette de détente */}
      <group position={[0, dy, 0]}>
        <mesh position={[0, 0.68, 0]} material={accent(propres.anodise, 'chape')}>
          <cylinderGeometry args={[0.42, 0.48, 0.42, 48]} />
        </mesh>
        <mesh position={[0, 0.3, 0]} material={accent(propres.anodise, 'chape')}>
          <boxGeometry args={[0.9, 0.62, 0.72]} />
        </mesh>
        <mesh position={[0, 0.3, 0]} rotation-x={Math.PI / 2} material={mat.acierSombre}>
          <cylinderGeometry args={[0.17, 0.17, 0.76, 32]} />
        </mesh>
        <group position={[-0.5, 0.42, 0.12]} rotation-z={Math.PI / 2}>
          <group rotation-y={tourMolette}>
            <mesh geometry={geo.moletteBas} material={accent(mat.outil, 'detente')} />
          </group>
        </group>
        <mesh position={[0, yb - dy - 0.12, 0]} geometry={geo.siege} material={accent(mat.acierSombre, 'ressort')} />
      </group>

      {/* Ressort, comprimé entre les deux coupelles */}
      <mesh position={[0, yb, 0]} geometry={ressort.spires} material={accent(propres.ressort, 'ressort')} />
      <mesh position={[0, yb, 0]} geometry={ressort.faces} material={mat.coupe} />
      {/* Coupelle haute, bague de précharge et contre-écrou sur le corps fileté */}
      <mesh position={[0, yt, 0]} geometry={geo.siege} material={accent(mat.acierSombre, 'ressort')} />
      <mesh position={[0, yt + 0.12, 0]} geometry={geo.bague} material={accent(mat.outil, 'precharge')} />
      <mesh position={[0, yt + 0.28, 0]} geometry={geo.contre} material={accent(mat.acierSombre, 'precharge')} />

      {/* Réservoir séparé, en écorché : huile, piston flottant, azote */}
      <group position={[A.xRes, 0, 0]}>
        <mesh position={[0, A.yResBas, 0]} geometry={geo.res} material={accent(propres.peinture, 'reservoir')} />
        {geo.coupeRes.map((g, i) => <mesh key={i} position={[0, A.yResBas, 0]} geometry={g} material={mat.coupe} />)}
        <mesh position={[0, A.yResBas - 0.08, 0]} material={accent(propres.anodise, 'reservoir')}>
          <cylinderGeometry args={[A.rRes + 0.02, A.rRes + 0.02, 0.16, 48]} />
        </mesh>
        <mesh position={[0, A.yResBas, 0]} scale={[1, yfl - A.yResBas - 0.08, 1]} geometry={geo.resHuile} material={accent(propres.huile, 'huile')} />
        <mesh position={[0, yfl, 0]} material={accent(mat.acierSombre, 'flottant')}>
          <cylinderGeometry args={[A.rRes - 0.08, A.rRes - 0.08, 0.16, 48]} />
        </mesh>
        <mesh position={[0, yfl + 0.08, 0]} scale={[1, A.yResHaut - yfl - 0.1, 1]} geometry={geo.resGaz} material={accent(propres.azote, 'azote')} />
        <mesh position={[0, A.yResHaut + 0.06, 0]} material={accent(propres.anodise, 'reservoir')}>
          <cylinderGeometry args={[A.rRes + 0.02, A.rRes + 0.02, 0.14, 48]} />
        </mesh>
        <group position={[0, A.yResHaut + 0.13, 0]} rotation-y={tourMolette}>
          <mesh geometry={geo.molette} material={accent(mat.outil, 'compression')} />
        </group>
      </group>

      {/* Fuite : gouttes sous le joint */}
      {gouttes.map((g, i) => (
        <mesh key={i} position={[A.rTige + 0.03, g.y, 0.05]} scale={[1, 1.4, 1]} material={transp(propres.goutte, g.op)}>
          <sphereGeometry args={[0.06, 16, 16]} />
        </mesh>
      ))}
    </>
  );
};

/** Calque 3D plein cadre, fondu en haut (sous-titres) et en bas (puces), comme Moteur3D. */
export const Amortisseur3D: React.FC<Props & { opacite: number }> = ({ opacite, ...p }) => (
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
