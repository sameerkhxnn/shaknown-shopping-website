'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import {
  OrbitControls,
  PerspectiveCamera,
  Environment,
  Lightformer,
  ContactShadows,
  Float,
} from '@react-three/drei';
import { Component, ReactNode, Suspense, useRef } from 'react';
import * as THREE from 'three';

interface Product3DViewerProps {
  colorHex?: string;
  colorName?: string;
  productName?: string;
}

class ViewerErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function GarmentSculpture({ colorHex = '#111111' }: { colorHex?: string }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
    }
  });

  const fabricColor = new THREE.Color(colorHex);
  const accentColor = fabricColor
    .clone()
    .offsetHSL(0, 0, colorHex === '#000000' || colorHex === '#0a0a0a' ? 0.12 : -0.1);

  return (
    <Float speed={1.8} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={groupRef} position={[0, 0.1, 0]}>
        {/* Main Garment Torso Silhouette */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[0.78, 0.84, 2.05, 48, 16]} />
          <meshStandardMaterial
            color={fabricColor}
            roughness={0.78}
            metalness={0.08}
          />
        </mesh>

        {/* Ribbed Collar */}
        <mesh castShadow position={[0, 1.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.36, 0.065, 20, 48]} />
          <meshStandardMaterial
            color={accentColor}
            roughness={0.85}
            metalness={0.05}
          />
        </mesh>

        {/* Left Dropped Sleeve */}
        <mesh castShadow position={[-1.06, 0.56, 0]} rotation={[0, 0, Math.PI / 3.4]}>
          <cylinderGeometry args={[0.28, 0.34, 0.95, 32]} />
          <meshStandardMaterial
            color={fabricColor}
            roughness={0.78}
            metalness={0.08}
          />
        </mesh>

        {/* Right Dropped Sleeve */}
        <mesh castShadow position={[1.06, 0.56, 0]} rotation={[0, 0, -Math.PI / 3.4]}>
          <cylinderGeometry args={[0.28, 0.34, 0.95, 32]} />
          <meshStandardMaterial
            color={fabricColor}
            roughness={0.78}
            metalness={0.08}
          />
        </mesh>

        {/* Architectural Shoulder Yoke */}
        <mesh castShadow position={[0, 0.92, 0]} scale={[1.15, 0.28, 0.85]}>
          <sphereGeometry args={[0.85, 36, 24]} />
          <meshStandardMaterial
            color={fabricColor}
            roughness={0.75}
            metalness={0.1}
          />
        </mesh>

        {/* Minimalist Metal Atelier Tag */}
        <mesh position={[0, 0.72, 0.79]}>
          <boxGeometry args={[0.24, 0.08, 0.02]} />
          <meshStandardMaterial color="#e5e5e5" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Pedestal Ring */}
        <mesh position={[0, -1.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.15, 1.2, 64]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.18} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Product3DViewer({
  colorHex = '#111111',
  colorName = 'Black',
  productName = 'Garment',
}: Product3DViewerProps) {
  const fallbackView = (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-zinc-950">
      <div
        className="w-16 h-16 rounded-full border border-white/20 mb-4"
        style={{ backgroundColor: colorHex }}
      />
      <p className="text-sm text-white font-medium mb-1">{productName}</p>
      <p className="text-xs text-gray-500">
        3D WebGL preview is unavailable in this browser environment.
      </p>
    </div>
  );

  return (
    <div className="relative w-full h-[400px] bg-zinc-950 border border-white/10 rounded-xl overflow-hidden">
      <div className="absolute top-4 left-4 z-10 pointer-events-none">
        <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
          Interactive 3D Silhouette
        </p>
        <p className="text-xs text-white/80 mt-0.5">
          {productName} · {colorName}
        </p>
      </div>

      <ViewerErrorBoundary fallback={fallbackView}>
        <Canvas shadows dpr={[1, 2]}>
          <Suspense fallback={null}>
            <PerspectiveCamera makeDefault position={[0, 0.35, 4.4]} fov={40} />
            <OrbitControls
              enableZoom={true}
              minDistance={3}
              maxDistance={6.5}
              enablePan={false}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 1.75}
            />
            <ambientLight intensity={0.55} />
            <spotLight
              position={[4, 6, 5]}
              angle={0.35}
              penumbra={0.8}
              intensity={2.4}
              castShadow
            />
            <pointLight position={[-4, 2, -4]} intensity={0.9} color="#c4b5fd" />
            <pointLight position={[0, -2, 3]} intensity={0.5} />
            <GarmentSculpture colorHex={colorHex} />
            <ContactShadows
              position={[0, -1.35, 0]}
              opacity={0.55}
              scale={6}
              blur={2.4}
              far={3}
            />
            {/* Procedural studio lighting without external HDR fetch */}
            <Environment resolution={256}>
              <group rotation={[-Math.PI / 3, 0, 1]}>
                <Lightformer
                  form="circle"
                  intensity={2.5}
                  position={[0, 5, -9]}
                  scale={[10, 10, 1]}
                />
                <Lightformer
                  form="ring"
                  intensity={1.5}
                  position={[10, 5, 0]}
                  rotation={[0, Math.PI / 2, 0]}
                  scale={[6, 6, 1]}
                />
                <Lightformer
                  form="rect"
                  intensity={1.2}
                  position={[-10, 2, 2]}
                  rotation={[0, -Math.PI / 2, 0]}
                  scale={[10, 4, 1]}
                />
              </group>
            </Environment>
          </Suspense>
        </Canvas>
      </ViewerErrorBoundary>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none bg-black/60 backdrop-blur-sm border border-white/10 px-4 py-1.5 rounded-full">
        <span className="text-white/70 text-[10px] tracking-[0.2em] uppercase">
          Drag to Rotate · Scroll to Zoom
        </span>
      </div>
    </div>
  );
}
