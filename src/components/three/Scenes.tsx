import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Float, ContactShadows, PresentationControls } from "@react-three/drei";
import type { Group } from "three";
import { Can, Bottle, CopperCoil, CardboardBox, Jug, Bucket, SteelBeam, MODEL_BY_ID } from "./Models";

/* Estúdio de luz feito só com "lightformers": reflexo bonito nos metais, sem baixar HDR externo */
function Studio() {
  return (
    <Environment resolution={256}>
      <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[12, 4, 1]} />
      <Lightformer form="rect" intensity={2.2} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
      <Lightformer form="rect" intensity={1.6} position={[6, 2, 1]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color="#c8f04a" />
      <Lightformer form="ring" intensity={2} position={[2, 3, 6]} scale={3} />
      <Lightformer form="rect" intensity={0.35} position={[0, -4, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} color="#4cc35a" />
    </Environment>
  );
}

function Parallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((state, dt) => {
    if (!ref.current) return;
    const { x, y } = state.pointer;
    ref.current.rotation.y += (x * 0.35 - ref.current.rotation.y) * Math.min(1, dt * 2.5);
    ref.current.rotation.x += (-y * 0.18 - ref.current.rotation.x) * Math.min(1, dt * 2.5);
  });
  return <group ref={ref}>{children}</group>;
}

function Spin({ speed = 0.4, children }: { speed?: number; children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * speed;
  });
  return <group ref={ref}>{children}</group>;
}

export function HeroScene({
  compact = false,
  active = true,
  eventSource,
}: {
  compact?: boolean;
  active?: boolean;
  eventSource?: React.RefObject<HTMLElement | null>;
}) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      eventSource={eventSource as React.RefObject<HTMLElement>}
      eventPrefix="client"
      dpr={[1, compact ? 1.5 : 1.8]}
      camera={{ position: [0, 0, 7], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <Suspense fallback={null}>
        <Studio />
        <group position={compact ? [0, 0.15, 0] : [1.75, 0.4, 0]}>
          <Parallax>
            {/* peça central: a latinha */}
            <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
              <Spin speed={0.35}>
                <Can scale={compact ? 1.6 : 1.55} rotation={[0.18, 0, -0.22]} />
              </Spin>
            </Float>
            {compact ? (
              <>
                <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1}>
                  <CopperCoil position={[-1.25, 1.35, -0.8]} rotation={[0.5, 0.4, 0.6]} scale={0.6} />
                </Float>
                <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1}>
                  <Bottle position={[1.3, 1.1, -0.9]} rotation={[0.1, 0, -0.45]} scale={0.7} />
                </Float>
                <Float speed={1.3} rotationIntensity={0.5} floatIntensity={0.8}>
                  <CardboardBox position={[-1.25, -1.45, -1]} rotation={[0.35, 0.6, 0.1]} scale={0.6} />
                </Float>
                <Float speed={1.6} rotationIntensity={0.7} floatIntensity={1}>
                  <Jug position={[1.3, -1.4, -1]} rotation={[0.2, -0.5, 0.25]} scale={0.6} />
                </Float>
              </>
            ) : (
              <>
                <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.1}>
                  <CopperCoil position={[-4.0, 0.9, -0.4]} rotation={[0.5, 0.4, 0.6]} scale={0.95} />
                </Float>
                <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1}>
                  <Bottle position={[-1.75, 0.75, -0.8]} rotation={[0.1, 0, -0.45]} scale={0.95} />
                </Float>
                <Float speed={2} rotationIntensity={1} floatIntensity={1.2}>
                  <Bucket position={[-2.9, 1.15, -1.8]} rotation={[0.5, 0.2, 0.4]} scale={0.6} />
                </Float>
                <Float speed={1.7} rotationIntensity={0.9} floatIntensity={1}>
                  <SteelBeam position={[1.2, 1.05, -1.6]} rotation={[0.6, 0.9, 0.3]} scale={0.7} />
                </Float>
                <Float speed={1.6} rotationIntensity={0.7} floatIntensity={1}>
                  <Jug position={[1.35, -1.3, -0.6]} rotation={[0.2, -0.5, 0.25]} scale={0.75} />
                </Float>
                <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.9}>
                  <CardboardBox position={[-0.8, -1.85, -1]} rotation={[0.35, 0.6, 0.1]} scale={0.75} />
                </Float>
              </>
            )}
          </Parallax>
        </group>
      </Suspense>
    </Canvas>
  );
}

export function ShowcaseScene({ id, active = true }: { id: string; active?: boolean }) {
  const Model = MODEL_BY_ID[id] ?? Can;
  const tilt: Record<string, [number, number, number]> = {
    cobre: [0.35, 0, 0.2],
    metal: [0.5, 0.6, 0.2],
    papelao: [0.3, 0.6, 0],
    pead: [0.1, -0.4, 0],
  };
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.8]} camera={{ position: [0, 0.4, 4.6], fov: 35 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 5, 4]} intensity={1.5} />
      <Suspense fallback={null}>
        <Studio />
        <PresentationControls global={false} cursor snap polar={[-0.4, 0.4]} azimuth={[-Infinity, Infinity]}>
          <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.5}>
            <Spin speed={0.5}>
              <group key={id} rotation={tilt[id] ?? [0.1, 0, 0]}>
                <Model scale={1.55} />
              </group>
            </Spin>
          </Float>
        </PresentationControls>
        <ContactShadows position={[0, -1.45, 0]} opacity={0.45} scale={6} blur={2.6} far={3} />
      </Suspense>
    </Canvas>
  );
}
