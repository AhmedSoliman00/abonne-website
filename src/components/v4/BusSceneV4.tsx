'use client';

import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface BusSceneV4Props {
  progressRef: MutableRefObject<number>;
  onContextLost?: () => void;
}

const FOG_PROBLEM_COLOR = new THREE.Color('#041530');
const FOG_LIT_COLOR = new THREE.Color('#092754');
const FOG_ARRIVAL_COLOR = new THREE.Color('#0E3369');

const BUS_MUTED_COLOR = new THREE.Color('#1A3A66');
const BUS_ORANGE_COLOR = new THREE.Color('#FB6602');

const LIGHT_COOL = new THREE.Color('#7C96BA');
const LIGHT_WARM = new THREE.Color('#FFD2B0');

const WINDOW_DARK = new THREE.Color('#051D3F');
const WINDOW_LIT = new THREE.Color('#FFFFFF');

const BUILDINGS = [
  { id: 1, x: -7.2, z: -8, w: 3.2, h: 4.5, d: 3.4 },
  { id: 2, x: 7.2, z: -14, w: 3.6, h: 3.8, d: 3.6 },
  { id: 3, x: -7.4, z: -24, w: 3.5, h: 5.2, d: 3.8 },
  { id: 4, x: 7.4, z: -30, w: 3.4, h: 4.1, d: 3.4 },
  { id: 5, x: -7.3, z: -42, w: 3.8, h: 3.7, d: 3.6 },
  { id: 6, x: 7.3, z: -48, w: 3.5, h: 4.9, d: 3.5 },
  { id: 7, x: -7.4, z: -60, w: 3.8, h: 4.2, d: 3.6 },
  { id: 8, x: 7.4, z: -64, w: 4.0, h: 3.5, d: 3.8 },
  { id: 9, x: -7.2, z: -76, w: 4.1, h: 4.3, d: 4.0 },
  { id: 10, x: 7.2, z: -86, w: 4.2, h: 3.4, d: 3.8 },
];

const CHECKPOINT_Z = [-42, -58, -73];
const DASH_Z = Array.from({ length: 24 }, (_, idx) => 4 - idx * 4.2);

function smoothRange(value: number, min: number, max: number): number {
  const t = THREE.MathUtils.clamp((value - min) / (max - min), 0, 1);
  return t * t * (3 - 2 * t);
}

