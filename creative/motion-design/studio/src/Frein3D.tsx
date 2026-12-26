/**
 * Frein à disque (disque perforé et étrier flottant à deux pistons) en 3D, pour la série « freins ».
 * Même principe que Moteur3D.tsx : tout est construit ici, rien n'est chargé de l'extérieur, aucune marque.
 * Repère : 1 unité = 100 px du dessin ; disque dans le plan (x, y), axe de roue selon z ; étrier en haut du disque.
 * L'étrier est en écorché : la moitié avant (côté pistons) est coupée au milieu, faces de coupe orange.
 * États utilisés (reelEtat.ts) : roue (vitesse du disque), serrage, usure (garnitures), chaleurDisque, liquide
 * (vieillissement du liquide), bulles (air dans la durite), focus et étiquettes.
 */
import React, { useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Ambiance, camera3D, couronne, facesCoupe, FOV, H, useMateriaux, W } from './Moteur3D';
import { etatA, type Etat, type Timeline } from './reelEtat';

const borne = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const F = {
  cy: 1.0, R: 3.0, rPiste: 2.15, ep: 0.12, rMoyeu: 1.05,
  rPlqIn: 2.2, rPlqOut: 2.92, demiAngle: 0.3, dos: 0.06,
  yE: 3.56, rPiston: 0.36, xPistons: 0.55,
  xDurite: -0.62, zDurite: 0.9, yDurite: 4.35, hDurite: 2.7,
};
const MILIEU = (F.rPlqIn + F.rPlqOut) / 2;
const garniture = (usure: number) => 0.06 + 0.26 * (1 - usure);
const jeu = (serrage: number) => 0.05 * (1 - serrage);

/** Angle du disque (radians) image par image : intégrale de la vitesse de roue. */
export function anglesDisque(tl: Timeline, cumul: Etat[]): Float64Array {
  const a = new Float64Array(tl.duree + 1);
  let s = 0;
  for (let f = 0; f <= tl.duree; f++) { a[f] = s; s += 0.09 * etatA(tl, cumul, f).etat.roue; }
  return a;
}

/** Point d'ancrage 3D des étiquettes. */
export function ancreFrein(cible: string, e: Etat): [number, number, number] {
  const zPlq = F.ep / 2 + jeu(e.serrage) + garniture(e.usure);
  switch (cible) {
    case 'disque': return [2.3, F.cy - 1.5, F.ep / 2];
    case 'piste': return [2.55 * Math.cos(-0.25), F.cy + 2.55 * Math.sin(-0.25), F.ep / 2];
    case 'plaquette': case 'garniture': return [0.45, F.cy + 2.45 + 2.4 * e.demonte, zPlq - 0.05 + 0.9 * e.demonte];
    case 'temoin': return [0.02, F.cy + 2.86 + 2.4 * e.demonte, zPlq - 0.25 * e.demonte + 0.9 * e.demonte];
    case 'piston': return [F.xPistons + F.rPiston, F.yE, zPlq + 0.4];
    case 'joint': return [F.xPistons + F.rPiston, F.yE + 0.1, zPlq + F.dos + 0.12];
    case 'etrier': return [-1.1, F.yE + 0.75, 0.9];
    case 'durite': return [F.xDurite + 0.17, F.yDurite + 1.6, F.zDurite];
    case 'liquide': return [F.xDurite + 0.06, F.yDurite + 2.1, F.zDurite + 0.05];
    case 'purge': return [-1.0, F.yE + 0.85, 0.75];
    case 'epaisseur': return [F.R * Math.cos(0.35), F.cy + F.R * Math.sin(0.35), 0];
    default: return [0.5, F.yE, 0.6];
  }
}

