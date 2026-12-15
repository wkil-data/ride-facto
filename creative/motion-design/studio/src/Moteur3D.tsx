/**
 * Moteur monocylindre en 3D (Three.js via @remotion/three), vue en écorché, pour les réels « série piston ».
 * Même cinématique et mêmes états que la version au trait (reelEtat.ts) : la voix pilote les deux.
 * Repère : 1 unité = 100 px du dessin au trait ; origine = axe du vilebrequin ; y vers le haut.
 * Rien n'est chargé de l'extérieur (pas de modèle ni d'image) : tout est construit ici, de façon déterministe.
 */
import React, { useEffect, useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { Etat } from './reelEtat';

// Dimensions (unités) reprises du dessin au trait
export const D3 = { R: 1.1, L: 3.0, axeHaut: 0.6, pistonH: 1.3, rPiston: 1.47, rAlesage: 1.5, rCyl: 1.72, bas: 1.2, toit: 5.2 };
const W = 1080, H = 1920, FOV = 28;
const AZ = 0.5; // azimut de base de la caméra (radians), le côté ouvert de l'écorché lui fait face

/** Position du pied de bielle (centre de l'axe de piston), en unités, pour un angle vilebrequin th (degrés). */
export const axeY = (th: number) => {
  const a = (th * Math.PI) / 180;
  return D3.R * Math.cos(a) + Math.sqrt(D3.L ** 2 - (D3.R * Math.sin(a)) ** 2);
};

/** Caméra : suit le cadrage du dessin au trait (zoom, cx, cy) et tourne doucement autour du moteur. */
export function camera3D(e: Etat, f: number, secousse = 0) {
  const look = new THREE.Vector3((e.cx - 540) / 100 + secousse / 100, -(e.cy - 1120) / 100 + 0.4 / e.zoom - 0.9, 0);
  const dist = 29 / e.zoom;
  const az = AZ + 0.2 * Math.sin(f / 150);
  const el = 0.14 + 0.03 * Math.sin(f / 170);
  const pos = look.clone().add(new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(dist));
  const cam = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 200);
  cam.position.copy(pos);
  cam.lookAt(look);
  cam.updateMatrixWorld();
  return cam;
}

/** Projette un point 3D sur l'écran (px). */
export function projeter(cam: THREE.Camera, x: number, y: number, z: number) {
  const v = new THREE.Vector3(x, y, z).project(cam);
  return { x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H };
}

// ---------- Géométries ----------
/** Couronne ouverte (écorché) extrudée verticalement : de y = 0 à y = h. Le côté ouvert fait face à la caméra. */
function couronne(rIn: number, rOut: number, h: number, ouverture = 1.9) {
  const centre = Math.atan2(-Math.cos(AZ), Math.sin(AZ));
  const a0 = centre + ouverture / 2, a1 = centre + 2 * Math.PI - ouverture / 2;
  const s = new THREE.Shape();
  s.absarc(0, 0, rOut, a0, a1, false);
  if (rIn > 0) s.absarc(0, 0, rIn, a1, a0, true);
  else s.lineTo(0, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2, curveSegments: 96 });
  g.rotateX(-Math.PI / 2);
  return g;
}

function useMateriaux() {
  return useMemo(() => {
    const m = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial({ envMapIntensity: 1.6, ...o });
    return {
      piston: m({ color: '#DADDE2', metalness: 0.92, roughness: 0.18, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
      fonte: m({ color: '#9A9FA6', metalness: 0.75, roughness: 0.42 }),
      chemise: m({ color: '#9EA3AA', metalness: 0.95, roughness: 0.18, side: THREE.DoubleSide }),
      acier: m({ color: '#B4B9C0', metalness: 0.9, roughness: 0.2, clearcoat: 0.4 }),
      segment: m({ color: '#2E3136', metalness: 0.9, roughness: 0.3 }),
      carter: m({ color: '#3A3D42', metalness: 0.6, roughness: 0.5, side: THREE.DoubleSide }),
      ceramique: m({ color: '#F2F2F0', metalness: 0, roughness: 0.25, clearcoat: 1 }),
      sol: new THREE.ShadowMaterial({ opacity: 0.14 }),
    };
  }, []);
}

/** Lumière d'ambiance « studio » calculée sur place (aucun fichier HDR). */
const Ambiance: React.FC = () => {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.03).texture;
    scene.environment = env;
    return () => { env.dispose(); pm.dispose(); };
  }, [gl, scene]);
  return null;
};

/** Couleur des gaz selon la position dans le cycle 4 temps (m en degrés, 0 à 720). */
function couleurGaz(m: number): [THREE.Color, number] {
  if (m < 180) return [new THREE.Color('#FF7A1A'), 0.05 + 0.08 * (m / 180)];
  if (m < 360) return [new THREE.Color('#FF5A00'), 0.13 + 0.14 * ((m - 180) / 180)];
  if (m < 540) {
    const k = Math.exp(-(m - 360) / 130);
    return [new THREE.Color('#FFB020').lerp(new THREE.Color('#8E8E93'), 1 - k), 0.16 + 0.5 * k];
  }
  return [new THREE.Color('#8E8E93'), 0.16 * (1 - (m - 540) / 180)];
}