function BusWorldV4({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const { scene, camera } = useThree();

  const busGroupRef = useRef<THREE.Group>(null);
  const bodyMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const headlightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const beaconGroupRef = useRef<THREE.Group>(null);
  const beaconRingRef = useRef<THREE.Mesh>(null);
  const routeRibbonMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const arrivalRingRef = useRef<THREE.Mesh>(null);
  const buildingWinMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const wheelRefs = useRef<Array<THREE.Mesh | null>>([]);

  const lastBusZRef = useRef(-10);
  const tempColor = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    scene.background = new THREE.Color('#041530');
  }, [scene]);

  useFrame((state, delta) => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const elapsed = state.clock.elapsedTime;

    const turning = smoothRange(p, 0.24, 0.42);
    const arrival = smoothRange(p, 0.82, 0.97);

    // Move bus smoothly down the 3D avenue synced with scroll
    const targetBusZ = THREE.MathUtils.lerp(-10, -84, smoothRange(p, 0.02, 0.96));
    if (busGroupRef.current) {
      const prevZ = busGroupRef.current.position.z;
      busGroupRef.current.position.z = THREE.MathUtils.lerp(
        prevZ,
        targetBusZ,
        Math.min(1, delta * 7),
      );

      const dz = busGroupRef.current.position.z - lastBusZRef.current;
      lastBusZRef.current = busGroupRef.current.position.z;
      busGroupRef.current.position.y =
        0.045 * Math.abs(Math.sin(busGroupRef.current.position.z * 1.4));

      wheelRefs.current.forEach((wheel) => {
        if (wheel) {
          wheel.rotation.x += dz * 2.2;
        }
      });

      const busZ = busGroupRef.current.position.z;
      const camX = THREE.MathUtils.lerp(2.2, 3.2, turning) - arrival * 0.4;
      const camY = THREE.MathUtils.lerp(4.4, 5.6, turning) + arrival * 0.4;
      const camZ = THREE.MathUtils.lerp(9.2, 7.8, turning) + arrival * 0.9;

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, Math.min(1, delta * 5));
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, Math.min(1, delta * 5));
      camera.position.z = THREE.MathUtils.lerp(
        camera.position.z,
        busZ + camZ,
        Math.min(1, delta * 5),
      );

      camera.lookAt(0, 0.85, busZ - 7.5 + arrival * 2.0);
    }

    if (bodyMatRef.current) {
      bodyMatRef.current.color.copy(BUS_MUTED_COLOR).lerp(BUS_ORANGE_COLOR, turning);
    }

    if (headlightMatRef.current) {
      headlightMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(0.15, 2.4, turning);
    }

    if (beaconGroupRef.current) {
      const s = turning * (1 + Math.sin(elapsed * 3.2) * 0.04);
      beaconGroupRef.current.scale.setScalar(s);
      beaconGroupRef.current.position.y = 2.95 + Math.sin(elapsed * 2.5) * 0.12;
    }

    if (beaconRingRef.current) {
      const pulse = (elapsed * 0.9) % 1;
      beaconRingRef.current.scale.setScalar(0.6 + pulse * 1.9);
      const mat = beaconRingRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = turning * (1 - pulse) * 0.8;
    }

    if (routeRibbonMatRef.current) {
      routeRibbonMatRef.current.opacity = THREE.MathUtils.lerp(0.12, 0.92, turning);
      routeRibbonMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(0.15, 1.6, turning);
    }

    if (buildingWinMatRef.current) {
      buildingWinMatRef.current.color.copy(WINDOW_DARK).lerp(WINDOW_LIT, turning * 0.85);
      buildingWinMatRef.current.emissive.copy(BUS_ORANGE_COLOR);
      buildingWinMatRef.current.emissiveIntensity = turning * 0.45 + arrival * 0.35;
    }

    tempColor.copy(FOG_PROBLEM_COLOR).lerp(FOG_LIT_COLOR, turning).lerp(FOG_ARRIVAL_COLOR, arrival);
    if (fogRef.current) {
      fogRef.current.color.copy(tempColor);
      fogRef.current.near = THREE.MathUtils.lerp(4, 18, turning);
      fogRef.current.far = THREE.MathUtils.lerp(20, 78, turning);
    }
    if (scene.background instanceof THREE.Color) {
      scene.background.copy(tempColor);
    }

    if (sunLightRef.current) {
      sunLightRef.current.color.copy(LIGHT_COOL).lerp(LIGHT_WARM, turning);
      sunLightRef.current.intensity = THREE.MathUtils.lerp(0.85, 2.2, turning);
    }

    if (arrivalRingRef.current) {
      const pulse = 1 + Math.sin(elapsed * 3) * 0.07;
      arrivalRingRef.current.scale.setScalar(arrival * pulse);
    }
  });

  return (
    <>
      <fog ref={fogRef} attach="fog" args={['#041530', 4, 20]} />
      <ambientLight intensity={0.65} color="#ffffff" />
      <directionalLight
        ref={sunLightRef}
        position={[10, 18, 8]}
        intensity={0.9}
        color="#7C96BA"
      />

      {/* Deep Navy Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -45]}>
        <planeGeometry args={[120, 140]} />
        <meshStandardMaterial color="#051D3F" roughness={0.95} />
      </mesh>

      {/* Road Asphalt */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -45]}>
        <planeGeometry args={[6.4, 130]} />
        <meshStandardMaterial color="#031229" roughness={0.85} />
      </mesh>

      {/* Sidewalks */}
      <mesh position={[-3.9, 0.07, -45]}>
        <boxGeometry args={[1.4, 0.14, 130]} />
        <meshStandardMaterial color="#0A2852" roughness={0.9} />
      </mesh>
      <mesh position={[3.9, 0.07, -45]}>
        <boxGeometry args={[1.4, 0.14, 130]} />
        <meshStandardMaterial color="#0A2852" roughness={0.9} />
      </mesh>

      {/* White Dashed Road Stripes */}
      {DASH_Z.map((z, idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, z]}>
          <planeGeometry args={[0.16, 1.9]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.78} />
        </mesh>
      ))}

      {/* Glowing Electric Orange Live Route Ribbon */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -47]}>
        <planeGeometry args={[0.4, 84]} />
        <meshStandardMaterial
          ref={routeRibbonMatRef}
          color="#FB6602"
          emissive="#FB6602"
          emissiveIntensity={0.15}
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* 3 Plan Checkpoint Arches aligned to Steps 01 -> 02 -> 03 */}
      {CHECKPOINT_Z.map((z, idx) => (
        <group key={idx} position={[0, 0, z]}>
          <mesh position={[-3.7, 1.9, 0]}>
            <boxGeometry args={[0.35, 3.8, 0.35]} />
            <meshStandardMaterial color="#0A2852" roughness={0.6} />
          </mesh>
          <mesh position={[3.7, 1.9, 0]}>
            <boxGeometry args={[0.35, 3.8, 0.35]} />
            <meshStandardMaterial color="#0A2852" roughness={0.6} />
          </mesh>
          <RoundedBox args={[7.8, 0.45, 0.45]} radius={0.1} position={[0, 3.9, 0]}>
            <meshStandardMaterial
              color="#FB6602"
              emissive="#FB6602"
              emissiveIntensity={0.55}
              roughness={0.4}
            />
          </RoundedBox>
        </group>
      ))}

      {/* Home Arrival Ring at z = -84 */}
      <mesh
        ref={arrivalRingRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.03, -84]}
        scale={0}
      >
        <ringGeometry args={[2.1, 2.6, 32]} />
        <meshBasicMaterial color="#FB6602" transparent opacity={0.9} />
      </mesh>

      {/* Shared window material reference */}
      <meshStandardMaterial
        ref={buildingWinMatRef}
        color="#051D3F"
        emissive="#FB6602"
        emissiveIntensity={0}
        visible={false}
      />

      {/* 2-Color Midnight Navy City Blocks */}
      {BUILDINGS.map((b) => (
        <group key={b.id} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.h / 2, 0]}>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial color="#0B2954" roughness={0.85} />
          </mesh>
          <mesh position={[0, b.h + 0.14, 0]}>
            <boxGeometry args={[b.w + 0.2, 0.28, b.d + 0.2]} />
            <meshStandardMaterial color="#FB6602" roughness={0.6} />
          </mesh>
          {[0.95, 2.2].map((wy, wi) =>
            wy < b.h - 0.5 ? (
              <mesh
                key={wi}
                position={[b.x < 0 ? b.w / 2 + 0.02 : -b.w / 2 - 0.02, wy, 0]}
              >
                <boxGeometry args={[0.06, 0.62, b.d * 0.55]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#FB6602"
                  emissiveIntensity={0.4}
                />
              </mesh>
            ) : null,
          )}
        </group>
      ))}

      {/* Abonne 3D Bus */}
      <group ref={busGroupRef} position={[0, 0, -10]}>
        <RoundedBox args={[1.95, 0.42, 4.4]} radius={0.08} position={[0, 0.52, 0]}>
          <meshStandardMaterial color="#051D3F" roughness={0.6} />
        </RoundedBox>

        <RoundedBox args={[1.9, 1.32, 4.25]} radius={0.18} position={[0, 1.32, 0]}>
          <meshStandardMaterial
            ref={bodyMatRef}
            color="#1A3A66"
            roughness={0.35}
            metalness={0.1}
          />
        </RoundedBox>

        <RoundedBox args={[1.65, 0.16, 3.85]} radius={0.07} position={[0, 2.02, 0.05]}>
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </RoundedBox>
        <RoundedBox args={[0.85, 0.18, 1.1]} radius={0.05} position={[0, 2.15, -0.35]}>
          <meshStandardMaterial color="#ffffff" roughness={0.45} />
        </RoundedBox>

        {/* Windshield & Windows */}
        <RoundedBox args={[1.55, 0.62, 0.1]} radius={0.04} position={[0, 1.48, -2.1]}>
          <meshStandardMaterial color="#051D3F" roughness={0.15} metalness={0.35} />
        </RoundedBox>
        <mesh position={[-0.96, 1.48, 0.1]}>
          <boxGeometry args={[0.04, 0.55, 3.2]} />
          <meshStandardMaterial color="#051D3F" roughness={0.15} metalness={0.35} />
        </mesh>
        <mesh position={[0.96, 1.48, 0.1]}>
          <boxGeometry args={[0.04, 0.55, 3.2]} />
          <meshStandardMaterial color="#051D3F" roughness={0.15} metalness={0.35} />
        </mesh>

        {/* White Headlights */}
        <mesh position={[-0.64, 0.85, -2.14]}>
          <boxGeometry args={[0.28, 0.18, 0.08]} />
          <meshStandardMaterial
            ref={headlightMatRef}
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.2}
          />
        </mesh>
        <mesh position={[0.64, 0.85, -2.14]}>
          <boxGeometry args={[0.28, 0.18, 0.08]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1.6} />
        </mesh>

        {/* 4 Spinning Wheels */}
        {(
          [
            [-0.98, 0.36, -1.25],
            [0.98, 0.36, -1.25],
            [-0.98, 0.36, 1.25],
            [0.98, 0.36, 1.25],
          ] as Array<[number, number, number]>
        ).map((pos, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              wheelRefs.current[idx] = el;
            }}
            position={pos}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.36, 0.36, 0.24, 16]} />
            <meshStandardMaterial color="#031229" roughness={0.8} />
          </mesh>
        ))}

        {/* Floating Orange GPS Pin Beacon */}
        <group ref={beaconGroupRef} position={[0, 2.95, 0]} scale={0}>
          <mesh position={[0, 0.26, 0]}>
            <sphereGeometry args={[0.28, 18, 18]} />
            <meshStandardMaterial
              color="#FB6602"
              emissive="#FB6602"
              emissiveIntensity={1.2}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, -0.05, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.2, 0.35, 16]} />
            <meshStandardMaterial color="#FB6602" emissive="#FB6602" emissiveIntensity={1} />
          </mesh>
          <mesh ref={beaconRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]}>
            <ringGeometry args={[0.45, 0.62, 24]} />
            <meshBasicMaterial color="#FB6602" transparent opacity={0.8} />
          </mesh>
        </group>
      </group>
    </>
  );
}

export default function BusSceneV4({
  progressRef,
  onContextLost,
}: BusSceneV4Props) {
  const [dpr, setDpr] = useState(1.25);

  return (
    <Canvas
      dpr={[1, dpr]}
      camera={{ position: [2.2, 4.4, -0.8], fov: 48, near: 0.5, far: 140 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (e) => {
            e.preventDefault();
            onContextLost?.();
          },
          false,
        );
      }}
      className="h-full w-full"
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(1.5)}
      />
      <AdaptiveDpr pixelated />
      <BusWorldV4 progressRef={progressRef} />
    </Canvas>
  );
}

