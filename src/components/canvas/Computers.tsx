import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../layout/Loader";

const Computers: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const computer = useGLTF(`${import.meta.env.BASE_URL}desktop_pc/scene.gltf`);

  return (
    <mesh>
      <hemisphereLight intensity={0.45} groundColor="black" />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1} />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.62 : 0.84}
        position={isMobile ? [0, -3.6, -2.2] : [0, -4.25, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);
  // Zoom on pinch (touch) or Ctrl/Cmd+scroll (desktop) so plain
  // page scrolling over the hero is never trapped.
  const controlsRef = useRef<any>(null);
  const armZoom = (on: boolean) => {
    if (controlsRef.current) controlsRef.current.enableZoom = on;
  };

  useEffect(() => {
    // Add a listener for changes to the screen size
    const mediaQuery = window.matchMedia("(max-width: 500px)");

    // Set the initial value of the `isMobile` state variable
    setIsMobile(mediaQuery.matches);

    // Define a callback function to handle changes to the media query
    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    // Add the callback function as a listener for changes to the media query
    mediaQuery.addEventListener("change", handleMediaQueryChange);

    // Remove the listener when the component is unmounted
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <div
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      aria-hidden
      onWheelCapture={(e) => armZoom(e.ctrlKey || e.metaKey)}
      onTouchStartCapture={(e) => armZoom(e.touches.length >= 2)}
    >
      <Canvas
        frameloop="demand"
        shadows
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [20, 3, 5], fov: 25 }}
        gl={{ preserveDrawingBuffer: true }}
        style={{ touchAction: "pan-y" }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            ref={controlsRef}
            makeDefault
            enablePan={false}
            enableZoom
            enableRotate
            enableDamping
            dampingFactor={0.08}
            rotateSpeed={0.9}
            zoomSpeed={0.9}
            minDistance={9}
            maxDistance={34}
            maxPolarAngle={Math.PI / 2 + 0.18}
            minPolarAngle={Math.PI / 3.2}
            minAzimuthAngle={-1.05}
            maxAzimuthAngle={1.05}
          />
          <Computers isMobile={isMobile} />
        </Suspense>
        <Preload all />
      </Canvas>
      <span className="pointer-events-none absolute bottom-24 right-4 z-10 rounded-full border border-[#915eff]/35 bg-black/35 px-3 py-1 text-[11px] font-medium tracking-wide text-[#c4b5fd] backdrop-blur-sm sm:bottom-10 sm:right-8 sm:text-[12px]">
        Drag to rotate · Pinch or Ctrl+scroll to zoom
      </span>
    </div>
  );
};

export default ComputersCanvas;