/** Disque : piste de freinage perforée + voile (moyeu ajouré), extrudés selon z. */
function disque() {
  const piste = new THREE.Shape();
  piste.absarc(0, 0, F.R, 0, Math.PI * 2, false);
  piste.holes.push(new THREE.Path().absarc(0, 0, F.rPiste, 0, Math.PI * 2, true));
  for (let i = 0; i < 36; i++) {
    for (let k = 0; k < 3; k++) {
      const a = (i / 36) * Math.PI * 2 + k * 0.045, r = 2.35 + k * 0.22;
      piste.holes.push(new THREE.Path().absarc(r * Math.cos(a), r * Math.sin(a), 0.055, 0, Math.PI * 2, true));
    }
  }
  const gp = new THREE.ExtrudeGeometry(piste, { depth: F.ep, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 1, curveSegments: 160 });
  gp.translate(0, 0, -F.ep / 2);
  const voile = new THREE.Shape();
  voile.absarc(0, 0, F.rPiste + 0.12, 0, Math.PI * 2, false);
  voile.holes.push(new THREE.Path().absarc(0, 0, 0.42, 0, Math.PI * 2, true));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    voile.holes.push(new THREE.Path().absellipse(1.55 * Math.cos(a), 1.55 * Math.sin(a), 0.36, 0.36, 0, Math.PI * 2, true, 0));
    voile.holes.push(new THREE.Path().absarc(0.72 * Math.cos(a + 0.52), 0.72 * Math.sin(a + 0.52), 0.07, 0, Math.PI * 2, true));
  }
  const gv = new THREE.ExtrudeGeometry(voile, { depth: F.ep * 0.8, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 1, curveSegments: 120 });
  gv.translate(0, 0, -F.ep * 0.4);
  return { piste: gp, voile: gv };
}

/** Secteur d'anneau (forme d'une plaquette), extrudé selon z sur l'épaisseur ep. */
function secteur(rIn: number, rOut: number, a0: number, a1: number, ep: number) {
  const s = new THREE.Shape();
  s.absarc(0, 0, rOut, a0, a1, false);
  s.absarc(0, 0, rIn, a1, a0, true);
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: ep, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 1, curveSegments: 48 });
}

type Props = { e: Etat; f: number; poids: (nom: string) => number; secousse: number; angle: number };

