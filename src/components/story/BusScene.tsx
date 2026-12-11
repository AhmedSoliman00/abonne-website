'use client';

import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface BusSceneProps {
  progressRef: MutableRefObject<number>;
  isActive?: boolean;
  onReady?: () => void;
  onContextLost?: () => void;
}

const COLD_FOG_COLOR = new THREE.Color('#cbd5e1');
const WARM_FOG_COLOR = new THREE.Color('#fff1e3');
const SUNSET_FOG_COLOR = new THREE.Color('#fde5cb');

const COLD_BUS_COLOR = new THREE.Color('#7c8ba1');
const BRAND_ORANGE_COLOR = new THREE.Color('#ef7b3e');

const DARK_WINDOW_COLOR = new THREE.Color('#1e293b');
const WARM_WINDOW_COLOR = new THREE.Color('#fde68a');

const COOL_SUN_COLOR = new THREE.Color('#9fb3c8');
const WARM_SUN_COLOR = new THREE.Color('#ffcf99');

interface BuildingSpec {
  id: number;
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  wallColor: string;
  roofColor: string;
}

const BUILDINGS: BuildingSpec[] = [
  { id: 1, x: -7.5, z: -8, w: 3.4, h: 4.5, d: 3.6, wallColor: '#e2e8f0', roofColor: '#475569' },
  { id: 2, x: 7.5, z: -12, w: 3.8, h: 3.8, d: 3.8, wallColor: '#f1f5f9', roofColor: '#334155' },
  { id: 3, x: -7.8, z: -22, w: 3.6, h: 5.4, d: 4.0, wallColor: '#f8fafc', roofColor: '#2c4059' },
  { id: 4, x: 7.8, z: -26, w: 3.5, h: 4.2, d: 3.5, wallColor: '#ede9fe', roofColor: '#475569' },
  { id: 5, x: -7.6, z: -38, w: 4.0, h: 3.5, d: 3.8, wallColor: '#fef3c7', roofColor: '#b45309' },
  { id: 6, x: 7.6, z: -42, w: 3.6, h: 4.8, d: 3.6, wallColor: '#fff7ed', roofColor: '#2c4059' },
  { id: 7, x: -7.8, z: -55, w: 3.8, h: 4.0, d: 3.8, wallColor: '#f1f5f9', roofColor: '#2c4059' },
  { id: 8, x: 7.6, z: -58, w: 4.2, h: 3.4, d: 4.0, wallColor: '#fef3c7', roofColor: '#c2410c' },
  { id: 9, x: -7.6, z: -72, w: 4.4, h: 4.2, d: 4.2, wallColor: '#fff7ed', roofColor: '#2c4059' },
  { id: 10, x: 7.4, z: -86, w: 4.2, h: 3.3, d: 4.0, wallColor: '#fef3c7', roofColor: '#ef7b3e' },
];

const TREE_POSITIONS: Array<[number, number]> = [
  [-4.8, -14],
  [4.8, -18],
  [-4.8, -30],
  [4.8, -34],
  [-4.8, -47],
  [4.8, -50],
  [-4.8, -64],
  [4.8, -68],
  [-4.8, -80],
  [4.8, -82],
];

const DASH_POSITIONS = Array.from({ length: 24 }, (_, idx) => 4 - idx * 4.2);

function smoothRange(value: number, min: number, max: number): number {
  const t = THREE.MathUtils.clamp((value - min) / (max - min), 0, 1);
  return t * t * (3 - 2 * t);
}

function LowPolyTree({ position }: { position: [number, number] }) {
  return (
    <group position={[position[0], 0, position[1]]}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.2, 1.1, 7]} />
        <meshStandardMaterial color="#78513c" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.45, 0]} castShadow>
        <dodecahedronGeometry args={[0.78, 0]} />
        <meshStandardMaterial color="#4d9a6a" roughness={0.85} />
      </mesh>
      <mesh position={[0.28, 1.85, 0.12]} castShadow>
        <dodecahedronGeometry args={[0.48, 0]} />
        <meshStandardMaterial color="#62b57e" roughness={0.85} />
      </mesh>
    </group>
  );
}

