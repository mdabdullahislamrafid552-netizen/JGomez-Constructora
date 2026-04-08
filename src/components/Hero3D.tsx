import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, Float, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

function ArchitecturalComposition() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      // Very slow, elegant rotation
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    }
  });

  // Premium concrete/plaster material
  const material = new THREE.MeshStandardMaterial({ 
    color: '#EFEFEF', 
    roughness: 0.9, 
    metalness: 0.1 
  });

  // Accent gold material
  const accentMaterial = new THREE.MeshStandardMaterial({
    color: '#D4AF37', 
    roughness: 0.2,
    metalness: 0.9
  });

  // Dark contrast material
  const darkMaterial = new THREE.MeshStandardMaterial({
    color: '#2A4240', // primary-dark
    roughness: 0.8,
    metalness: 0.2
  });

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
        {/* Base Slab */}
        <mesh position={[0, -1.5, 0]} receiveShadow castShadow material={material}>
          <boxGeometry args={[10, 0.4, 8]} />
        </mesh>
        
        {/* Main Wall */}
        <mesh position={[-2, 1, -1]} receiveShadow castShadow material={material}>
          <boxGeometry args={[0.6, 5, 6]} />
        </mesh>

        {/* Intersecting Dark Wall */}
        <mesh position={[1.5, 0.5, -2.5]} receiveShadow castShadow material={darkMaterial}>
          <boxGeometry args={[5, 4, 0.4]} />
        </mesh>

        {/* Cantilever Roof */}
        <mesh position={[1, 3.5, 0]} receiveShadow castShadow material={material}>
          <boxGeometry args={[9, 0.4, 7]} />
        </mesh>

        {/* Accent Pillar 1 */}
        <mesh position={[3.5, 1, 2]} receiveShadow castShadow material={accentMaterial}>
          <boxGeometry args={[0.15, 5, 0.15]} />
        </mesh>

        {/* Accent Pillar 2 */}
        <mesh position={[4.5, 1, 2]} receiveShadow castShadow material={accentMaterial}>
          <boxGeometry args={[0.15, 5, 0.15]} />
        </mesh>
        
        {/* Decorative Block */}
        <mesh position={[2, -1, 2.5]} receiveShadow castShadow material={material}>
          <boxGeometry args={[2, 0.6, 2]} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-auto cursor-grab active:cursor-grabbing">
      <Canvas shadows camera={{ position: [12, 6, 14], fov: 35 }}>
        <color attach="background" args={['#1A1A1A']} />
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[10, 20, 10]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0001}
        />
        <directionalLight 
          position={[-10, 10, -10]} 
          intensity={0.5} 
          color="#D4AF37"
        />
        <PresentationControls 
          global 
          config={{ mass: 2, tension: 500 }} 
          snap={{ mass: 4, tension: 1500 }} 
          rotation={[0, 0.3, 0]} 
          polar={[-Math.PI / 4, Math.PI / 4]} 
          azimuth={[-Math.PI / 2, Math.PI / 2]}
        >
          <ArchitecturalComposition />
        </PresentationControls>
        <ContactShadows 
          position={[0, -3, 0]} 
          opacity={0.8} 
          scale={30} 
          blur={2.5} 
          far={10} 
          resolution={512} 
          color="#000000" 
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
