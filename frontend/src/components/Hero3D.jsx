import { Float } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Component, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function LowPolyLaptop({ position = [-1.25, -0.3, 0.2], rotation = [0.22, 0.45, -0.06] }) {
  return (
    <Float speed={2} rotationIntensity={0.35} floatIntensity={0.5}>
      <group position={position} rotation={rotation}>
        {/* Laptop Base */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[1.45, 0.08, 1.0]} />
          <meshStandardMaterial color="#182135" metalness={0.75} roughness={0.28} />
        </mesh>
        {/* Keyboard Deck Accent */}
        <mesh position={[0, 0.045, -0.06]}>
          <boxGeometry args={[1.22, 0.015, 0.56]} />
          <meshStandardMaterial color="#0B0F1A" roughness={0.6} />
        </mesh>
        {/* Trackpad */}
        <mesh position={[0, 0.045, 0.32]}>
          <boxGeometry args={[0.42, 0.015, 0.22]} />
          <meshStandardMaterial color="#E11D2E" emissive="#E11D2E" emissiveIntensity={0.45} />
        </mesh>

        {/* Screen Lid */}
        <group position={[0, 0.46, -0.47]} rotation={[-0.24, 0, 0]}>
          <mesh>
            <boxGeometry args={[1.45, 0.92, 0.06]} />
            <meshStandardMaterial color="#111827" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* Glowing Screen */}
          <mesh position={[0, 0, 0.035]}>
            <planeGeometry args={[1.32, 0.78]} />
            <meshStandardMaterial
              color="#0B0F1A"
              emissive="#1D1220"
              emissiveIntensity={0.75}
              roughness={0.3}
            />
          </mesh>
          {/* Code Lines on Screen */}
          <mesh position={[-0.24, 0.18, 0.04]}>
            <planeGeometry args={[0.62, 0.05]} />
            <meshBasicMaterial color="#E11D2E" />
          </mesh>
          <mesh position={[-0.1, 0.07, 0.04]}>
            <planeGeometry args={[0.88, 0.04]} />
            <meshBasicMaterial color="#F8FAFC" />
          </mesh>
          <mesh position={[-0.18, -0.04, 0.04]}>
            <planeGeometry args={[0.72, 0.04]} />
            <meshBasicMaterial color="#94A3B8" />
          </mesh>
          <mesh position={[-0.28, -0.15, 0.04]}>
            <planeGeometry args={[0.52, 0.04]} />
            <meshBasicMaterial color="#E11D2E" />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

function CodeCube({ position = [1.28, 0.55, -0.1] }) {
  const outerRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.x += delta * 0.4;
      outerRef.current.rotation.y += delta * 0.55;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.45;
    }
  });

  return (
    <Float speed={2.6} rotationIntensity={0.4} floatIntensity={0.75}>
      <group position={position}>
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[0.58, 0]} />
          <meshStandardMaterial
            color="#0B0F1A"
            metalness={0.85}
            roughness={0.18}
            emissive="#E11D2E"
            emissiveIntensity={0.22}
          />
        </mesh>
        <mesh scale={1.16}>
          <icosahedronGeometry args={[0.58, 0]} />
          <meshBasicMaterial color="#E11D2E" wireframe transparent opacity={0.55} />
        </mesh>
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[0.88, 0.025, 16, 64]} />
          <meshStandardMaterial
            color="#E11D2E"
            emissive="#E11D2E"
            emissiveIntensity={0.9}
            roughness={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
}

function GlowingOrbs() {
  const orbPositions = useMemo(
    () => [
      { pos: [-1.4, 1.2, -0.6], radius: 0.14, speed: 1.8 },
      { pos: [1.55, -0.95, 0.35], radius: 0.18, speed: 2.2 },
      { pos: [0.35, 1.45, -0.4], radius: 0.1, speed: 2.8 },
      { pos: [-0.45, -1.25, 0.5], radius: 0.12, speed: 2.4 },
      { pos: [0.85, -0.15, -0.8], radius: 0.09, speed: 3.1 },
    ],
    []
  );

  return (
    <>
      {orbPositions.map((orb, idx) => (
        <Float key={idx} speed={orb.speed} floatIntensity={0.85}>
          <mesh position={orb.pos}>
            <sphereGeometry args={[orb.radius, 24, 24]} />
            <meshStandardMaterial
              color="#FF3B4E"
              emissive="#E11D2E"
              emissiveIntensity={1.6}
              roughness={0.15}
              metalness={0.2}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function InteractiveRig({ scrollRatioRef, reducedMotion }) {
  const rigRef = useRef(null);

  useFrame((state) => {
    if (!rigRef.current || reducedMotion) return;
    const targetRotY = state.pointer.x * 0.35;
    const targetRotX = -state.pointer.y * 0.25 + scrollRatioRef.current * 0.45;
    const targetPosY = -scrollRatioRef.current * 0.7;

    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, 0.06);
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, 0.06);
    rigRef.current.position.y = THREE.MathUtils.lerp(rigRef.current.position.y, targetPosY, 0.06);
  });

  return (
    <group ref={rigRef}>
      <LowPolyLaptop />
      <CodeCube />
      <GlowingOrbs />
    </group>
  );
}

export default function Hero3D() {
  const reducedMotion = useReducedMotion();
  const scrollRatioRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = Math.max(window.innerHeight, 650);
      scrollRatioRef.current = Math.min(1, Math.max(0, window.scrollY / heroHeight));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-30"
      >
        <div className="h-72 w-72 rounded-full bg-gradient-to-tr from-[#E11D2E]/30 to-[#0B0F1A]/20 blur-3xl" />
      </div>
    );
  }

  return (
    <WebGLErrorBoundary fallback={null}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 5, 4]} intensity={1.4} color="#ffffff" />
          <pointLight position={[-3, -2, 3]} intensity={1.8} color="#E11D2E" />
          <InteractiveRig scrollRatioRef={scrollRatioRef} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
