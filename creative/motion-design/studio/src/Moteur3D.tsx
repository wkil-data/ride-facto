/**
 * Moteur monocylindre 4 temps en 3D (Three.js via @remotion/three), vue en écorché, pour les réels « série piston ».
 * Même cinématique et mêmes états que la version au trait (reelEtat.ts) : la voix pilote les deux.
 * Repère : 1 unité = 100 px du dessin au trait ; origine = axe du vilebrequin ; y vers le haut ; z vers l'avant.
 * Rien n'est chargé de l'extérieur (ni modèle, ni image, ni HDR) : tout est construit ici, de façon déterministe
 * (le bruit des flammes et des fumées dépend seulement du numéro d'image).
 */
import React, { useEffect, useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { Etat } from './reelEtat';

export const D3 = { R: 1.1, L: 3.0, axeHaut: 0.6, pistonH: 1.3, rPiston: 1.47, rAlesage: 1.5, rCyl: 1.72, bas: 1.2, toit: 5.2 };
export const W = 1080, H = 1920, FOV = 28;
const AZ = 0.5; // azimut de base de la caméra (radians) : le côté ouvert de l'écorché lui fait face
const SOUPAPES = { adm: -0.74, ech: 0.74 };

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

export function projeter(cam: THREE.Camera, x: number, y: number, z: number) {
  const v = new THREE.Vector3(x, y, z).project(cam);
  return { x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H };
}

// ---------- Outils ----------
const borne = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const t01 = (v: number, a: number, b: number) => borne((v - a) / (b - a));
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const norm180 = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
/** Levée de came (unités), même profil que le dessin au trait. */
const levee = (phi: number) => {
  const p = norm180(phi);
  return Math.abs(p) < 55 ? 0.4 * Math.cos((p * 90) / 55 * (Math.PI / 180)) ** 2 : 0;
};
export const DIR_CAM = Math.atan2(-Math.cos(AZ), Math.sin(AZ)); // angle (repère de la forme) tourné vers la caméra

/** Couronne ouverte (écorché) extrudée verticalement, de y = 0 à y = h. */
export function couronne(rIn: number, rOut: number, h: number, ouverture = 1.9) {
  const a0 = DIR_CAM + ouverture / 2, a1 = DIR_CAM + 2 * Math.PI - ouverture / 2;
  const s = new THREE.Shape();
  s.absarc(0, 0, rOut, a0, a1, false);
  if (rIn > 0) s.absarc(0, 0, rIn, a1, a0, true);
  else s.lineTo(0, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 120 });
  g.rotateX(-Math.PI / 2);
  return g;
}

/** Faces de coupe d'une couronne (peintes en orange, comme les moteurs en écorché d'exposition). */
export function facesCoupe(rIn: number, rOut: number, h: number, ouverture = 1.9) {
  const g: THREE.BufferGeometry[] = [];
  for (const a of [DIR_CAM + ouverture / 2, DIR_CAM - ouverture / 2]) {
    const p = new THREE.PlaneGeometry(rOut - rIn, h);
    p.translate((rIn + rOut) / 2, h / 2, 0);
    // la forme est dans le plan (x, -z) : un angle a de la forme correspond à une rotation -a autour de y... avec z = -y_forme
    p.rotateY(a);
    g.push(p);
  }
  return g;
}

/** Ressort de soupape. */
export function ressort(r: number, h: number, spires = 6) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= spires * 40; i++) {
    const t = i / (spires * 40), a = t * spires * Math.PI * 2;
    pts.push(new THREE.Vector3(r * Math.cos(a), t * h, r * Math.sin(a)));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), spires * 40, 0.035, 8, false);
}

/** Came (profil de levée) extrudée selon z. */
function came() {
  const s = new THREE.Shape();
  for (let i = 0; i <= 72; i++) {
    const a = (i * 5 * Math.PI) / 180, r = 0.28 + levee(90 - i * 5) * 0.9;
    const x = r * Math.cos(a), y = r * Math.sin(a);
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
  g.translate(0, 0, -0.15);
  return g;
}

/** Bielle en I, vue de face (plan x, y), extrudée selon z. */
function bielle() {
  const L = D3.L, rT = 0.58, rP = 0.36;
  const s = new THREE.Shape();
  s.absarc(0, 0, rT, Math.PI * 0.08 + Math.PI / 2, Math.PI * 2 + Math.PI / 2 - Math.PI * 0.08, false);
  s.lineTo(0.22, L - rP * 0.9);
  s.absarc(0, L, rP, -Math.PI / 2 + 0.5, Math.PI * 1.5 - 0.5, false);
  s.lineTo(-0.22, rT * 0.9);
  s.closePath();
  s.holes.push(new THREE.Path().absarc(0, 0, 0.32, 0, Math.PI * 2, true));
  s.holes.push(new THREE.Path().absarc(0, L, 0.2, 0, Math.PI * 2, true));
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.26, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 48 });
  g.translate(0, 0, -0.13);
  return g;
}

/** Volant de vilebrequin avec contrepoids. */
function volant() {
  const s = new THREE.Shape();
  s.absarc(0, 0, 1.62, 0, Math.PI * 2, false);
  for (const [x, y, r] of [[0.62, -0.62, 0.22], [-0.62, -0.62, 0.22], [0, -1.0, 0.16]] as const) s.holes.push(new THREE.Path().absarc(x, y, r, 0, Math.PI * 2, true));
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3, curveSegments: 96 });
  g.translate(0, 0, -0.15);
  return g;
}

