import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function GoldU({ mouse }: { mouse: React.RefObject<{ x: number; y: number }> }) {
    const meshRef = useRef<THREE.Mesh>(null);
    const materialRef = useRef<THREE.MeshStandardMaterial>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        const t = state.clock.elapsedTime;

        meshRef.current.rotation.y = t * 0.15 + (mouse.current?.x || 0) * 0.3;
        meshRef.current.rotation.x = Math.sin(t * 0.1) * 0.1 + (mouse.current?.y || 0) * 0.15;
        meshRef.current.rotation.z = Math.sin(t * 0.08) * 0.05;
    });

    const goldColor = useMemo(() => new THREE.Color('#c5a059'), []);
    const emissiveColor = useMemo(() => new THREE.Color('#8a6d2f'), []);

    return (
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <mesh ref={meshRef} scale={1.8}>
                <torusGeometry args={[1, 0.4, 64, 128]} />
                <meshStandardMaterial
                    ref={materialRef}
                    color={goldColor}
                    emissive={emissiveColor}
                    emissiveIntensity={0.3}
                    metalness={0.9}
                    roughness={0.15}
                    envMapIntensity={1.5}
                />
            </mesh>
        </Float>
    );
}

function FloatingParticles() {
    const particlesRef = useRef<THREE.Points>(null);
    const count = 200;

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 15;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return pos;
    }, []);

    useFrame((state) => {
        if (!particlesRef.current) return;
        particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
        particlesRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    });

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.02}
                color="#c5a059"
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
}

function AbstractShapes() {
    const group1 = useRef<THREE.Mesh>(null);
    const group2 = useRef<THREE.Mesh>(null);
    const group3 = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        const t = state.clock.elapsedTime;
        if (group1.current) {
            group1.current.rotation.x = t * 0.05;
            group1.current.rotation.y = t * 0.08;
            group1.current.position.y = Math.sin(t * 0.3) * 0.3;
        }
        if (group2.current) {
            group2.current.rotation.x = t * 0.07;
            group2.current.rotation.z = t * 0.04;
            group2.current.position.y = Math.cos(t * 0.25) * 0.4;
        }
        if (group3.current) {
            group3.current.rotation.y = t * 0.06;
            group3.current.rotation.z = t * 0.03;
            group3.current.position.x = Math.sin(t * 0.2) * 0.3;
        }
    });

    return (
        <>
            <mesh ref={group1} position={[-3.5, 1.5, -3]}>
                <icosahedronGeometry args={[0.6, 1]} />
                <MeshDistortMaterial
                    color="#c5a059"
                    emissive="#8a6d2f"
                    emissiveIntensity={0.2}
                    metalness={0.8}
                    roughness={0.3}
                    transparent
                    opacity={0.15}
                    distort={0.3}
                    speed={2}
                />
            </mesh>
            <mesh ref={group2} position={[4, -1, -4]}>
                <octahedronGeometry args={[0.8, 0]} />
                <meshStandardMaterial
                    color="#c5a059"
                    metalness={0.9}
                    roughness={0.2}
                    transparent
                    opacity={0.1}
                    wireframe
                />
            </mesh>
            <mesh ref={group3} position={[3.5, 2.5, -2]}>
                <dodecahedronGeometry args={[0.4, 0]} />
                <meshStandardMaterial
                    color="#c5a059"
                    emissive="#c5a059"
                    emissiveIntensity={0.15}
                    metalness={0.9}
                    roughness={0.1}
                    transparent
                    opacity={0.2}
                />
            </mesh>
        </>
    );
}

function Scene({ mouse }: { mouse: React.RefObject<{ x: number; y: number }> }) {
    return (
        <>
            <ambientLight intensity={0.3} />
            <directionalLight position={[5, 5, 5]} intensity={1} color="#fff8e7" />
            <directionalLight position={[-5, -3, 3]} intensity={0.4} color="#c5a059" />
            <pointLight position={[0, 0, 4]} intensity={0.8} color="#c5a059" distance={15} />
            <GoldU mouse={mouse} />
            <FloatingParticles />
            <AbstractShapes />
        </>
    );
}

export default function HeroScene() {
    const mouse = useRef({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent) => {
        mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    return (
        <div className="hero-canvas" onMouseMove={handleMouseMove}>
            <Canvas
                camera={{ position: [0, 0, 6], fov: 45 }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
            >
                <Scene mouse={mouse} />
            </Canvas>
        </div>
    );
}