function BusAndWorld({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const { scene, camera } = useThree();

  const busGroupRef = useRef<THREE.Group>(null);
  const bodyMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const headlightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const beaconGroupRef = useRef<THREE.Group>(null);
  const beaconRingRef = useRef<THREE.Mesh>(null);
  const routeRibbonMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const arrivalRingRef = useRef<THREE.Mesh>(null);
  const windowMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const wheelRefs = useRef<Array<THREE.Mesh | null>>([]);

  const lastBusZRef = useRef(-10);
  const tempColor = useMemo(() => new THREE.Color(), []);
  const tempBgColor = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    scene.background = new THREE.Color('#cbd5e1');
  }, [scene]);

  useFrame((state, delta) => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const elapsed = state.clock.elapsedTime;

    // Key narrative weights
    const turning = smoothRange(p, 0.26, 0.42); // Problem -> Clarity
    const sunset = smoothRange(p, 0.72, 0.96);  // Plan -> Warm Home Arrival

    // Bus path from distant foggy curb (z=-10) down the avenue to home arrival (z=-84)
    const targetBusZ = THREE.MathUtils.lerp(-10, -84, smoothRange(p, 0.02, 0.96));
    if (busGroupRef.current) {
      const prevZ = busGroupRef.current.position.z;
      busGroupRef.current.position.z = THREE.MathUtils.lerp(
        prevZ,
        targetBusZ,
        Math.min(1, delta * 7),
      );

      // Subtle suspension bounce proportional to movement
      const dz = busGroupRef.current.position.z - lastBusZRef.current;
      lastBusZRef.current = busGroupRef.current.position.z;
      busGroupRef.current.position.y =
        0.04 * Math.abs(Math.sin(busGroupRef.current.position.z * 1.4));

      // Rotate all 4 wheels smoothly with travel distance
      wheelRefs.current.forEach((wheel) => {
        if (wheel) {
          wheel.rotation.x += dz * 2.1;
        }
      });

      // Camera choreography:
      // 0..0.30: Isolated angle further down the curb looking into the fog
      // 0.30..0.82: Dynamic 3/4 tracking shot alongside the orange bus
      // 0.82..1.00: Settling gently at the warm family arrival stop
      const busZ = busGroupRef.current.position.z;
      const camOffsetX = THREE.MathUtils.lerp(3.2, 5.4, turning) - sunset * 0.8;
      const camOffsetY = THREE.MathUtils.lerp(2.4, 3.6, turning) + sunset * 0.6;
      const camOffsetZ = THREE.MathUtils.lerp(8.5, 6.4, turning) + sunset * 1.4;

      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        camOffsetX,
        Math.min(1, delta * 5),
      );
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        camOffsetY,
        Math.min(1, delta * 5),
      );
      camera.position.z = THREE.MathUtils.lerp(
        camera.position.z,
        busZ + camOffsetZ,
        Math.min(1, delta * 5),
      );

      camera.lookAt(0, 1.05, busZ - 2.6 + sunset * 1.2);
    }

    // Bus color: muted grey-slate -> vibrant Abonne orange
    if (bodyMatRef.current) {
      bodyMatRef.current.color.copy(COLD_BUS_COLOR).lerp(BRAND_ORANGE_COLOR, turning);
    }

    // Headlights ignite at turning point
    if (headlightMatRef.current) {
      headlightMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(0.15, 2.2, turning);
    }

    // Floating GPS Beacon pops in above roof at turning point
    if (beaconGroupRef.current) {
      const beaconScale = turning * (1 + Math.sin(elapsed * 3.2) * 0.04);
      beaconGroupRef.current.scale.setScalar(beaconScale);
      beaconGroupRef.current.position.y = 2.95 + Math.sin(elapsed * 2.5) * 0.14;
    }

    if (beaconRingRef.current) {
      const pulse = (elapsed * 0.9) % 1;
      beaconRingRef.current.scale.setScalar(0.6 + pulse * 1.9);
      const ringMat = beaconRingRef.current.material as THREE.MeshBasicMaterial;
      ringMat.opacity = turning * (1 - pulse) * 0.7;
    }

    // Route ribbon glows orange along the road
    if (routeRibbonMatRef.current) {
      routeRibbonMatRef.current.opacity = THREE.MathUtils.lerp(0.08, 0.85, turning);
      routeRibbonMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(0.1, 1.35, turning);
    }

    // Building windows warm up
    if (windowMatRef.current) {
      windowMatRef.current.color.copy(DARK_WINDOW_COLOR).lerp(WARM_WINDOW_COLOR, turning * 0.75 + sunset * 0.25);
      windowMatRef.current.emissive.copy(DARK_WINDOW_COLOR).lerp(WARM_WINDOW_COLOR, turning * 0.6 + sunset * 0.4);
      windowMatRef.current.emissiveIntensity = turning * 0.55 + sunset * 0.55;
    }

    // Fog & sky transition: thick cold fog -> clear warm sunset
    tempColor.copy(COLD_FOG_COLOR).lerp(WARM_FOG_COLOR, turning).lerp(SUNSET_FOG_COLOR, sunset);
    if (fogRef.current) {
      fogRef.current.color.copy(tempColor);
      fogRef.current.near = THREE.MathUtils.lerp(4, 18, turning);
      fogRef.current.far = THREE.MathUtils.lerp(22, 82, turning);
    }
    if (scene.background instanceof THREE.Color) {
      tempBgColor.copy(tempColor);
      scene.background.copy(tempBgColor);
    }

    // Sunlight warmth
    if (sunLightRef.current) {
      sunLightRef.current.color.copy(COOL_SUN_COLOR).lerp(WARM_SUN_COLOR, turning);
      sunLightRef.current.intensity = THREE.MathUtils.lerp(0.75, 2.25, turning);
    }
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(0.55, 0.95, turning);
    }

    // Arrival ring pulse at home stop
    if (arrivalRingRef.current) {
      const arrivalActive = smoothRange(p, 0.8, 0.96);
      const pulse = 1 + Math.sin(elapsed * 3) * 0.08;
      arrivalRingRef.current.scale.setScalar(arrivalActive * pulse);
    }
  });

  return (
    <>
      <fog ref={fogRef} attach="fog" args={['#cbd5e1', 4, 22]} />
      <ambientLight ref={ambientLightRef} intensity={0.6} color="#f8fafc" />
      <directionalLight
        ref={sunLightRef}
        position={[12, 18, 8]}
        intensity={0.85}
        color="#9fb3c8"
        castShadow
        shadow-mapSize={[512, 512]}
      />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -45]} receiveShadow>
        <planeGeometry args={[120, 140]} />
        <meshStandardMaterial color="#d6dfd5" roughness={0.95} />
      </mesh>

      {/* Asphalt road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -45]} receiveShadow>
        <planeGeometry args={[6.4, 130]} />
        <meshStandardMaterial color="#2f3b4c" roughness={0.85} />
      </mesh>

      {/* Sidewalks */}
      <mesh position={[-3.9, 0.07, -45]} receiveShadow>
        <boxGeometry args={[1.4, 0.14, 130]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.9} />
      </mesh>
      <mesh position={[3.9, 0.07, -45]} receiveShadow>
        <boxGeometry args={[1.4, 0.14, 130]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.9} />
      </mesh>

      {/* Road center dashes */}
      {DASH_POSITIONS.map((z, idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, z]}>
          <planeGeometry args={[0.16, 1.9]} />
          <meshBasicMaterial color="#f8fafc" transparent opacity={0.7} />
        </mesh>
      ))}

      {/* Glowing live GPS route ribbon in bus lane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -47]}>
        <planeGeometry args={[0.38, 84]} />
        <meshStandardMaterial
          ref={routeRibbonMatRef}
          color="#ef7b3e"
          emissive="#ef7b3e"
          emissiveIntensity={0.1}
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* Checkpoint 1: Curbside Stop Marker (z = -36) */}
      <group position={[3.4, 0, -36]}>
        <mesh position={[0, 1.1, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 2.2, 8]} />
          <meshStandardMaterial color="#2c4059" />
        </mesh>
        <mesh position={[0, 2.1, 0]}>
          <boxGeometry args={[0.55, 0.55, 0.12]} />
          <meshStandardMaterial color="#ef7b3e" emissive="#ef7b3e" emissiveIntensity={0.35} />
        </mesh>
      </group>

      {/* Checkpoint 2/3: School / Club Gate Arch (z = -68) */}
      <group position={[0, 0, -68]}>
        <mesh position={[-3.8, 2.1, 0]}>
          <boxGeometry args={[0.45, 4.2, 0.45]} />
          <meshStandardMaterial color="#2c4059" roughness={0.6} />
        </mesh>
        <mesh position={[3.8, 2.1, 0]}>
          <boxGeometry args={[0.45, 4.2, 0.45]} />
          <meshStandardMaterial color="#2c4059" roughness={0.6} />
        </mesh>
        <RoundedBox args={[8.2, 0.65, 0.55]} radius={0.12} position={[0, 4.3, 0]}>
          <meshStandardMaterial color="#ef7b3e" roughness={0.45} />
        </RoundedBox>
      </group>

      {/* Final Arrival Ring at Home Stop (z = -84) */}
      <mesh
        ref={arrivalRingRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.03, -84]}
        scale={0}
      >
        <ringGeometry args={[2.1, 2.55, 32]} />
        <meshBasicMaterial color="#22c55e" transparent opacity={0.85} />
      </mesh>

      {/* Neighborhood buildings (shared animated warm window material) */}
      <meshStandardMaterial
        ref={windowMatRef}
        color="#1e293b"
        emissive="#1e293b"
        emissiveIntensity={0}
        visible={false}
      />
      {BUILDINGS.map((b) => (
        <group key={b.id} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.h / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial color={b.wallColor} roughness={0.85} />
          </mesh>
          <mesh position={[0, b.h + 0.18, 0]}>
            <boxGeometry args={[b.w + 0.25, 0.36, b.d + 0.25]} />
            <meshStandardMaterial color={b.roofColor} roughness={0.75} />
          </mesh>
          {/* Side windows facing street */}
          {[0.9, 2.1].map((wy, wi) =>
            wy < b.h - 0.5 ? (
              <mesh
                key={wi}
                position={[b.x < 0 ? b.w / 2 + 0.02 : -b.w / 2 - 0.02, wy, 0]}
              >
                <boxGeometry args={[0.06, 0.65, b.d * 0.58]} />
                <meshStandardMaterial
                  color="#fde68a"
                  emissive="#f59e0b"
                  emissiveIntensity={0.45}
                />
              </mesh>
            ) : null,
          )}
        </group>
      ))}

      {/* Stylized low-poly trees */}
      {TREE_POSITIONS.map((pos, idx) => (
        <LowPolyTree key={idx} position={pos} />
      ))}

      {/* Abonne Low-Poly School Bus */}
      <group ref={busGroupRef} position={[0, 0, -10]}>
        {/* Chassis / lower skirt */}
        <RoundedBox args={[1.95, 0.42, 4.4]} radius={0.08} position={[0, 0.52, 0]} castShadow>
          <meshStandardMaterial color="#2c4059" roughness={0.6} />
        </RoundedBox>

        {/* Main bus body (lerps from slate grey -> Abonne orange) */}
        <RoundedBox args={[1.9, 1.32, 4.25]} radius={0.18} position={[0, 1.32, 0]} castShadow>
          <meshStandardMaterial
            ref={bodyMatRef}
            color="#7c8ba1"
            roughness={0.38}
            metalness={0.08}
          />
        </RoundedBox>

        {/* White roof cap + AC unit */}
        <RoundedBox args={[1.65, 0.16, 3.85]} radius={0.07} position={[0, 2.02, 0.05]}>
          <meshStandardMaterial color="#f8fafc" roughness={0.45} />
        </RoundedBox>
        <RoundedBox args={[0.85, 0.18, 1.1]} radius={0.05} position={[0, 2.15, -0.35]}>
          <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
        </RoundedBox>

        {/* Front windshield (facing -z) */}
        <RoundedBox args={[1.55, 0.62, 0.1]} radius={0.04} position={[0, 1.48, -2.1]}>
          <meshStandardMaterial color="#1e293b" roughness={0.15} metalness={0.4} />
        </RoundedBox>

        {/* Side window strips */}
        <mesh position={[-0.96, 1.48, 0.1]}>
          <boxGeometry args={[0.04, 0.55, 3.2]} />
          <meshStandardMaterial color="#1e293b" roughness={0.15} metalness={0.35} />
        </mesh>
        <mesh position={[0.96, 1.48, 0.1]}>
          <boxGeometry args={[0.04, 0.55, 3.2]} />
          <meshStandardMaterial color="#1e293b" roughness={0.15} metalness={0.35} />
        </mesh>

        {/* Front headlights */}
        <mesh position={[-0.64, 0.85, -2.14]}>
          <boxGeometry args={[0.28, 0.18, 0.08]} />
          <meshStandardMaterial
            ref={headlightMatRef}
            color="#fef08a"
            emissive="#fde047"
            emissiveIntensity={0.2}
          />
        </mesh>
        <mesh position={[0.64, 0.85, -2.14]}>
          <boxGeometry args={[0.28, 0.18, 0.08]} />
          <meshStandardMaterial color="#fef08a" emissive="#fde047" emissiveIntensity={1.2} />
        </mesh>

        {/* Rear brake lights */}
        <mesh position={[-0.64, 0.88, 2.14]}>
          <boxGeometry args={[0.28, 0.18, 0.08]} />
          <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0.64, 0.88, 2.14]}>
          <boxGeometry args={[0.28, 0.18, 0.08]} />
          <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.8} />
        </mesh>

        {/* 4 Wheels */}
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
            castShadow
          >
            <cylinderGeometry args={[0.36, 0.36, 0.24, 16]} />
            <meshStandardMaterial color="#0f172a" roughness={0.8} />
          </mesh>
        ))}

        {/* Floating Live GPS Pin Beacon above roof */}
        <group ref={beaconGroupRef} position={[0, 2.95, 0]} scale={0}>
          <mesh position={[0, 0.26, 0]}>
            <sphereGeometry args={[0.28, 18, 18]} />
            <meshStandardMaterial
              color="#ef7b3e"
              emissive="#ef7b3e"
              emissiveIntensity={1.1}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, -0.05, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.2, 0.35, 16]} />
            <meshStandardMaterial color="#ef7b3e" emissive="#ef7b3e" emissiveIntensity={0.9} />
          </mesh>
          <mesh ref={beaconRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]}>
            <ringGeometry args={[0.45, 0.62, 24]} />
            <meshBasicMaterial color="#ef7b3e" transparent opacity={0.7} />
          </mesh>
        </group>
      </group>
    </>
  );
}

export default function BusScene({
  progressRef,
  isActive = true,
  onReady,
  onContextLost,
}: BusSceneProps) {
  const [isMobileViewport] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 1024,
  );
  const [dpr, setDpr] = useState(() => (isMobileViewport ? 1 : 1.25));

  return (
    <Canvas
      shadows={!isMobileViewport}
      frameloop={isActive ? 'always' : 'demand'}
      dpr={isMobileViewport ? 1 : [1, dpr]}
      camera={{ position: [3.2, 2.4, -1.5], fov: 44, near: 0.5, far: 140 }}
      gl={{
        antialias: !isMobileViewport,
        powerPreference: 'high-performance',
        alpha: false,
      }}
      onCreated={({ gl }) => {
        requestAnimationFrame(() => onReady?.());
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
        onIncline={() => setDpr(isMobileViewport ? 1 : 1.5)}
      />
      <AdaptiveDpr pixelated />
      <BusAndWorld progressRef={progressRef} />
    </Canvas>
  );
}