const Scene: React.FC<{ e: Etat; th: number; f: number; poids: (nom: string) => number; secousse: number }> = ({ e, th, f, poids, secousse }) => {
  const mat = useMateriaux();
  const geo = useMemo(() => {
    const ailettes: THREE.BufferGeometry[] = [];
    for (let y = D3.bas + 0.25; y < D3.toit - 0.2; y += 0.34) ailettes.push(couronne(D3.rCyl, 2.3, 0.1).translate(0, y, 0));
    return {
      chemise: couronne(D3.rAlesage, D3.rCyl, D3.toit - D3.bas),
      ailettes,
      culasse: couronne(0, 2.2, 1.6),
      ailettesCulasse: [0.35, 0.7, 1.05].map((y) => couronne(2.2, 2.55, 0.1).translate(0, y, 0)),
    };
  }, []);

  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const c = camera3D(e, f, secousse);
  cam.position.copy(c.position);
  cam.quaternion.copy(c.quaternion);
  cam.fov = FOV;
  cam.updateProjectionMatrix();

  const a = (th * Math.PI) / 180;
  const m = ((th % 720) + 720) % 720;
  const maneton = new THREE.Vector3(D3.R * Math.sin(a), D3.R * Math.cos(a), 0);
  const yAxe = axeY(th);
  const yHaut = yAxe + D3.axeHaut - e.pistonDy / 100;
  const angleBielle = Math.atan2(maneton.x, yAxe - maneton.y); // inclinaison de la bielle
  const longueurBielle = D3.L;

  // Mise en avant : léger rougeoiement orange de la pièce citée
  const accent = (base: THREE.MeshPhysicalMaterial, nom: string) => {
    const w = poids(nom);
    if (w >= 0.999) return base;
    const c2 = base.clone();
    c2.emissive = new THREE.Color('#FF5A00');
    c2.emissiveIntensity = 0;
    c2.opacity = 0.35 + 0.65 * w;
    c2.transparent = w < 0.999;
    return c2;
  };

  const opCulasse = 1 - e.culasse, opCyl = (1 - e.cylindre) * e.murs;
  const [cGaz, aGaz] = e.gaz > 0.01 ? couleurGaz(m) : [new THREE.Color('#FF5A00'), 0];
  const flamme = e.gaz > 0.01 && m >= 356 && m < 470 ? Math.exp(-(m - 356) / 40) * e.gaz : 0;
  const etincelle = e.gaz > 0.5 && m > 352 && m < 376;
  const hGaz = Math.max(0.01, D3.toit - yHaut);

  const transp = (base: THREE.Material, op: number) => {
    if (op >= 0.999) return base;
    const c2 = base.clone();
    c2.transparent = true;
    c2.opacity = op;
    c2.depthWrite = op > 0.5;
    return c2;
  };

  return (
    <>
      <Ambiance />
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 12, 9]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={10} shadow-camera-bottom={-4} />
      <directionalLight position={[-8, 4, -6]} intensity={0.8} color="#FFE2CC" />

      {/* Carter : plaque arrière seule, pour laisser voir l'embiellage */}
      <mesh position={[0, 0, -0.9]} rotation-x={Math.PI / 2} material={transp(mat.carter, e.bas)} visible={e.bas > 0.01} castShadow receiveShadow>
        <cylinderGeometry args={[2.25, 2.25, 0.14, 96]} />
      </mesh>

      {/* Vilebrequin : deux volants pleins et le maneton */}
      <group rotation-z={-a} visible={e.bas > 0.01}>
        {[-0.42].map((z) => (
          <group key={z} position={[0, 0, z]}>
            <mesh rotation-x={Math.PI / 2} material={accent(mat.acier, 'vilebrequin')} castShadow receiveShadow>
              <cylinderGeometry args={[1.62, 1.62, 0.3, 96]} />
            </mesh>
            {[[0.55, -0.75], [-0.55, -0.75]].map(([x, y]) => (
              <mesh key={x} position={[x, y, z > 0 ? 0.16 : -0.16]} rotation-x={Math.PI / 2} material={mat.segment}>
                <cylinderGeometry args={[0.2, 0.2, 0.02, 40]} />
              </mesh>
            ))}
          </group>
        ))}
        <mesh position={[0, D3.R, -0.05]} rotation-x={Math.PI / 2} material={mat.acier} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.62, 48]} />
        </mesh>
        <mesh position={[0, 0, -0.95]} rotation-x={Math.PI / 2} material={mat.acier}>
          <cylinderGeometry args={[0.42, 0.42, 1.0, 48]} />
        </mesh>
      </group>

      {/* Bielle */}
      <group visible={e.bielle > 0.01} position={[maneton.x, maneton.y, 0]} rotation-z={angleBielle}>
        <mesh rotation-x={Math.PI / 2} material={transp(accent(mat.acier, 'bielle'), e.bielle)} castShadow>
          <cylinderGeometry args={[0.56, 0.56, 0.3, 64]} />
        </mesh>
        <mesh position={[0, longueurBielle / 2, 0]} material={transp(accent(mat.acier, 'bielle'), e.bielle)} castShadow>
          <boxGeometry args={[0.34, longueurBielle - 0.9, 0.26]} />
        </mesh>
        <mesh position={[0, longueurBielle, 0]} rotation-x={Math.PI / 2} material={transp(accent(mat.acier, 'bielle'), e.bielle)} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.26, 48]} />
        </mesh>
      </group>

      {/* Piston */}
      <group visible={e.piston > 0.01} position={[0, yHaut, 0]}>
        <mesh position={[0, -D3.pistonH / 2, 0]} material={transp(accent(mat.piston, 'piston'), e.piston)} castShadow receiveShadow>
          <cylinderGeometry args={[D3.rPiston, D3.rPiston, D3.pistonH, 96]} />
        </mesh>
        {/* Calotte légèrement bombée */}
        <mesh position={[0, -0.02, 0]} scale={[1, 0.08, 1]} material={transp(accent(mat.piston, 'piston'), e.piston)}>
          <sphereGeometry args={[D3.rPiston * 0.97, 64, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
        {/* Segments */}
        {[0.16, 0.28, 0.4].map((d, i) => (
          <mesh key={d} position={[0, -d + (-e.segments * (0.5 + (2 - i) * 0.24)) * -1, 0]} rotation-x={Math.PI / 2} material={transp(accent(mat.segment, 'segments'), e.piston)} castShadow>
            <torusGeometry args={[D3.rPiston + 0.01, 0.035, 12, 96]} />
          </mesh>
        ))}
        {/* Axe */}
        <mesh position={[3.3 * e.axe, -D3.axeHaut, 0]} rotation-z={Math.PI / 2} material={transp(mat.acier, e.piston)}>
          <cylinderGeometry args={[0.24, 0.24, 2.6, 40]} />
        </mesh>
      </group>

      {/* Gaz et flamme dans la chambre */}
      {aGaz > 0.005 && opCulasse > 0.05 ? (
        <mesh position={[0, yHaut + hGaz / 2, 0]}>
          <cylinderGeometry args={[D3.rAlesage - 0.03, D3.rAlesage - 0.03, hGaz, 64]} />
          <meshBasicMaterial color={cGaz} transparent opacity={Math.min(0.85, aGaz * 1.3) * opCulasse} depthWrite={false} />
        </mesh>
      ) : null}
      {flamme > 0.01 ? <pointLight position={[0, D3.toit - 0.4, 0.6]} intensity={60 * flamme} distance={9} color="#FF8A1F" /> : null}
      {etincelle ? (
        <mesh position={[0, D3.toit - 0.12, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshBasicMaterial color="#FFF3B0" />
        </mesh>
      ) : null}

      {/* Cylindre : chemise et ailettes de refroidissement */}
      <group position={[0, 4.6 * e.cylindre, 0]} visible={opCyl > 0.01}>
        <mesh position={[0, D3.bas, 0]} geometry={geo.chemise} material={transp(accent(mat.chemise, 'cylindre'), opCyl)} castShadow receiveShadow />
        {geo.ailettes.map((g, i) => <mesh key={i} geometry={g} material={transp(accent(mat.fonte, 'cylindre'), opCyl)} castShadow receiveShadow />)}
      </group>

      {/* Culasse et bougie */}
      <group position={[0, D3.toit + 3 * e.culasse, 0]} visible={opCulasse > 0.01}>
        <mesh geometry={geo.culasse} material={transp(mat.fonte, opCulasse)} castShadow receiveShadow />
        {geo.ailettesCulasse.map((g, i) => <mesh key={i} geometry={g} material={transp(mat.fonte, opCulasse)} castShadow />)}
        <group position={[0, 1.6 + 1.8 * e.bougie, 0]}>
          <mesh position={[0, 0.35, 0]} material={transp(mat.ceramique, opCulasse * (1 - e.bougie))}>
            <cylinderGeometry args={[0.16, 0.2, 0.7, 32]} />
          </mesh>
          <mesh position={[0, 0.05, 0]} material={transp(mat.acier, opCulasse * (1 - e.bougie))}>
            <cylinderGeometry args={[0.26, 0.26, 0.2, 6]} />
          </mesh>
        </group>
      </group>
    </>
  );
};

/** Calque 3D plein cadre, fondu en haut (sous-titres) et en bas (puces). */
export const Moteur3D: React.FC<{ e: Etat; th: number; f: number; poids: (nom: string) => number; secousse: number; opacite: number }> = ({ opacite, ...p }) => (
  <div style={{
    position: 'absolute', inset: 0, opacity: opacite,
    WebkitMaskImage: 'linear-gradient(to bottom, transparent 23%, #000 29%, #000 82%, transparent 87%)',
    maskImage: 'linear-gradient(to bottom, transparent 23%, #000 29%, #000 82%, transparent 87%)',
  }}>
    <ThreeCanvas width={W} height={H} shadows gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} camera={{ fov: FOV, near: 0.1, far: 200 }}>
      <Scene {...p} />
    </ThreeCanvas>
  </div>
);
