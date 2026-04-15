import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const Nodes = ({ count = 40 }) => {
  const meshRef = useRef();
  const lightRef = useRef();

  // Generate random positions
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 20;
      temp.push(new THREE.Vector3(x, y, z));
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Slow rotation
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.05;
      meshRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
    }

    // Mouse influence
    const { x, y } = state.mouse;
    if (lightRef.current) {
      lightRef.current.position.set(x * 10, y * 10, 5);
    }
  });

  return (
    <group ref={meshRef}>
      {particles.map((pos, i) => (
        <Float
          key={i}
          speed={1.5} 
          rotationIntensity={0.5} 
          floatIntensity={0.5}
          position={pos}
        >
          <Sphere args={[0.12, 16, 16]}>
            <MeshDistortMaterial
              color="#00D4FF"
              speed={2}
              distort={0.4}
              radius={1}
              transparent
              opacity={0.6}
              metalness={0.8}
              roughness={0.2}
            />
          </Sphere>
        </Float>
      ))}
      <pointLight ref={lightRef} intensity={2} color="#7c5af6" />
    </group>
  );
};

const ThreeBackground = () => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: -1,
      pointerEvents: 'none',
      background: 'radial-gradient(circle at center, rgba(14,165,233,0.12) 0%, transparent 35%), radial-gradient(circle at top right, rgba(139,92,246,0.1) 0%, transparent 40%)'
    }}>
      <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
        <Nodes />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
