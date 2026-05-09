'use client';

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import styles from './EarthGlobe.module.css';

function AnimatedSphere({ scrollProgress }) {
  const meshRef = useRef();
  const { viewport } = useThree();

  // Shift colors based on scroll
  const color = useMemo(() => {
    if (scrollProgress < 0.3) return new THREE.Color('#059669');
    if (scrollProgress < 0.75) return new THREE.Color('#64748B');
    return new THREE.Color('#059669');
  }, [scrollProgress]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      // Subtle breathing
      const s = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
      meshRef.current.scale.set(s, s, s);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color={color}
          roughness={0.4}
          metalness={0.3}
          distort={0.3}
          speed={2}
          transparent
          opacity={0.85}
        />
      </Sphere>
      {/* Wireframe overlay */}
      <Sphere args={[1.55, 32, 32]}>
        <meshBasicMaterial
          color={color}
          wireframe
          transparent
          opacity={0.08}
        />
      </Sphere>
    </Float>
  );
}

function Particles({ count = 200 }) {
  const points = useRef();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.5 + Math.random() * 2;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y += 0.001;
      points.current.rotation.x += 0.0005;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#059669"
        size={0.02}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function EarthGlobe() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);

    function handleScroll() {
      const sp = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(sp);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Skip 3D on mobile for performance
  if (isMobile) return null;

  return (
    <div className={styles.canvasWrapper}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 3, 5]} intensity={1} color="#F0FDF4" />
        <directionalLight position={[-5, -3, -5]} intensity={0.3} color="#059669" />
        <AnimatedSphere scrollProgress={scrollProgress} />
        <Particles count={150} />
      </Canvas>
    </div>
  );
}
