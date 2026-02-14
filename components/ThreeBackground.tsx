'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Network() {
  const count = 100;
  const connections = useMemo(() => {
    const points = [];
    for (let i = 0; i < count; i++) {
        points.push(new THREE.Vector3(
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10
        ));
    }
    return points;
  }, []);

  const linesRef = useRef<THREE.LineSegments>(null);
  const particlesRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Rotate the entire system slowly
    if (linesRef.current) {
      linesRef.current.rotation.y = time * 0.05;
      linesRef.current.rotation.x = time * 0.02;
    }
    if (particlesRef.current) {
        particlesRef.current.rotation.y = time * 0.05;
        particlesRef.current.rotation.x = time * 0.02;
    }
  });

  // Create geometry for lines
  const lineGeometry = useMemo(() => {
      const geo = new THREE.BufferGeometry();
      const positions: number[] = [];
      
      // Connect points that are close to each other
      for (let i = 0; i < count; i++) {
          for (let j = i + 1; j < count; j++) {
              const dist = connections[i].distanceTo(connections[j]);
              if (dist < 3) {
                  positions.push(connections[i].x, connections[i].y, connections[i].z);
                  positions.push(connections[j].x, connections[j].y, connections[j].z);
              }
          }
      }
      
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      return geo;
  }, [connections]);

  // Create geometry for particles
  const particleGeometry = useMemo(() => {
      const geo = new THREE.BufferGeometry();
      const positions: number[] = [];
      connections.forEach(p => positions.push(p.x, p.y, p.z));
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      return geo;
  }, [connections]);

  return (
    <>
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#4fa1f5" transparent opacity={0.15} />
      </lineSegments>
      <points ref={particlesRef} geometry={particleGeometry}>
          <pointsMaterial size={0.05} color="#4fa1f5" transparent opacity={0.6} sizeAttenuation />
      </points>
    </>
  );
}

import FloatingShapes from './FloatingShapes';
import HeroCrystal from './HeroCrystal';
import { Environment } from '@react-three/drei';
import { usePathname } from 'next/navigation';

// ... (keep Network function as is)

const ThreeBackground = () => {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
        <Network />
        <FloatingShapes />
        {isHomePage && <HeroCrystal />}
        <ambientLight intensity={0.2} />
        <Environment preset="city" />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none opacity-30" />
    </div>
  );
};

export default ThreeBackground;