/** Texture de sprite : halo doux. */
export function texHalo(couleurs: [number, string][]) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [o, col] of couleurs) g.addColorStop(o, col);
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Cadran (manomètre, comparateur) dessiné sur une toile, redessiné à chaque image. */
function useCadran() {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    const dessiner = (valeur: number, graduations: number, rouge = true) => {
      const x = c.getContext('2d')!;
      x.clearRect(0, 0, 512, 512);
      x.fillStyle = '#FAFAF7';
      x.beginPath(); x.arc(256, 256, 250, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#1D1D1F';
      for (let i = 0; i <= graduations; i++) {
        const a = ((135 + (i * 270) / graduations) * Math.PI) / 180, grand = i % 5 === 0;
        x.lineWidth = grand ? 6 : 3;
        x.beginPath();
        x.moveTo(256 + (grand ? 170 : 190) * Math.cos(a), 256 + (grand ? 170 : 190) * Math.sin(a));
        x.lineTo(256 + 215 * Math.cos(a), 256 + 215 * Math.sin(a));
        x.stroke();
      }
      if (rouge) {
        x.strokeStyle = '#EA580C'; x.lineWidth = 14;
        x.beginPath(); x.arc(256, 256, 200, ((135 + 270 * 0.62) * Math.PI) / 180, (405 * Math.PI) / 180); x.stroke();
      }
      const a = ((135 + 270 * valeur) * Math.PI) / 180;
      x.strokeStyle = '#DC2626'; x.lineWidth = 10; x.lineCap = 'round';
      x.beginPath(); x.moveTo(256 - 30 * Math.cos(a), 256 - 30 * Math.sin(a)); x.lineTo(256 + 185 * Math.cos(a), 256 + 185 * Math.sin(a)); x.stroke();
      x.fillStyle = '#1D1D1F'; x.beginPath(); x.arc(256, 256, 18, 0, Math.PI * 2); x.fill();
      t.needsUpdate = true;
    };
    return { t, dessiner };
  }, []);
}

// ---------- Matières ----------
export function useMateriaux() {
  return useMemo(() => {
    const m = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial({ envMapIntensity: 1.6, ...o });
    return {
      piston: m({ color: '#DADDE2', metalness: 0.92, roughness: 0.2, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
      calamine: m({ color: '#3B3430', metalness: 0.3, roughness: 0.8 }),
      fonte: m({ color: '#9A9FA6', metalness: 0.75, roughness: 0.42 }),
      chemise: m({ color: '#C3C8CF', metalness: 0.85, roughness: 0.3, side: THREE.DoubleSide }),
      coupe: m({ color: '#EA580C', metalness: 0.1, roughness: 0.6, side: THREE.DoubleSide, envMapIntensity: 0.7 }),
      acier: m({ color: '#B4B9C0', metalness: 0.9, roughness: 0.2, clearcoat: 0.4 }),
      acierSombre: m({ color: '#5E646C', metalness: 0.95, roughness: 0.28 }),
      segment: m({ color: '#2E3136', metalness: 0.9, roughness: 0.3 }),
      ressort: m({ color: '#2B2E33', metalness: 0.85, roughness: 0.35 }),
      carter: m({ color: '#3A3D42', metalness: 0.6, roughness: 0.5 }),
      ceramique: m({ color: '#F2F2F0', metalness: 0, roughness: 0.25, clearcoat: 1 }),
      laiton: m({ color: '#C9A24A', metalness: 1, roughness: 0.3 }),
      tuyau: m({ color: '#1F2226', metalness: 0, roughness: 0.6, clearcoat: 0.3 }),
      outil: m({ color: '#C7CBD1', metalness: 1, roughness: 0.16 }),
      huile: m({ color: '#7A3A10', metalness: 0.1, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.9 }),
      rayure: new THREE.MeshBasicMaterial({ color: '#7A2E12' }),
    };
  }, []);
}

export const Ambiance: React.FC = () => {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.03).texture;
    scene.environment = env;
    return () => { env.dispose(); pm.dispose(); };
  }, [gl, scene]);
  return null;
};

// ---------- Gaz de la chambre : rendu volumique (lancer de rayons dans le cylindre) ----------
const GLSL_BRUIT = /* glsl */ `
float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float bruit(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * bruit(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return v; }
`;

