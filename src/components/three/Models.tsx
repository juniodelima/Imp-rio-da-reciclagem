import { useMemo } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import type { ThreeElements } from "@react-three/fiber";
import type { ReactElement } from "react";

type P = ThreeElements["group"];

/* ---------- Texturas desenhadas em canvas (nada externo) ---------- */
function makeLabelTexture(bg: string, fg: string, word: string) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = bg;
  g.fillRect(0, 0, c.width, c.height);
  // faixas diagonais sutis
  g.globalAlpha = 0.12;
  g.fillStyle = fg;
  for (let x = -512; x < 1024; x += 90) {
    g.beginPath();
    g.moveTo(x, 512);
    g.lineTo(x + 40, 512);
    g.lineTo(x + 552, 0);
    g.lineTo(x + 512, 0);
    g.fill();
  }
  g.globalAlpha = 1;
  // palavra
  g.fillStyle = fg;
  g.font = "900 150px Archivo, Inter, Arial, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(word, 512, 270);
  // símbolo de reciclagem simplificado (3 setas)
  g.strokeStyle = fg;
  g.lineWidth = 16;
  g.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
    g.beginPath();
    g.arc(512, 110, 52, a + 0.35, a + 1.75);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

function makeCardboardTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#b5824e";
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = `rgba(${90 + Math.random() * 60},${55 + Math.random() * 40},${25 + Math.random() * 20},${Math.random() * 0.18})`;
    g.fillRect(Math.random() * 512, Math.random() * 512, Math.random() * 3 + 1, Math.random() * 3 + 1);
  }
  // símbolo "reciclável" carimbado
  g.strokeStyle = "rgba(40,25,10,0.55)";
  g.lineWidth = 10;
  g.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
    g.beginPath();
    g.arc(256, 256, 70, a + 0.35, a + 1.75);
    g.stroke();
  }
  g.fillStyle = "rgba(40,25,10,0.55)";
  g.font = "800 34px Archivo, Arial, sans-serif";
  g.textAlign = "center";
  g.fillText("RECICLÁVEL", 256, 380);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ---------- Latinha de alumínio ---------- */
export function Can(props: P) {
  const geo = useMemo(() => {
    const pts = [
      [0, -0.6], [0.24, -0.6], [0.3, -0.57], [0.33, -0.5], [0.33, 0.46],
      [0.3, 0.53], [0.27, 0.58], [0.27, 0.61], [0.25, 0.62], [0.24, 0.6], [0, 0.6],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 64);
  }, []);
  const label = useMemo(() => makeLabelTexture("#2f8f3a", "#f4f2ec", "IMPÉRIO"), []);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow>
        <meshStandardMaterial color="#dfe4e8" metalness={1} roughness={0.22} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.3315, 0.3315, 0.82, 64, 1, true]} />
        <meshStandardMaterial map={label} metalness={0.55} roughness={0.28} />
      </mesh>
      {/* anel de abrir */}
      <mesh position={[0.06, 0.615, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.06, 0.012, 8, 24]} />
        <meshStandardMaterial color="#c9ced3" metalness={1} roughness={0.25} />
      </mesh>
    </group>
  );
}

/* ---------- Garrafa PET ---------- */
export function Bottle(props: P) {
  const geo = useMemo(() => {
    const pts = [
      [0, -0.95], [0.18, -0.95], [0.27, -0.9], [0.3, -0.8], [0.3, -0.35], [0.28, -0.3],
      [0.3, -0.24], [0.3, 0.15], [0.27, 0.32], [0.2, 0.48], [0.13, 0.6], [0.115, 0.66],
      [0.115, 0.78], [0, 0.78],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 64);
  }, []);
  const label = useMemo(() => makeLabelTexture("#1d6fa3", "#e9f6ff", "PET"), []);
  return (
    <group {...props}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial
          color="#cdeefa"
          transmission={1}
          thickness={0.25}
          roughness={0.04}
          ior={1.45}
          clearcoat={1}
          clearcoatRoughness={0.05}
          transparent
          opacity={0.98}
        />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.305, 0.305, 0.3, 64, 1, true]} />
        <meshStandardMaterial map={label} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.84, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.13, 32]} />
        <meshStandardMaterial color="#4cc35a" roughness={0.35} />
      </mesh>
    </group>
  );
}

/* ---------- Bobina de fio de cobre ---------- */
export function CopperCoil(props: P) {
  const geo = useMemo(() => {
    const turns = 7;
    const R = 0.34;
    const H = 0.9;
    const pts: THREE.Vector3[] = [];
    pts.push(new THREE.Vector3(R + 0.35, -H / 2 - 0.05, 0.15));
    for (let i = 0; i <= 400; i++) {
      const t = i / 400;
      const a = t * turns * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * R, t * H - H / 2, Math.sin(a) * R));
    }
    pts.push(new THREE.Vector3(R + 0.4, H / 2 + 0.12, -0.1));
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 900, 0.045, 12, false);
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow>
        <meshStandardMaterial color="#c8692e" metalness={1} roughness={0.26} />
      </mesh>
    </group>
  );
}

