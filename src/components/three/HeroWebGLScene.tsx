'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  cyberFieldFragmentShader,
  cyberFieldVertexShader,
} from './shaders/cyberFieldShader';

interface SceneProps {
  isMobile: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

function CyberFieldPlane({ mouseRef, isMobile }: SceneProps) {
  const { size } = useThree();
  const matRef = useRef<THREE.ShaderMaterial | null>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(size.width || 1280, size.height || 720) },
      uIntensity: { value: isMobile ? 0.72 : 1.0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (matRef.current) {
      matRef.current.uniforms.uResolution.value.set(size.width, size.height);
      matRef.current.uniforms.uIntensity.value = isMobile ? 0.72 : 1.0;
    }
  }, [size.width, size.height, isMobile]);

  useEffect(() => {
    const mat = matRef.current;
    return () => {
      mat?.dispose();
    };
  }, []);

  useFrame((_, delta) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value += delta;
    matRef.current.uniforms.uMouse.value.lerp(
      new THREE.Vector2(mouseRef.current.x, mouseRef.current.y),
      0.06
    );
  });

  return (
    <mesh position={[0, 0, -4]} scale={[18, 11, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={cyberFieldVertexShader}
        fragmentShader={cyberFieldFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function DigitalParticles({ isMobile, mouseRef }: SceneProps) {
  const pointsRef = useRef<THREE.Points | null>(null);
  const count = isMobile ? 180 : 560;

  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const cCyan = new THREE.Color('#36dce7');
    const cViolet = new THREE.Color('#8b72ff');
    const cMagenta = new THREE.Color('#f04da8');

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (seededRandom(i * 3 + 1) - 0.5) * 14;
      positions[i * 3 + 1] = (seededRandom(i * 3 + 2) - 0.5) * 9;
      positions[i * 3 + 2] = (seededRandom(i * 3 + 3) - 0.5) * 6 - 1;

      const pick = i % 7 === 0 ? cMagenta : i % 3 === 0 ? cViolet : cCyan;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: isMobile ? 0.036 : 0.03,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    return { geometry: geo, material: mat };
  }, [count, isMobile]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.035;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      (mouseRef.current.y - 0.5) * 0.25,
      0.04
    );
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      (mouseRef.current.x - 0.5) * 0.45,
      0.04
    );
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

function OrbitalLattice({ isMobile, mouseRef }: SceneProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const ringARef = useRef<THREE.Mesh | null>(null);
  const ringBRef = useRef<THREE.Mesh | null>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y += delta * 0.14;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      (mouseRef.current.y - 0.5) * 0.45,
      0.05
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      (mouseRef.current.x - 0.5) * -0.35,
      0.05
    );

    if (ringARef.current) ringARef.current.rotation.z = t * 0.25;
    if (ringBRef.current) ringBRef.current.rotation.x = t * 0.2;
  });

  return (
    <group
      ref={groupRef}
      position={isMobile ? [0, -0.35, -1.8] : [2.35, 0.05, -1.35]}
      scale={isMobile ? 0.72 : 1.05}
    >
      <mesh>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial color="#36dce7" wireframe transparent opacity={0.14} />
      </mesh>
      <mesh ref={ringARef} rotation={[Math.PI / 2.4, 0.25, 0]}>
        <torusGeometry args={[2.1, 0.008, 12, 96]} />
        <meshBasicMaterial color="#8b72ff" transparent opacity={0.42} />
      </mesh>
      {!isMobile ? (
        <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, 0.5, 0]}>
          <torusGeometry args={[2.42, 0.006, 12, 96]} />
          <meshBasicMaterial color="#f04da8" transparent opacity={0.28} />
        </mesh>
      ) : null}
    </group>
  );
}

export default function HeroWebGLScene({
  isActive,
  isMobile,
  mouseRef,
}: {
  isActive: boolean;
  isMobile: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.2] : [1, 1.75]}
      frameloop={isActive ? 'always' : 'demand'}
      camera={{ position: [0, 0, 5.2], fov: 46 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <CyberFieldPlane isMobile={isMobile} mouseRef={mouseRef} />
      <DigitalParticles isMobile={isMobile} mouseRef={mouseRef} />
      <OrbitalLattice isMobile={isMobile} mouseRef={mouseRef} />
    </Canvas>
  );
}