function useGaz() {
  return useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
        uniforms: {
          uT: { value: 0 }, uR: { value: D3.rAlesage - 0.02 }, uYb: { value: 3 }, uYt: { value: D3.toit },
          uBougie: { value: new THREE.Vector3(0, D3.toit + 0.36, 0) },
          uFront: { value: 0 }, uFrontI: { value: 0 }, uChaud: { value: 0 },
          uMelange: { value: 0 }, uFumee: { value: 0 }, uPression: { value: 0 },
          uAdm: { value: new THREE.Vector3(SOUPAPES.adm, D3.toit, 0) }, uEch: { value: new THREE.Vector3(SOUPAPES.ech, D3.toit, 0) },
          uFlux: { value: 0 },
        },
        vertexShader: /* glsl */ `
          varying vec3 vMonde;
          void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vMonde = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: /* glsl */ `
          uniform float uT, uR, uYb, uYt, uFront, uFrontI, uChaud, uMelange, uFumee, uPression, uFlux;
          uniform vec3 uBougie, uAdm, uEch;
          varying vec3 vMonde;
          ${GLSL_BRUIT}
          void main(){
            vec3 ro = cameraPosition, rd = normalize(vMonde - cameraPosition);
            float a = rd.x*rd.x + rd.z*rd.z, b = 2.0*(ro.x*rd.x + ro.z*rd.z), c = ro.x*ro.x + ro.z*ro.z - uR*uR;
            float di = b*b - 4.0*a*c; if (di < 0.0) discard;
            float s = sqrt(di), t0 = (-b - s)/(2.0*a), t1 = (-b + s)/(2.0*a);
            float ya = (uYb - ro.y)/rd.y, yb = (uYt - ro.y)/rd.y;
            float tn = max(t0, min(ya, yb)), tf = min(t1, max(ya, yb));
            if (tf <= tn) discard;
            const int N = 56;
            float dt = (tf - tn) / float(N);
            vec3 col = vec3(0.0); float tr = 1.0;
            for (int i = 0; i < N; i++){
              vec3 p = ro + rd * (tn + (float(i) + 0.5) * dt);
              // Front de flamme : bleu, froissé par la turbulence, qui part de la bougie
              float d = length(p - uBougie) + (fbm(p * 2.4 + vec3(0.0, uT * 0.06, uT * 0.03)) - 0.5) * 0.7;
              float front = exp(-pow((d - uFront) / 0.13, 2.0)) * uFrontI;
              float brule = smoothstep(uFront + 0.1, uFront - 0.25, d) * uChaud;
              float tb = smoothstep(0.28, 0.82, fbm(p * 3.1 + vec3(0.0, -uT * 0.12, uT * 0.05)));
              vec3 cFront = mix(vec3(0.2, 0.4, 1.0), vec3(0.75, 0.88, 1.0), smoothstep(0.6, 1.0, front)) * 1.5;
              vec3 cChaud = mix(vec3(0.95, 0.22, 0.03), vec3(1.0, 0.8, 0.42), uChaud * tb) * (0.7 + 2.2 * uChaud * tb);
              vec3 em = front * cFront + brule * cChaud * (0.2 + 1.0 * tb);
              float dens = front * 1.4 + brule * (0.15 + 1.3 * tb);
              // Mélange air-essence aspiré par la soupape d'admission (brume légère)
              float dm = length(p.xz - uAdm.xz);
              float jet = exp(-dm * dm * 1.6) * smoothstep(uYb, uYt, p.y) * uFlux;
              float brume = uMelange * (0.35 + 0.9 * fbm(p * 2.6 + vec3(0.0, uT * 0.1 + uFlux * 2.0, 0.0))) + jet * 1.4 * fbm(p * 4.0 + vec3(0.0, uT * 0.25, 0.0));
              // Gaz brûlés évacués vers la soupape d'échappement
              float fum = uFumee * (0.5 + fbm(p * 2.2 + vec3(uT * 0.08, uT * 0.05, 0.0))) * (0.6 + 0.8 * exp(-length(p.xz - uEch.xz)));
              // Pression : chaleur diffuse qui monte avec la compression
              float pr = uPression * (0.5 + 0.5 * fbm(p * 2.0 + vec3(0.0, uT * 0.04, 0.0)));
              em += brume * vec3(0.55, 0.68, 0.85) * 0.18 + pr * vec3(1.0, 0.42, 0.08) * 0.5;
              dens += brume * 0.45 + fum * 0.9 + pr * 0.35;
              vec3 cAbs = fum > 0.0 ? vec3(0.42, 0.42, 0.45) : vec3(0.0);
              float k = exp(-dens * dt * 1.6);
              col += tr * (em * dt * 1.25 + cAbs * fum * 0.9 * dt);
              tr *= k;
              if (tr < 0.02) break;
            }
            float alpha = 1.0 - tr;
            gl_FragColor = vec4(col, alpha);
          }`,
      }),
    []
  );
}

/** Couleur et paramètres des gaz selon la position dans le cycle 4 temps (m en degrés, 0 à 720). */
function cycle(m: number, gaz: number) {
  const r = { front: 0, frontI: 0, chaud: 0, melange: 0, fumee: 0, flux: 0, flamme: 0, etincelle: 0 };
  if (gaz < 0.01) return r;
  if (m < 180) { r.melange = 0.35 * (m / 180); r.flux = Math.sin((m / 180) * Math.PI); }
  else if (m < 352) r.melange = 0.35 + 0.35 * ((m - 180) / 172);
  else if (m < 356) { r.melange = 0.7; r.etincelle = 1; }
  else if (m < 540) {
    const k = m - 356;
    r.front = 0.12 + 3.4 * (1 - Math.exp(-k / 20));
    r.frontI = k < 40 ? Math.min(1, k / 4) : Math.exp(-(k - 40) / 14);
    r.chaud = Math.min(1, k / 6) * Math.exp(-k / 95);
    r.melange = 0.7 * Math.exp(-k / 10);
    r.flamme = Math.min(1, k / 5) * Math.exp(-k / 55);
    r.etincelle = k < 6 ? 1 - k / 6 : 0;
    r.fumee = 0.25 * t01(k, 60, 184);
  } else { const k = (m - 540) / 180; r.fumee = 0.25 + 0.1 * Math.sin(k * Math.PI) - 0.25 * k; r.chaud = 0.02 * (1 - k); }
  for (const c of Object.keys(r) as (keyof typeof r)[]) if (c !== 'front') r[c] *= gaz;
  return r;
}

// ---------- Scène ----------
type Props = { e: Etat; th: number; f: number; poids: (nom: string) => number; secousse: number };

const Scene: React.FC<Props> = ({ e, th, f, poids, secousse }) => {
  const mat = useMateriaux();
  const gazMat = useGaz();
  const cadranComp = useCadran();
  const cadranAles = useCadran();
  const halo = useMemo(() => texHalo([[0, 'rgba(255,214,140,1)'], [0.25, 'rgba(255,120,30,0.55)'], [1, 'rgba(255,90,0,0)']]), []);
  const haloBleu = useMemo(() => texHalo([[0, 'rgba(255,255,255,1)'], [0.2, 'rgba(150,200,255,0.9)'], [1, 'rgba(80,140,255,0)']]), []);
  const fumeeTex = useMemo(() => texHalo([[0, 'rgba(120,120,126,0.55)'], [0.6, 'rgba(140,140,146,0.25)'], [1, 'rgba(160,160,166,0)']]), []);
  const geo = useMemo(() => {
    const ailettes: THREE.BufferGeometry[] = [];
    for (let y = D3.bas + 0.25; y < D3.toit - 0.2; y += 0.3) ailettes.push(couronne(D3.rCyl, 2.3, 0.09).translate(0, y, 0));
    return {
      chemise: couronne(D3.rAlesage, D3.rCyl, D3.toit - D3.bas),
      coupeChemise: facesCoupe(D3.rAlesage, D3.rCyl, D3.toit - D3.bas),
      ailettes,
      chambre: couronne(D3.rAlesage, 2.2, 0.5),
      plaque: couronne(0, 2.2, 0.45),
      coupeCulasse: facesCoupe(0, 2.2, 0.95),
      ailettesCulasse: [0.12, 0.42, 0.72].map((y) => couronne(2.2, 2.55, 0.09).translate(0, y, 0)),
      ressort: ressort(0.24, 0.75),
      came: came(),
      bielle: bielle(),
      volant: volant(),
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
  const angleBielle = Math.atan2(maneton.x, yAxe - maneton.y);
  const opCulasse = 1 - e.culasse, opCyl = (1 - e.cylindre) * e.murs;
  const dyCyl = 4.6 * e.cylindre, dyCul = 3 * e.culasse;

  // Mise en avant : la pièce citée s'éclaire d'un reflet orange ; les autres restent opaques (pas d'effet rayons X)
  const focusActif = e.focus.length > 0;
  const accent = (base: THREE.Material, nom: string, op = 1) => {
    const w = focusActif ? poids(nom) : 0;
    if (w < 0.01 && op >= 0.999) return base;
    const c2 = base.clone() as THREE.MeshPhysicalMaterial;
    if (w >= 0.01 && 'emissive' in c2) {
      c2.emissive = new THREE.Color('#FF5A00');
      c2.emissiveIntensity = 0.32 * w;
    }
    if (op < 0.999) {
      c2.transparent = true;
      c2.opacity = op;
      c2.depthWrite = op > 0.6;
    }
    return c2;
  };
  const transp = (base: THREE.Material, op: number) => {
    if (op >= 0.999) return base;
    const c2 = base.clone();
    c2.transparent = true;
    c2.opacity = op;
    c2.depthWrite = op > 0.6;
    return c2;
  };

  // Chaleur du piston
  const matPiston = useMemo(() => mat.piston.clone(), [mat]);
  matPiston.emissive = new THREE.Color('#FF3D00');
  matPiston.emissiveIntensity = 0.55 * e.chaleur;

  // Gaz
  const cy = cycle(m, e.gaz);
  const bruitF = 0.82 + 0.36 * hash(Math.floor(f / 2));
  gazMat.uniforms.uT.value = f;
  gazMat.uniforms.uYb.value = yHaut + 0.02;
  gazMat.uniforms.uYt.value = D3.toit + 0.45;
  gazMat.uniforms.uFront.value = cy.front;
  gazMat.uniforms.uFrontI.value = cy.frontI;
  gazMat.uniforms.uChaud.value = cy.chaud;
  gazMat.uniforms.uMelange.value = cy.melange;
  gazMat.uniforms.uFumee.value = cy.fumee;
  gazMat.uniforms.uFlux.value = cy.flux;
  gazMat.uniforms.uPression.value = e.pression * (0.6 + 0.4 * Math.sin(f / 6));
  const hChambre = Math.max(0.02, D3.toit + 0.45 - yHaut);
  const gazVisible = opCulasse > 0.5 && (e.gaz > 0.01 || e.pression > 0.01);

  // Soupapes (levée selon l'arbre à cames, demi-vitesse)
  const lAdm = e.gaz > 0.01 || e.regime > 0 ? levee(90 - (th / 2 + 45)) : 0;
  const lEch = e.gaz > 0.01 || e.regime > 0 ? levee(90 - (th / 2 + 135)) : 0;

  // Segments : coupes décalées (0, 120, 240°) quand coupes = 1, sinon toutes vers l'arrière
  const angleCoupe = (i: number) => -Math.PI / 2 + e.coupes * ((i * 2 * Math.PI) / 3 + 0.4);

  // Compressiomètre : flexible vissé dans le puits de bougie
  const flexible = useMemo(() => {
    const y0 = D3.toit + 0.95;
    const courbe = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, y0, 0), new THREE.Vector3(0, y0 + 1.0, 0), new THREE.Vector3(0.4, y0 + 1.9, 0.2),
      new THREE.Vector3(1.6, y0 + 2.2, 0.5), new THREE.Vector3(2.9, y0 + 1.7, 0.7), new THREE.Vector3(3.4, y0 + 0.95, 0.8),
    ]);
    return new THREE.TubeGeometry(courbe, 120, 0.075, 16, false);
  }, []);
  if (e.outilCompression > 0.01) cadranComp.dessiner(borne(e.aiguille + 0.012 * Math.sin(f * 1.3) * (e.regime > 0.5 ? 1 : 0)), 20);
  const yAles = (1120 - (650 + 320 * e.alesageH)) / 100;
  if (e.alesage > 0.01) cadranAles.dessiner(0.5 + 0.18 * Math.sin(e.alesageH * 9), 50, false);
  const faceCam = AZ; // les cadrans regardent la caméra

  // Particules (déterministes)
  const fuite = e.fuite > 0.01 ? Array.from({ length: 14 }, (_, i) => {
    const s = (f * 0.03 + i / 14) % 1;
    const ang = DIR_CAM + Math.PI + (hash(i) - 0.5) * 2.4;
    return { x: 1.5 * Math.cos(ang), z: -1.5 * Math.sin(ang), y: yHaut - 0.1 - s * 1.2, op: Math.sin(Math.PI * s), gaz: i % 2 === 0 };
  }) : [];
  const gouttes = e.huile > 0.01 ? Array.from({ length: 90 }, (_, i) => {
    const ang = DIR_CAM + Math.PI + (hash(i * 3.1) - 0.5) * 3.6;
    const y = D3.bas + 0.15 + hash(i * 7.7) * (D3.toit - D3.bas - 0.3);
    return { x: 1.495 * Math.cos(ang), z: -1.495 * Math.sin(ang), y, r: 0.025 + 0.03 * hash(i * 1.3), visible: e.racle > 0.5 ? y < yHaut - 0.44 : true };
  }) : [];
  const fumees = e.fumee > 0.01 ? Array.from({ length: 9 }, (_, i) => {
    const s = (f * 0.016 + i / 9) % 1;
    return { x: 2.9 + s * 1.8, y: D3.toit + 0.55 + s * 1.6 + 0.3 * Math.sin(i + f / 20), s: 0.5 + s * 2.2, op: e.fumee * 0.85 * (1 - s) * Math.min(1, s * 6) };
  }) : [];
  const vidange = e.vidange > 0.01 ? Array.from({ length: 6 }, (_, i) => {
    const s = (f * 0.025 + i / 6) % 1;
    return { y: -2.3 - s * 1.6, op: e.vidange * (1 - s) };
  }) : [];

  return (
    <>
      <Ambiance />
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 12, 9]} intensity={2.2} />
      <directionalLight position={[-8, 4, -6]} intensity={0.8} color="#FFE2CC" />
      <directionalLight position={[0, -6, 8]} intensity={0.35} color="#DDE6FF" />

      {/* Carter : plaque arrière */}
      <mesh position={[0, 0, -0.95]} rotation-x={Math.PI / 2} material={transp(mat.carter, e.bas)} visible={e.bas > 0.01}>
        <cylinderGeometry args={[2.25, 2.25, 0.14, 96]} />
      </mesh>

      {/* Vilebrequin */}
      <group rotation-z={-a} visible={e.bas > 0.01}>
        <mesh position={[0, 0, -0.55]} geometry={geo.volant} material={accent(mat.acier, 'vilebrequin', e.bas)} />
        <mesh position={[0, D3.R, -0.12]} rotation-x={Math.PI / 2} material={accent(mat.acierSombre, 'vilebrequin', e.bas)}>
          <cylinderGeometry args={[0.3, 0.3, 0.6, 48]} />
        </mesh>
        <mesh position={[0, 0, -1.0]} rotation-x={Math.PI / 2} material={accent(mat.acierSombre, 'vilebrequin', e.bas)}>
          <cylinderGeometry args={[0.42, 0.42, 0.9, 48]} />
        </mesh>
      </group>

      {/* Bielle */}
      <group visible={e.bielle > 0.01} position={[maneton.x, maneton.y, 0]} rotation-z={angleBielle}>
        <mesh geometry={geo.bielle} material={accent(mat.acier, 'bielle', e.bielle)} />
      </group>

      {/* Piston */}
      <group visible={e.piston > 0.01} position={[0, yHaut, 0]}>
        <mesh position={[0, -D3.pistonH / 2, 0]} material={accent(matPiston, 'piston', e.piston)}>
          <cylinderGeometry args={[D3.rPiston, D3.rPiston * 0.995, D3.pistonH, 128]} />
        </mesh>
        {/* Tête légèrement bombée, empreintes de soupapes, calamine légère */}
        <mesh position={[0, -0.01, 0]} scale={[1, 0.07, 1]} material={accent(matPiston, 'tete', e.piston)}>
          <sphereGeometry args={[D3.rPiston * 0.97, 96, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
        {[SOUPAPES.adm, SOUPAPES.ech].map((x) => (
          <mesh key={x} position={[x, 0.065, 0]} material={accent(mat.calamine, 'tete', e.piston * 0.55)}>
            <cylinderGeometry args={[0.44, 0.44, 0.012, 48]} />
          </mesh>
        ))}
        {/* Bossages d'axe */}
        {[-1, 1].map((sg) => (
          <mesh key={sg} position={[0, -D3.axeHaut, sg * (D3.rPiston - 0.02)]} rotation-x={Math.PI / 2} material={mat.acierSombre}>
            <cylinderGeometry args={[0.3, 0.3, 0.06, 40]} />
          </mesh>
        ))}
        {/* Segments (deux de compression, un racleur), avec leur coupe */}
        {[0.16, 0.28, 0.4].map((d, i) => (
          <mesh key={d} position={[0, -d + e.segments * (0.5 + (2 - i) * 0.24), 0]} rotation-x={Math.PI / 2} rotation-z={angleCoupe(i)} material={accent(mat.segment, 'segments', e.piston)}>
            <torusGeometry args={[D3.rPiston + 0.012, i === 2 ? 0.045 : 0.034, 12, 128, Math.PI * 2 - 0.07]} />
          </mesh>
        ))}
        {/* Rayures sur la jupe, face caméra */}
        {e.rayures > 0.01
          ? [-0.5, -0.25, 0, 0.2, 0.45].map((da, i) => {
              const ang = -DIR_CAM + da;
              return (
                <mesh key={i} position={[(D3.rPiston + 0.004) * Math.cos(ang), -0.8 - (i % 2) * 0.08, (D3.rPiston + 0.004) * Math.sin(ang)]} rotation-y={-ang + Math.PI / 2} rotation-z={0.12 * (i - 2)} material={transp(mat.rayure, e.rayures)}>
                  <planeGeometry args={[0.025, 0.42]} />
                </mesh>
              );
            })
          : null}
        {/* Axe (le long de z) et ses clips */}
        <mesh position={[0, -D3.axeHaut, 3.0 * e.axe]} rotation-x={Math.PI / 2} material={accent(mat.acier, 'axe', e.piston)}>
          <cylinderGeometry args={[0.24, 0.24, 2.5, 40]} />
        </mesh>
        {[-1, 1].map((sg) => (
          <mesh key={sg} position={[0, -D3.axeHaut, sg * (1.3 + 0.8 * e.clips)]} material={accent(mat.ressort, 'clips', e.piston * (e.clips < 0.7 ? 1 : (1 - e.clips) / 0.3))}>
            <torusGeometry args={[0.26, 0.03, 10, 40, Math.PI * 1.8]} />
          </mesh>
        ))}
      </group>

      {/* Gaz dans la chambre (volume) */}
      {gazVisible ? (
        <mesh position={[0, yHaut + hChambre / 2, 0]} material={gazMat} renderOrder={5}>
          <cylinderGeometry args={[D3.rAlesage + 0.02, D3.rAlesage + 0.02, hChambre + 0.04, 48]} />
        </mesh>
      ) : null}
      {cy.flamme > 0.01 && opCulasse > 0.5 ? (
        <>
          <pointLight position={[0, D3.toit - 0.5, 0.5]} intensity={70 * cy.flamme * bruitF} distance={10} decay={1.6} color="#FF8A1F" />
          <sprite position={[0, (D3.toit + yHaut) / 2, 0.8]} scale={[6.5, 6.5, 1]} renderOrder={6}>
            <spriteMaterial map={halo} transparent opacity={0.55 * cy.flamme * bruitF} blending={THREE.AdditiveBlending} depthWrite={false} depthTest={false} />
          </sprite>
        </>
      ) : null}
      {cy.etincelle > 0.01 && opCulasse > 0.5 ? (
        <>
          <pointLight position={[0, D3.toit + 0.3, 0.2]} intensity={25 * cy.etincelle} distance={4} color="#BFD8FF" />
          <sprite position={[0, D3.toit + 0.36, 0]} scale={[1.1, 1.1, 1]} renderOrder={7}>
            <spriteMaterial map={haloBleu} transparent opacity={cy.etincelle} blending={THREE.AdditiveBlending} depthWrite={false} depthTest={false} />
          </sprite>
        </>
      ) : null}
      {e.chaleur > 0.01 ? (
        <sprite position={[0, yHaut - 0.6, 1.0]} scale={[6, 6, 1]}>
          <spriteMaterial map={halo} transparent opacity={0.35 * e.chaleur} blending={THREE.AdditiveBlending} depthWrite={false} />
        </sprite>
      ) : null}

      {/* Fuite : gaz qui passent les segments, huile qui remonte */}
      {fuite.map((p, i) => (
        <mesh key={i} position={[p.x, p.gaz ? p.y : yHaut - 1.3 + (yHaut - 0.1 - p.y), p.z]}>
          <sphereGeometry args={[p.gaz ? 0.06 : 0.045, 12, 12]} />
          <meshBasicMaterial color={p.gaz ? '#FF6A10' : '#7A3A10'} transparent opacity={e.fuite * p.op} />
        </mesh>
      ))}

      {/* Film d'huile sur la paroi arrière */}
      <group position={[0, dyCyl, 0]}>
        {gouttes.map((g, i) => (g.visible ? (
          <mesh key={i} position={[g.x, g.y, g.z]} scale={[1, 1.6, 1]} material={transp(mat.huile, e.huile * opCyl)}>
            <sphereGeometry args={[g.r, 10, 10]} />
          </mesh>
        ) : null))}
      </group>

      {/* Cylindre : chemise, ailettes, faces de coupe */}
      <group position={[0, dyCyl, 0]} visible={opCyl > 0.01}>
        <mesh position={[0, D3.bas, 0]} geometry={geo.chemise} material={accent(mat.chemise, 'cylindre', opCyl)} />
        {geo.coupeChemise.map((g, i) => <mesh key={i} position={[0, D3.bas, 0]} geometry={g} material={accent(mat.coupe, 'cylindre', opCyl)} />)}
        {geo.ailettes.map((g, i) => <mesh key={i} geometry={g} material={accent(mat.fonte, 'cylindre', opCyl)} />)}
      </group>

      {/* Culasse : chambre, plaque, soupapes, ressorts, cames, bougie */}
      <group position={[0, D3.toit + dyCul, 0]} visible={opCulasse > 0.01}>
        <mesh geometry={geo.chambre} material={transp(mat.fonte, opCulasse)} />
        <mesh position={[0, 0.5, 0]} geometry={geo.plaque} material={transp(mat.fonte, opCulasse)} />
        {geo.ailettesCulasse.map((g, i) => <mesh key={i} geometry={g} material={transp(mat.fonte, opCulasse)} />)}
        {/* Conduits d'admission et d'échappement */}
        {[SOUPAPES.adm, SOUPAPES.ech].map((x) => {
          const sg = Math.sign(x);
          const courbe = new THREE.CatmullRomCurve3([new THREE.Vector3(x, 0.15, -0.4), new THREE.Vector3(x + sg * 0.6, 0.45, -0.6), new THREE.Vector3(x + sg * 2.3, 0.55, -0.7)]);
          return (
            <mesh key={`c${x}`} material={transp(mat.fonte, opCulasse)}>
              <tubeGeometry args={[courbe, 40, 0.3, 24, false]} />
            </mesh>
          );
        })}
        {[{ x: SOUPAPES.adm, l: lAdm, r: 0.46, psi: th / 2 + 45 }, { x: SOUPAPES.ech, l: lEch, r: 0.4, psi: th / 2 + 135 }].map(({ x, l, r, psi }) => (
          <group key={x} position={[x, 0, 0]}>
            <group position={[0, -l, 0]}>
              <mesh position={[0, 0.39, 0]} material={accent(mat.acier, 'soupapes', opCulasse)}>
                <cylinderGeometry args={[0.12, r, 0.12, 48]} />
              </mesh>
              <mesh position={[0, 1.15, 0]} material={accent(mat.acier, 'soupapes', opCulasse)}>
                <cylinderGeometry args={[0.055, 0.055, 1.5, 16]} />
              </mesh>
              <mesh position={[0, 1.8, 0]} material={transp(mat.acierSombre, opCulasse)}>
                <cylinderGeometry args={[0.28, 0.28, 0.1, 32]} />
              </mesh>
            </group>
            <mesh position={[0, 0.95, 0]} geometry={geo.ressort} scale={[1, (0.8 - l) / 0.75, 1]} material={transp(mat.ressort, opCulasse)} />
            <mesh position={[0, 2.13, 0]} rotation-z={(-psi * Math.PI) / 180} geometry={geo.came} material={transp(mat.acierSombre, opCulasse)} />
          </group>
        ))}
        {/* Deux arbres à cames (un par soupape), perpendiculaires au plan des soupapes */}
        {[SOUPAPES.adm, SOUPAPES.ech].map((x) => (
          <mesh key={`a${x}`} position={[x, 2.13, -0.1]} rotation-x={Math.PI / 2} material={transp(mat.acierSombre, opCulasse)}>
            <cylinderGeometry args={[0.1, 0.1, 1.3, 20]} />
          </mesh>
        ))}
        {/* Bougie */}
        <group position={[0, 1.8 * e.bougie, 0]}>
          <mesh position={[0, 0.42, 0]} material={transp(mat.acier, opCulasse * (1 - e.bougie))}>
            <cylinderGeometry args={[0.05, 0.05, 0.16, 12]} />
          </mesh>
          <mesh position={[0, 0.75, 0]} material={transp(mat.acier, opCulasse * (1 - e.bougie))}>
            <cylinderGeometry args={[0.15, 0.15, 0.6, 24]} />
          </mesh>
          <mesh position={[0, 1.08, 0]} material={transp(mat.acierSombre, opCulasse * (1 - e.bougie))}>
            <cylinderGeometry args={[0.25, 0.25, 0.22, 6]} />
          </mesh>
          <mesh position={[0, 1.5, 0]} material={transp(mat.ceramique, opCulasse * (1 - e.bougie))}>
            <cylinderGeometry args={[0.12, 0.17, 0.65, 32]} />
          </mesh>
        </group>
        {/* Goujons de culasse (ordre de serrage) */}
        {[[-1.75, 1.0], [1.75, -1.0], [1.75, 1.0], [-1.75, -1.0]].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.98, z]} material={transp(e.couple > 0.01 && t01(e.couple, i / 4, i / 4 + 0.12) > 0.5 ? mat.coupe : mat.acierSombre, opCulasse)}>
            <cylinderGeometry args={[0.13, 0.13, 0.16, 6]} />
          </mesh>
        ))}
      </group>

      {/* Fumée bleue à l'échappement */}
      {fumees.map((p, i) => (
        <sprite key={i} position={[p.x, p.y, -0.6]} scale={[p.s, p.s, 1]}>
          <spriteMaterial map={fumeeTex} transparent opacity={p.op} depthWrite={false} />
        </sprite>
      ))}

      {/* Compressiomètre */}
      {e.outilCompression > 0.01 ? (
        <group>
          <mesh geometry={flexible} scale={[1, 1, 1]} material={transp(mat.tuyau, borne(e.outilCompression * 1.6))} />
          <mesh position={[0, D3.toit + 0.98, 0]} material={transp(mat.laiton, borne(e.outilCompression * 1.6))}>
            <cylinderGeometry args={[0.13, 0.13, 0.3, 16]} />
          </mesh>
          <group position={[3.45, D3.toit + 0.9, 0.85]} rotation-y={faceCam}>
            <group visible={e.outilCompression > 0.5} scale={t01(e.outilCompression, 0.5, 1)}>
              <mesh rotation-x={Math.PI / 2} material={mat.outil}>
                <cylinderGeometry args={[0.95, 0.95, 0.32, 96]} />
              </mesh>
              <mesh position={[0, 0, 0.165]}>
                <circleGeometry args={[0.85, 96]} />
                <meshStandardMaterial map={cadranComp.t} roughness={0.3} metalness={0} />
              </mesh>
              <mesh position={[0, 0, 0.17]}>
                <circleGeometry args={[0.86, 96]} />
                <meshPhysicalMaterial transparent opacity={0.12} roughness={0} transmission={0} clearcoat={1} color="#FFFFFF" />
              </mesh>
            </group>
          </group>
        </group>
      ) : null}

      {/* Comparateur d'alésage */}
      {e.alesage > 0.01 ? (
        <group position={[0, dyCyl, 0]}>
          <mesh position={[0, (yAles + 6.6) / 2, 0]} material={transp(mat.outil, e.alesage)}>
            <cylinderGeometry args={[0.07, 0.07, 6.6 - yAles, 16]} />
          </mesh>
          <mesh position={[0, yAles, 0]} rotation-z={Math.PI / 2} material={transp(mat.outil, e.alesage)}>
            <cylinderGeometry args={[0.07, 0.07, 2.96, 16]} />
          </mesh>
          {[-1, 1].map((sg) => (
            <mesh key={sg} position={[sg * 1.46, yAles, 0]} material={transp(mat.laiton, e.alesage)}>
              <sphereGeometry args={[0.07, 16, 16]} />
            </mesh>
          ))}
          <group position={[0, 6.95, 0]} rotation-y={faceCam}>
            <mesh rotation-x={Math.PI / 2} material={transp(mat.outil, e.alesage)}>
              <cylinderGeometry args={[0.5, 0.5, 0.22, 64]} />
            </mesh>
            <mesh position={[0, 0, 0.115]}>
              <circleGeometry args={[0.45, 64]} />
              <meshStandardMaterial map={cadranAles.t} transparent opacity={e.alesage} />
            </mesh>
          </group>
        </group>
      ) : null}

      {/* Micromètre autour de la jupe */}
      {e.micrometre > 0.01 ? (
        <group position={[0, yHaut - 1.1 - (1 - e.micrometre) * 0.8, 0.0]}>
          <mesh position={[0, -0.55, 0]} material={transp(mat.coupe, e.micrometre)}>
            <boxGeometry args={[3.6, 0.22, 0.3]} />
          </mesh>
          {[-1, 1].map((sg) => (
            <mesh key={sg} position={[sg * 1.75, -0.2, 0]} material={transp(mat.coupe, e.micrometre)}>
              <boxGeometry args={[0.22, 0.9, 0.3]} />
            </mesh>
          ))}
          {[-1, 1].map((sg) => (
            <mesh key={`b${sg}`} position={[sg * 1.56, 0.1, 0]} rotation-z={Math.PI / 2} material={transp(mat.outil, e.micrometre)}>
              <cylinderGeometry args={[0.08, 0.08, 0.2, 20]} />
            </mesh>
          ))}
          <mesh position={[2.3, 0.1, 0]} rotation-z={Math.PI / 2} material={transp(mat.outil, e.micrometre)}>
            <cylinderGeometry args={[0.16, 0.16, 0.9, 32]} />
          </mesh>
          <mesh position={[2.95, 0.1, 0]} rotation-z={Math.PI / 2} material={transp(mat.acierSombre, e.micrometre)}>
            <cylinderGeometry args={[0.2, 0.2, 0.45, 32]} />
          </mesh>
        </group>
      ) : null}

      {/* Jeu à la coupe : segment posé dans l'alésage, jauge d'épaisseur qui descend dans la coupe */}
      {e.jauge > 0.01 ? (() => {
        const phi = Math.atan2(Math.cos(AZ), Math.sin(AZ)) + 0.7; // direction de la coupe (plan x, z)
        const k = 1 - t01(e.jauge, 0.3, 1);
        return (
          <group position={[0, 3.2 + dyCyl, 0]}>
            <mesh rotation-x={Math.PI / 2} rotation-z={phi - 0.035} material={transp(mat.segment, e.jauge)}>
              <torusGeometry args={[1.47, 0.04, 12, 128, Math.PI * 2 - 0.07]} />
            </mesh>
            <group position={[1.47 * Math.cos(phi), 1.2 + 2.2 * k, 1.47 * Math.sin(phi)]} rotation-y={-phi + Math.PI / 2}>
              <mesh material={transp(mat.outil, e.jauge)}>
                <boxGeometry args={[0.03, 2.4, 0.34]} />
              </mesh>
              <mesh position={[0, 1.45, 0]} material={transp(mat.coupe, e.jauge)}>
                <boxGeometry args={[0.3, 0.6, 0.5]} />
              </mesh>
            </group>
          </group>
        );
      })() : null}

      {/* Vidange : gouttes d'huile sous le carter */}
      {vidange.map((v, i) => (
        <mesh key={i} position={[0.0, v.y, 0.4]} scale={[1, 1.4, 1]} material={transp(mat.huile, v.op)}>
          <sphereGeometry args={[0.09, 16, 16]} />
        </mesh>
      ))}
    </>
  );
};

/** Calque 3D plein cadre, fondu en haut (sous-titres) et en bas (puces). */
export const Moteur3D: React.FC<Props & { opacite: number }> = ({ opacite, ...p }) => (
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