const Scene: React.FC<Props> = ({ e, f, poids, secousse, angle }) => {
  const mat = useMateriaux();
  const propres = useMemo(() => {
    const m = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial({ envMapIntensity: 1.6, ...o });
    return {
      piste: m({ color: '#C4C8CE', metalness: 0.7, roughness: 0.36 }),
      voile: m({ color: '#7D828A', metalness: 0.4, roughness: 0.42 }),
      etrier: m({ color: '#C8C9CC', metalness: 0.55, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12 }),
      garniture: m({ color: '#4A4440', metalness: 0.15, roughness: 0.9 }),
      dos: m({ color: '#A3A8AE', metalness: 0.6, roughness: 0.35 }),
      piston: m({ color: '#E6E8EB', metalness: 0.75, roughness: 0.22, clearcoat: 0.6 }),
      caoutchouc: m({ color: '#17181A', metalness: 0, roughness: 0.85 }),
      gaine: m({ color: '#1C1E21', metalness: 0, roughness: 0.55, clearcoat: 0.3 }),
      bulle: m({ color: '#FFFFFF', metalness: 0, roughness: 0, transparent: true, opacity: 0.85, clearcoat: 1 }),
    };
  }, []);
  const geo = useMemo(() => ({
    ...disque(),
    durite: couronne(0.1, 0.17, F.hDurite),
    coupeDurite: facesCoupe(0.1, 0.17, F.hDurite),
    liquide: couronne(0, 0.098, F.hDurite),
    dos: secteur(F.rPlqIn - 0.04, F.rPlqOut + 0.03, Math.PI / 2 - F.demiAngle - 0.04, Math.PI / 2 + F.demiAngle + 0.04, F.dos),
  }), []);
  const g = garniture(e.usure);
  // Garniture : sous-couche pleine + deux moitiés séparées par la rainure témoin (qui disparaît avec l'usure).
  const garn = useMemo(() => {
    const base = Math.min(g, 0.12), haut = Math.max(0, g - 0.12);
    return {
      base: secteur(F.rPlqIn, F.rPlqOut, Math.PI / 2 - F.demiAngle, Math.PI / 2 + F.demiAngle, base),
      gauche: haut > 0.002 ? secteur(F.rPlqIn, F.rPlqOut, Math.PI / 2 + 0.025, Math.PI / 2 + F.demiAngle, haut) : null,
      droite: haut > 0.002 ? secteur(F.rPlqIn, F.rPlqOut, Math.PI / 2 - F.demiAngle, Math.PI / 2 - 0.025, haut) : null,
      base0: base, haut,
    };
  }, [g]);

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

  // Disque chaud : la piste rougit
  const matPiste = useMemo(() => propres.piste.clone(), [propres]);
  matPiste.emissive = new THREE.Color('#FF3D00');
  matPiste.emissiveIntensity = 0.55 * e.chaleurDisque * (0.9 + 0.1 * Math.sin(f / 5));
  const pistePoids = focusActif ? poids('disque') : 0;
  if (pistePoids > 0.01 && e.chaleurDisque < 0.05) { matPiste.emissive = new THREE.Color('#FF5A00'); matPiste.emissiveIntensity = 0.32 * pistePoids; }

  // Liquide de frein : ambré clair quand il est neuf, brun foncé quand il a vieilli
  const matLiquide = useMemo(() => mat.huile.clone() as THREE.MeshPhysicalMaterial, [mat]);
  matLiquide.color = new THREE.Color('#E8B04A').lerp(new THREE.Color('#3B2210'), e.liquide);
  matLiquide.opacity = 0.75;
  // pas de reflet orange sur le liquide : sa couleur montre son vieillissement (la durite, elle, s'éclaire)

  // Serrage : les pistons poussent la plaquette avant ; l'étrier flottant coulisse et tire la plaquette arrière.
  const j = jeu(e.serrage);
  const zAvant = F.ep / 2 + j;            // face de la garniture avant
  const zArriere = -(F.ep / 2 + j);       // face de la garniture arrière
  const glisse = -j;                      // l'étrier se déplace vers l'avant quand le jeu se ferme
  const zPiston = zAvant + g + F.dos;     // fond de la plaquette avant = tête des pistons

  const bulles = e.bulles > 0.01 ? Array.from({ length: 10 }, (_, i) => {
    const s = (f * 0.012 + hash(i)) % 1;
    return { y: F.yDurite + 0.1 + s * (F.hDurite - 0.2), dx: (hash(i * 5.1) - 0.5) * 0.08, r: 0.025 + 0.035 * hash(i * 2.7), op: e.bulles * Math.min(1, s * 8, (1 - s) * 8) };
  }) : [];

  const cy = F.cy;
  return (
    <>
      <Ambiance />
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 12, 9]} intensity={2.2} />
      <directionalLight position={[-8, 4, -6]} intensity={0.8} color="#FFE2CC" />
      <directionalLight position={[0, -6, 8]} intensity={0.35} color="#DDE6FF" />

      {/* Disque (tourne avec la roue) et moyeu */}
      <group position={[0, cy, 0]} rotation-z={-angle}>
        <mesh geometry={geo.piste} material={matPiste} />
        <mesh geometry={geo.voile} material={accent(propres.voile, 'disque')} />
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2 + 0.52;
          return (
            <mesh key={i} position={[(F.rPiste + 0.06) * Math.cos(a), (F.rPiste + 0.06) * Math.sin(a), 0]} rotation-x={Math.PI / 2} material={mat.acierSombre}>
              <cylinderGeometry args={[0.1, 0.1, F.ep + 0.06, 24]} />
            </mesh>
          );
        })}
      </group>
      <mesh position={[0, cy, -0.25]} rotation-x={Math.PI / 2} material={mat.carter}>
        <cylinderGeometry args={[0.55, 0.6, 0.5, 48]} />
      </mesh>
      <mesh position={[0, cy, 0.05]} rotation-x={Math.PI / 2} material={mat.acierSombre}>
        <cylinderGeometry args={[0.26, 0.26, 0.7, 6]} />
      </mesh>

      {/* Plaquette avant (côté pistons) : support acier + garniture avec rainure témoin */}
      {/* demonte : la plaquette sort de l'étrier par le haut et se tourne, garniture vers la caméra */}
      <group position={[0, cy + MILIEU + 2.4 * e.demonte, zAvant + 0.9 * e.demonte]} rotation-y={Math.PI * 0.85 * e.demonte}>
        <group position={[0, -MILIEU, 0]}>
          <mesh position={[0, 0, garn.haut]} geometry={garn.base} material={accent(propres.garniture, 'plaquette')} />
          {garn.gauche ? <mesh geometry={garn.gauche} material={accent(propres.garniture, 'plaquette')} /> : null}
          {garn.droite ? <mesh geometry={garn.droite} material={accent(propres.garniture, 'plaquette')} /> : null}
          <mesh position={[0, 0, g]} geometry={geo.dos} material={accent(propres.dos, 'plaquette')} />
        </group>
      </group>
      {/* Plaquette arrière (côté doigts de l'étrier) */}
      <group position={[0, cy, zArriere]} scale={[1, 1, -1]}>
        <mesh position={[0, 0, garn.haut]} geometry={garn.base} material={accent(propres.garniture, 'plaquette')} />
        {garn.gauche ? <mesh geometry={garn.gauche} material={accent(propres.garniture, 'plaquette')} /> : null}
        {garn.droite ? <mesh geometry={garn.droite} material={accent(propres.garniture, 'plaquette')} /> : null}
        <mesh position={[0, 0, g]} geometry={geo.dos} material={accent(propres.dos, 'plaquette')} />
      </group>

      {/* Pistons et leurs joints (la moitié d'étrier qui les cache est coupée) */}
      {[-1, 1].map((sg) => (
        <group key={sg} position={[sg * F.xPistons, F.yE, zPiston]}>
          <mesh position={[0, 0, 0.32]} rotation-x={Math.PI / 2} material={accent(propres.piston, 'piston')}>
            <cylinderGeometry args={[F.rPiston, F.rPiston, 0.64, 48]} />
          </mesh>
          <mesh position={[0, 0, 0.18 - glisse]} rotation-x={Math.PI / 2} material={accent(propres.caoutchouc, 'joint')}>
            <torusGeometry args={[F.rPiston + 0.02, 0.035, 12, 48]} />
          </mesh>
        </group>
      ))}

      {/* Étrier flottant : demi-corps avant coupé en x = 0, pont au-dessus du disque, doigts à l'arrière */}
      <group position={[0, 0, glisse]}>
        <mesh position={[-0.65, F.yE + 0.02, zPiston + 0.42 + j]} material={accent(propres.etrier, 'etrier')}>
          <primitive object={new RoundedBoxGeometry(1.3, 1.2, 0.84, 4, 0.08)} attach="geometry" />
        </mesh>
        <mesh position={[0.004, F.yE + 0.02, zPiston + 0.42 + j]} rotation-y={Math.PI / 2} material={mat.coupe}>
          <planeGeometry args={[0.74, 1.1]} />
        </mesh>
        <mesh position={[0, cy + F.R + 0.32, (zPiston + 0.84 + j + zArriere - g - F.dos - 0.32) / 2]} material={accent(propres.etrier, 'etrier')}>
          <primitive object={new RoundedBoxGeometry(2.6, 0.5, zPiston + 0.84 + j - (zArriere - g - F.dos - 0.32), 4, 0.08)} attach="geometry" />
        </mesh>
        {[-1, 1].map((sg) => (
          <mesh key={sg} position={[sg * 0.62, F.yE + 0.15, zArriere - g - F.dos - 0.16]} material={accent(propres.etrier, 'etrier')}>
            <primitive object={new RoundedBoxGeometry(0.9, 0.95, 0.32, 4, 0.08)} attach="geometry" />
          </mesh>
        ))}
        {/* Vis de purge avec son capuchon */}
        <mesh position={[-1.0, F.yE + 0.72, zPiston + 0.62 + j]} material={accent(mat.acier, 'purge')}>
          <cylinderGeometry args={[0.07, 0.09, 0.3, 6]} />
        </mesh>
        <mesh position={[-1.0, F.yE + 0.9, zPiston + 0.62 + j]} material={propres.caoutchouc}>
          <cylinderGeometry args={[0.1, 0.1, 0.1, 16]} />
        </mesh>
        {/* Raccord banjo et durite en écorché, avec le liquide dedans */}
        <mesh position={[F.xDurite, F.yDurite - 0.1, F.zDurite]} material={mat.acier}>
          <cylinderGeometry args={[0.22, 0.22, 0.24, 6]} />
        </mesh>
        <mesh position={[F.xDurite, F.yDurite, F.zDurite]} geometry={geo.durite} material={accent(propres.gaine, 'durite')} />
        {geo.coupeDurite.map((gg, i) => <mesh key={i} position={[F.xDurite, F.yDurite, F.zDurite]} geometry={gg} material={mat.coupe} />)}
        <mesh position={[F.xDurite, F.yDurite, F.zDurite]} geometry={geo.liquide} material={matLiquide} />
        {bulles.map((b, i) => (
          <mesh key={i} position={[F.xDurite + b.dx, b.y, F.zDurite + 0.03]} material={transp(propres.bulle, b.op)}>
            <sphereGeometry args={[b.r, 16, 16]} />
          </mesh>
        ))}
      </group>
    </>
  );
};

/** Calque 3D plein cadre, fondu en haut (sous-titres) et en bas (puces), comme Moteur3D. */
export const Frein3D: React.FC<Props & { opacite: number }> = ({ opacite, ...p }) => (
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
