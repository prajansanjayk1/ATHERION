'use client';

import { useRef, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Shape({ position, geometry, color, speed, rotationSpeed }: any) {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  
  useFrame((state, delta) => {
    if (!mesh.current) return;
    
    // Rotation (faster when hovered)
    mesh.current.rotation.x += rotationSpeed + (hovered ? 0.02 : 0);
    mesh.current.rotation.y += rotationSpeed + (hovered ? 0.02 : 0);

    // Scroll parallax effect
    const scrollY = window.scrollY;
    mesh.current.position.y = THREE.MathUtils.lerp(
        mesh.current.position.y,
        position[1] + scrollY * 0.002 * speed + (clicked ? 0.5 : 0),
        0.1
    );

    // Scale effect
    const targetScale = hovered ? 0.8 : 0.5;
    mesh.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh 
        ref={mesh} 
        position={position} 
        scale={0.5} 
        geometry={geometry}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
        onClick={() => setClicked(!clicked)}
      >
        <MeshDistortMaterial 
          color={hovered ? 'white' : color} 
          speed={hovered ? 4 : 2} 
          distort={hovered ? 0.6 : 0.4} 
          roughness={0} 
          metalness={0.8} 
          bumpScale={0.005}
        />
      </mesh>
    </Float>
  );
}

const FloatingShapes = () => {
    const { width, height } = useThree((state) => state.viewport);
    
    const geometries = useMemo(() => [
        new THREE.IcosahedronGeometry(1, 0),
        new THREE.TorusKnotGeometry(0.8, 0.2, 100, 16),
        new THREE.OctahedronGeometry(1, 0),
    ], []);

    const shapes = useMemo(() => {
        const items = [];
        for (let i = 0; i < 15; i++) {
            items.push({
                geometry: geometries[Math.floor(Math.random() * geometries.length)],
                position: [
                    (Math.random() - 0.5) * width * 1.5,
                    (Math.random() - 0.5) * height * 2, 
                    (Math.random() * -10) - 2 // z: -12 to -2 (behind content)
                ],
                color: Math.random() > 0.5 ? '#4fa1f5' : '#a855f7', // Blue or Purple
                speed: (Math.random() - 0.5) * 2,
                rotationSpeed: Math.random() * 0.02
            });
        }
        return items;
    }, [geometries, width, height]);

    return (
        <group>
            {shapes.map((shape, i) => (
                <Shape key={i} {...shape} />
            ))}
             <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
             <directionalLight position={[-10, -10, -5]} intensity={1} color="#a855f7" />
        </group>
    );
};

export default FloatingShapes;
