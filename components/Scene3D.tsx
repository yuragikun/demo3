
import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Points, PointMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// Fix for R3F intrinsic elements type errors when global augmentation is missing
const Mesh = 'mesh' as any;
const TorusKnotGeometry = 'torusKnotGeometry' as any;
const AmbientLight = 'ambientLight' as any;
const SpotLight = 'spotLight' as any;
const PointLight = 'pointLight' as any;
const Fog = 'fog' as any;
// Added Color workaround to fix the 'JSX.IntrinsicElements' error for the 'color' tag
const Color = 'color' as any;

const ParticleCloud = () => {
  const points = useMemo(() => {
    // 粒子の範囲を広げて奥行きを出す
    const p = new Float32Array(2000 * 3);
    for (let i = 0; i < 2000; i++) {
      p[i * 3] = (Math.random() - 0.5) * 40;
      p[i * 3 + 1] = (Math.random() - 0.5) * 40;
      p[i * 3 + 2] = (Math.random() - 0.5) * 50 - 10; // 奥の方まで配置
    }
    return p;
  }, []);

  const ref = useRef<THREE.Points>(null!);
  useFrame((state) => {
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.015;
    ref.current.position.x = state.mouse.x * 0.8;
    ref.current.position.y = state.mouse.y * 0.8;
  });

  return (
    <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#000000"
        size={0.07}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.12}
      />
    </Points>
  );
};

const FloatingStructure = () => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t / 4) * 0.4 + state.mouse.y * 0.15;
    meshRef.current.rotation.y = Math.cos(t / 4) * 0.4 + state.mouse.x * 0.15;
    meshRef.current.position.y = Math.sin(t / 2) * 0.15;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.2}>
      <Mesh 
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <TorusKnotGeometry args={[2.8, 0.5, 256, 32]} />
        <MeshDistortMaterial
          color="#000000"
          speed={2.5}
          distort={0.35}
          radius={1}
          wireframe
          transparent
          opacity={0.06}
        />
      </Mesh>
    </Float>
  );
};

const Scene3D: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-[#fafafa]">
      <Canvas dpr={[1, 2]} gl={{ antialias: true }}>
        {/* 背景色とフォグを完全に同期 */}
        {/* Replaced <color> with <Color> constant to fix Property 'color' does not exist error */}
        <Color attach="background" args={['#fafafa']} />
        
        <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={45} />
        
        <AmbientLight intensity={1.8} />
        <SpotLight 
          position={[15, 20, 10]} 
          angle={0.2} 
          penumbra={1} 
          intensity={3} 
          color="#ffffff" 
        />
        <PointLight position={[-15, -15, -10]} intensity={1.5} color="#000000" />
        
        <FloatingStructure />
        <ParticleCloud />
        
        {/* フォグの開始位置と終了位置を詰め、奥行き感を強調 */}
        <Fog attach="fog" args={['#fafafa', 5, 22]} />
      </Canvas>
    </div>
  );
};

export default Scene3D;