/* ---------- Caixa de papelão ---------- */
export function CardboardBox(props: P) {
  const tex = useMemo(() => makeCardboardTexture(), []);
  return (
    <group {...props}>
      <RoundedBox args={[1, 0.72, 0.78]} radius={0.025} smoothness={3} castShadow>
        <meshStandardMaterial map={tex} roughness={0.92} />
      </RoundedBox>
      {/* fita adesiva */}
      <mesh position={[0, 0.362, 0]}>
        <boxGeometry args={[1.005, 0.006, 0.16]} />
        <meshStandardMaterial color="#d6ad74" roughness={0.3} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0.502, 0.2, 0]}>
        <boxGeometry args={[0.006, 0.33, 0.16]} />
        <meshStandardMaterial color="#d6ad74" roughness={0.3} transparent opacity={0.9} />
      </mesh>
      <mesh position={[-0.502, 0.2, 0]}>
        <boxGeometry args={[0.006, 0.33, 0.16]} />
        <meshStandardMaterial color="#d6ad74" roughness={0.3} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

/* ---------- Galão de PEAD ---------- */
export function Jug(props: P) {
  return (
    <group {...props}>
      <RoundedBox args={[0.62, 0.9, 0.42]} radius={0.14} smoothness={5} castShadow>
        <meshPhysicalMaterial color="#f1f3ee" roughness={0.45} clearcoat={0.4} />
      </RoundedBox>
      <mesh position={[0.12, 0.52, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.16, 32]} />
        <meshPhysicalMaterial color="#f1f3ee" roughness={0.45} />
      </mesh>
      <mesh position={[0.12, 0.64, 0]}>
        <cylinderGeometry args={[0.115, 0.115, 0.1, 32]} />
        <meshStandardMaterial color="#2f8f3a" roughness={0.4} />
      </mesh>
      {/* alça */}
      <mesh position={[-0.13, 0.42, 0]} rotation={[0, 0, 0.15]}>
        <torusGeometry args={[0.13, 0.04, 12, 32, Math.PI]} />
        <meshPhysicalMaterial color="#f1f3ee" roughness={0.45} />
      </mesh>
      {/* etiqueta */}
      <mesh position={[0, -0.05, 0.212]}>
        <planeGeometry args={[0.42, 0.34]} />
        <meshStandardMaterial color="#6cc04a" roughness={0.5} />
      </mesh>
    </group>
  );
}

/* ---------- Balde de PP ---------- */
export function Bucket(props: P) {
  const geo = useMemo(() => {
    const pts = [
      [0, -0.4], [0.3, -0.4], [0.33, -0.37], [0.42, 0.34], [0.45, 0.36], [0.45, 0.4],
      [0.43, 0.4], [0.4, 0.34], [0.31, -0.35], [0, -0.35],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 64);
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial color="#f2c14e" roughness={0.35} clearcoat={0.5} side={THREE.DoubleSide} />
      </mesh>
      {[0.05, 0.15, 0.25].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.39 + y * 0.12, 0.008, 6, 64]} />
          <meshStandardMaterial color="#e0ab35" roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, 0.38, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.44, 0.014, 8, 48, Math.PI]} />
        <meshStandardMaterial color="#8b949e" metalness={1} roughness={0.3} />
      </mesh>
    </group>
  );
}

/* ---------- Viga de aço (metal/ferro) ---------- */
export function SteelBeam(props: P) {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    const w = 0.42, h = 0.5, f = 0.07, web = 0.07;
    s.moveTo(-w / 2, -h / 2);
    s.lineTo(w / 2, -h / 2);
    s.lineTo(w / 2, -h / 2 + f);
    s.lineTo(web / 2, -h / 2 + f);
    s.lineTo(web / 2, h / 2 - f);
    s.lineTo(w / 2, h / 2 - f);
    s.lineTo(w / 2, h / 2);
    s.lineTo(-w / 2, h / 2);
    s.lineTo(-w / 2, h / 2 - f);
    s.lineTo(-web / 2, h / 2 - f);
    s.lineTo(-web / 2, -h / 2 + f);
    s.lineTo(-w / 2, -h / 2 + f);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 1.3, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 });
    g.center();
    return g;
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow>
        <meshStandardMaterial color="#7d868f" metalness={1} roughness={0.38} />
      </mesh>
    </group>
  );
}

export const MODEL_BY_ID: Record<string, (p: P) => ReactElement> = {
  cobre: CopperCoil,
  aluminio: Can,
  metal: SteelBeam,
  pet: Bottle,
  pp: Bucket,
  pead: Jug,
  papelao: CardboardBox,
};
