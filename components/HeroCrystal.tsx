'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const HeroCrystal = () => {
    const mesh = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!mesh.current) return;
        const time = state.clock.getElapsedTime();
        mesh.current.rotation.x = time * 0.1;
        mesh.current.rotation.y = time * 0.15;
    });

    return (
        <group position={[3, 0, -2]}> 
            <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                <mesh ref={mesh} scale={2.5}>
                    <icosahedronGeometry args={[1, 0]} />
                    <MeshDistortMaterial
                        color="#ffffff"
                        envMapIntensity={1}
                        clearcoat={1}
                        clearcoatRoughness={0.1}
                        metalness={0.9}
                        roughness={0.1}
                        distort={0.4}
                        speed={2}
                    />
                </mesh>
            </Float>
            <pointLight position={[-2, 2, 2]} intensity={2} color="#4fa1f5" />
        </group>
    );
};

export default HeroCrystal;
