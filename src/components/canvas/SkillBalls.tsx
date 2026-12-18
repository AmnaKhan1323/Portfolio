import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Decal, Preload, useTexture } from "@react-three/drei";
import * as THREE from "three";

import CanvasLoader from "../layout/Loader";
import { technologies } from "../../constants";

/**
 * All skill balls share ONE WebGL canvas/context (instead of one canvas per
 * icon), so the 3D rotating icons stay smooth on mobile and never hit the
 * browser's WebGL context limit. Each ball gently swings/rotates in 3D with
 * its icon decal facing the viewer, floats, and scales up on hover/tap.
 */

const useCols = () => {
  const [cols, setCols] = useState(6);
  useEffect(() => {
    const update = () =>
      setCols(window.innerWidth >= 1024 ? 6 : window.innerWidth >= 640 ? 4 : 3);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return cols;
};

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
};

type BallProps = {
  icon: string;
  position: [number, number, number];
  radius: number;
  phase: number;
  reduced: boolean;
};

const SkillBall = ({ icon, position, radius, phase, reduced }: BallProps) => {
  const [decal] = useTexture([icon]);
  const group = useRef<THREE.Group>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const g = group.current;
    if (!g) return;
    if (!reduced) {
      // Continuous 3D swing-rotation: icon stays readable, ball clearly 3D.
      g.rotation.y = Math.sin(t * 0.85 + phase) * 0.62;
      g.rotation.x = Math.sin(t * 0.6 + phase * 1.7) * 0.16;
      g.position.y = position[1] + Math.sin(t * 1.25 + phase) * radius * 0.09;
      if (ring.current) ring.current.rotation.z = t * 0.55 + phase;
    }
    const target = hovered ? 1.16 : 1;
    const s = THREE.MathUtils.damp(g.scale.x, target, 8, delta);
    g.scale.setScalar(s);
  });

  return (
    <group
      ref={group}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      <mesh castShadow receiveShadow scale={radius}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={hovered ? "#ffffff" : "#ece7ff"}
          roughness={0.32}
          metalness={0.08}
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal position={[0, 0, 1]} rotation={[0, 0, 0]} scale={0.92} map={decal} />
      </mesh>
      {/* Premium violet orbit ring around each ball */}
      <mesh ref={ring} rotation={[Math.PI / 2.35, 0.25, 0]} scale={radius}>
        <torusGeometry args={[1.32, 0.022, 12, 72]} />
        <meshStandardMaterial
          color="#915eff"
          emissive="#6d28d9"
          emissiveIntensity={hovered ? 1.15 : 0.55}
          roughness={0.35}
          metalness={0.4}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  );
};

const BallsGrid = ({ cols, reduced }: { cols: number; reduced: boolean }) => {
  const { viewport } = useThree();
  const rows = Math.ceil(technologies.length / cols);
  const cellW = viewport.width / cols;
  const cellH = viewport.height / rows;
  const radius = Math.min(cellW, cellH) * 0.335;

  const balls = useMemo(
    () =>
      technologies.map((tech, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = -viewport.width / 2 + cellW * (col + 0.5);
        const y = viewport.height / 2 - cellH * (row + 0.5) + cellH * 0.07;
        return { ...tech, position: [x, y, 0] as [number, number, number], phase: i * 0.85 };
      }),
    [cols, viewport.width, viewport.height, cellW, cellH]
  );

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 8]} intensity={1.15} />
      <pointLight position={[-6, -4, 6]} intensity={14} color="#915eff" />
      <pointLight position={[6, 4, 5]} intensity={8} color="#38bdf8" />
      {balls.map((ball) => (
        <SkillBall
          key={ball.name}
          icon={ball.icon}
          position={ball.position}
          radius={radius}
          phase={ball.phase}
          reduced={reduced}
        />
      ))}
    </>
  );
};

class WebGLBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

const SkillBallsCanvas = () => {
  const cols = useCols();
  const reduced = usePrefersReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "120px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const height = cols === 6 ? 330 : cols === 4 ? 470 : 540;

  const flatFallback = (
    <div
      className="grid gap-4"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, height }}
    >
      {technologies.map((tech) => (
        <div key={tech.name} className="flex flex-col items-center justify-center gap-3">
          <img src={tech.icon} alt={tech.name} className="h-14 w-14 object-contain" loading="lazy" />
          <span className="text-[13px] font-medium text-white">{tech.name}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div ref={wrapRef} className="skill-balls relative" style={{ height }}>
      <WebGLBoundary fallback={flatFallback}>
        <Canvas
          frameloop={inView && !reduced ? "always" : "demand"}
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 12], fov: 45 }}
          gl={{ preserveDrawingBuffer: true, alpha: true, antialias: true }}
          style={{ touchAction: "pan-y" }}
        >
          <Suspense fallback={<CanvasLoader />}>
            <BallsGrid cols={cols} reduced={reduced} />
          </Suspense>
          <Preload all />
        </Canvas>
      </WebGLBoundary>

      {/* Crisp HTML labels aligned to the same grid as the 3D balls */}
      <div
        className="pointer-events-none absolute inset-0 grid"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        aria-hidden
      >
        {technologies.map((tech) => (
          <div key={tech.name} className="flex items-end justify-center pb-1.5">
            <span className="text-center text-[12.5px] font-medium leading-tight text-white sm:text-[14px]">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
      <span className="sr-only">
        Skills: {technologies.map((t) => t.name).join(", ")}
      </span>
    </div>
  );
};

export default SkillBallsCanvas;
