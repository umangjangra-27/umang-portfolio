// import { Canvas, useFrame } from "@react-three/fiber";
// import { Float, MeshDistortMaterial, Environment, ContactShadows } from "@react-three/drei";
// import { useRef } from "react";
// import * as THREE from "three";

// function SculpturalObject() {
//   const mesh = useRef<THREE.Mesh>(null);
//   useFrame((state, delta) => {
//     if (!mesh.current) return;
//     mesh.current.rotation.y += delta * 0.18;
//     mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
//   });

//   return (
//     <Float speed={1.25} rotationIntensity={0.35} floatIntensity={0.65}>
//       <mesh ref={mesh} scale={1.55}>
//         <icosahedronGeometry args={[1, 5]} />
//         <MeshDistortMaterial
//           color="#7B7B87"
//           roughness={0.22}
//           metalness={0.18}
//           distort={0.28}
//           speed={1.7}
//         />
//       </mesh>
//     </Float>
//   );
// }

// export default function Scene() {
//   return (
//     <div className="scene-wrap" aria-label="Animated abstract 3D sculpture">
//       <Canvas camera={{ position: [0, 0, 5.4], fov: 42 }} dpr={[1, 1.7]}>
//         <ambientLight intensity={1.2} />
//         <directionalLight position={[3, 4, 5]} intensity={2.2} color="#fff4df" />
//         <pointLight position={[-3, -2, 2]} intensity={1.4} color="#CDD8E2" />
//         <SculpturalObject />
//         <Environment preset="studio" />
//         <ContactShadows position={[0, -2.15, 0]} opacity={0.24} scale={5} blur={2.8} />
//       </Canvas>
//       <span className="scene-orbit orbit-one" />
//       <span className="scene-orbit orbit-two" />
//       <span className="scene-note">INTERACTIVE 3D / 01</span>
//     </div>
//   );
// }

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Environment,
  ContactShadows,
  useTexture,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function SculpturalObject() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!mesh.current) return;

    mesh.current.rotation.y += delta * 0.18;
    mesh.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
  });

  return (
    <Float speed={1.25} rotationIntensity={0.35} floatIntensity={0.65}>
      <mesh ref={mesh} scale={1.55}>
        <icosahedronGeometry args={[1, 5]} />
        <MeshDistortMaterial
          color="#7B7B87"
          roughness={0.22}
          metalness={0.18}
          distort={0.28}
          speed={1.7}
        />
      </mesh>
    </Float>
  );
}

function ProfilePhoto() {
  const texture = useTexture("/umang.jpeg");
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.12}>
      <group position={[0, 0, 1.8]}>
        {/* Profile photo */}
        <mesh>
          <circleGeometry args={[0.78, 96]} />
          <meshBasicMaterial
            map={texture}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>

        {/* Cream-colored border */}
        <mesh position={[0, 0, -0.025]}>
          <ringGeometry args={[0.79, 0.85, 96]} />
          <meshStandardMaterial
            color="#E1DBCA"
            metalness={0.35}
            roughness={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function Scene() {
  return (
    <div
      className="scene-wrap"
      aria-label="Animated 3D portfolio scene"
    >
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        dpr={[1, 1.7]}
      >
        <ambientLight intensity={1.2} />

        <directionalLight
          position={[3, 4, 5]}
          intensity={2.2}
          color="#fff4df"
        />

        <pointLight
          position={[-3, -2, 2]}
          intensity={1.4}
          color="#CDD8E2"
        />

        <SculpturalObject />

        <Suspense fallback={null}>
          <ProfilePhoto />
        </Suspense>

        <Environment preset="studio" />

        <ContactShadows
          position={[0, -2.15, 0]}
          opacity={0.24}
          scale={5}
          blur={2.8}
        />
      </Canvas>

      <span className="scene-orbit orbit-one" />
      <span className="scene-orbit orbit-two" />
      <span className="scene-note">INTERACTIVE 3D / 01</span>
    </div>
  );
}
