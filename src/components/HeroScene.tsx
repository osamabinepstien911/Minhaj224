import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Component, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";

/* ────────────────────────────────────────────────────────────────────
   A monumental gothic arch, machined out of polished steel, floating
   in a black architectural void. Reflective, cold, slowly turning.
   ──────────────────────────────────────────────────────────────────── */

function useArchGeometry() {
  return useMemo(() => {
    const outer = new THREE.Shape();
    outer.moveTo(-1.05, -1.8);
    outer.lineTo(-1.05, 0.34);
    outer.quadraticCurveTo(-1.05, 1.18, 0, 1.9);
    outer.quadraticCurveTo(1.05, 1.18, 1.05, 0.34);
    outer.lineTo(1.05, -1.8);
    outer.closePath();

    const hole = new THREE.Path();
    hole.moveTo(-0.79, -1.8);
    hole.lineTo(0.79, -1.8);
    hole.lineTo(0.79, 0.31);
    hole.quadraticCurveTo(0.79, 1.0, 0, 1.6);
    hole.quadraticCurveTo(-0.79, 1.0, -0.79, 0.31);
    hole.closePath();

    outer.holes.push(hole);

    const geo = new THREE.ExtrudeGeometry(outer, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelOffset: 0,
      bevelSegments: 3,
      curveSegments: 26,
    });
    geo.center();
    geo.computeVertexNormals();
    return geo;
  }, []);
}

function Arch({ still }: { still: boolean }) {
  const geo = useArchGeometry();
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    if (still) {
      group.current.rotation.y = -0.34;
      group.current.position.y = 0;
      return;
    }
    group.current.rotation.y += delta * 0.14;
    group.current.position.y = Math.sin(t * 0.45) * 0.14;
    group.current.rotation.z = Math.sin(t * 0.22) * 0.035;
  });

  return (
    <group ref={group} rotation={[0, -0.34, 0]}>
      <mesh geometry={geo}>
        <meshStandardMaterial
          color="#9aa0ad"
          metalness={0.94}
          roughness={0.19}
          envMapIntensity={1.7}
        />
      </mesh>

      {/* dark chrome core suspended in the opening */}
      <mesh position={[0, -0.1, 0]}>
        <sphereGeometry args={[0.44, 64, 64]} />
        <meshStandardMaterial
          color="#07080b"
          metalness={1}
          roughness={0.04}
          envMapIntensity={2.2}
        />
      </mesh>

      {/* thin instrument rings */}
      <Rings still={still} />
    </group>
  );
}

function Rings({ still }: { still: boolean }) {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  const c = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (still) return;
    const t = state.clock.elapsedTime;
    if (a.current) a.current.rotation.z += delta * 0.3;
    if (b.current) {
      b.current.rotation.x += delta * 0.19;
      b.current.rotation.y = Math.sin(t * 0.3) * 0.3;
    }
    if (c.current) c.current.rotation.z -= delta * 0.11;
  });

  return (
    <group>
      <mesh ref={a} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.72, 0.011, 12, 220]} />
        <meshStandardMaterial color="#d6d9e2" metalness={1} roughness={0.28} />
      </mesh>
      <mesh ref={b} rotation={[Math.PI / 1.7, 0.5, 0]}>
        <torusGeometry args={[2.06, 0.008, 12, 220]} />
        <meshStandardMaterial color="#4c8dff" metalness={0.9} roughness={0.35} />
      </mesh>
      <mesh ref={c} rotation={[0.4, 0, Math.PI / 3]}>
        <torusGeometry args={[2.44, 0.014, 12, 240]} />
        <meshStandardMaterial color="#767b88" metalness={1} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Shards({ still, count = 46 }: { still: boolean; count?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 11,
        y: (Math.random() - 0.5) * 7.5,
        z: (Math.random() - 0.5) * 7 - 1.5,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        s: 0.05 + Math.random() * 0.17,
        sp: 0.15 + Math.random() * 0.5,
        ph: Math.random() * Math.PI * 2,
      })),
    [count],
  );

  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = still ? 0 : state.clock.elapsedTime;
    seeds.forEach((s, i) => {
      dummy.position.set(s.x, s.y + Math.sin(t * 0.35 + s.ph) * 0.35, s.z);
      dummy.rotation.set(s.rx + t * s.sp * 0.4, s.ry + t * s.sp * 0.6, 0);
      dummy.scale.setScalar(s.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#c3c7d2" metalness={1} roughness={0.24} />
    </instancedMesh>
  );
}

function Dust({ still, count = 700 }: { still: boolean; count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 16 - 3;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (still || !ref.current) return;
    ref.current.rotation.y += delta * 0.014;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#9fbaff"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/** Shifts the sculpture off-centre on wide screens so type owns the lower left. */
function Stage({ children }: { children: ReactNode }) {
  const { size } = useThree();
  const wide = size.width / size.height > 1.15;
  return <group position={wide ? [1.0, 0.45, 0] : [0, 0.15, 0]}>{children}</group>;
}

function Rig({ still }: { still: boolean }) {
  const { camera, pointer } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const k = 1 - Math.pow(0.001, delta);
    if (still) {
      target.set(0, 0.1, 9.4);
    } else {
      target.set(pointer.x * 1.2, 0.1 + pointer.y * 0.7, 9.4 - Math.abs(pointer.x) * 0.4);
    }
    camera.position.lerp(target, k * 0.55);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

class GLBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Fallback() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(60% 55% at 68% 42%, rgba(76,141,255,0.18) 0%, rgba(6,6,8,0) 70%), radial-gradient(40% 40% at 30% 70%, rgba(201,203,212,0.07) 0%, rgba(6,6,8,0) 70%)",
      }}
    />
  );
}

export default function HeroScene({ still = false }: { still?: boolean }) {
  return (
    <GLBoundary fallback={<Fallback />}>
      <Canvas
        className="h-full w-full"
        dpr={[1, 2]}
        gl={{ 
          antialias: true, 
          alpha: true, 
          powerPreference: "high-performance",
          stencil: false,
          depth: true
        }}
        camera={{ position: [0, 0.1, 9.4], fov: 34, near: 0.1, far: 60 }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.1;
        }}
      >
        <fog attach="fog" args={["#060608", 11, 30]} />

        <ambientLight intensity={0.16} />
        <directionalLight position={[5, 7, 4]} intensity={3.4} color="#ffffff" />
        <directionalLight position={[-6, -2, 3]} intensity={1.1} color="#4c8dff" />
        <pointLight position={[0, 0, -5]} intensity={26} distance={22} color="#9fbaff" />
        <pointLight position={[-4, 3, 2]} intensity={14} distance={16} color="#4c8dff" />

        <Stage>
          <Arch still={still} />
        </Stage>
        <Shards still={still} />
        <Dust still={still} />

        <Environment resolution={256} frames={1}>
          <Lightformer intensity={5} position={[4, 4, 3]} scale={[8, 8, 1]} color="#ffffff" />
          <Lightformer
            intensity={3}
            position={[-5, 1, 2]}
            scale={[6, 10, 1]}
            rotation-y={Math.PI / 2}
            color="#4c8dff"
          />
          <Lightformer
            intensity={2.2}
            position={[0, -4, 3]}
            scale={[10, 4, 1]}
            rotation-x={Math.PI / 2}
            color="#8f94a1"
          />
          <Lightformer
            intensity={1.4}
            position={[0, 0, -6]}
            scale={[12, 12, 1]}
            color="#0b1220"
          />
        </Environment>

        <Rig still={still} />
      </Canvas>
    </GLBoundary>
  );
}
