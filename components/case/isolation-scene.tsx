"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-media";
import { useTheme } from "@/lib/theme";

const LAYERS = 5; // application, database, files, search index, credentials

const PALETTE = {
  light: [
    ["#d9cdfd", "#c9b8ff", "#b9a4ff", "#a991fb", "#9a7ff5"],
    ["#d3e8ff", "#bcdcff", "#a3d2ff", "#8cc3fb", "#74b4f5"],
    ["#ffe3d2", "#ffd2b8", "#ffc6a5", "#ffb48c", "#f8a073"],
  ],
  dark: [
    ["#3b2a8f", "#4b36b3", "#5b3df5", "#7a62ff", "#9a89ff"],
    ["#123a7a", "#1a4fa6", "#1f6fff", "#4b8dff", "#7aabff"],
    ["#7a2f16", "#a63f1e", "#ff6a3d", "#ff8a63", "#ffab8f"],
  ],
};

function Stack({ x, colors, phase, animate }: { x: number; colors: string[]; phase: number; animate: boolean }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!group.current || !animate) return;
    const t = clock.getElapsedTime();
    group.current.position.y = Math.sin(t * 0.8 + phase) * 0.06;
    group.current.children.forEach((child, i) => {
      child.position.y = i * 0.34 + Math.sin(t * 1.1 + phase + i * 0.6) * 0.025;
    });
  });
  return (
    <group ref={group} position={[x, -0.7, 0]}>
      {colors.slice(0, LAYERS).map((c, i) => (
        <mesh key={i} position={[0, i * 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.15, 0.16, 1.15]} />
          <meshStandardMaterial color={c} roughness={0.35} metalness={0.08} transparent opacity={0.94} />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ theme, animate }: { theme: "light" | "dark"; animate: boolean }) {
  const root = useRef<Group>(null);
  const palette = PALETTE[theme];
  useFrame(({ clock, pointer }) => {
    if (!root.current) return;
    const t = clock.getElapsedTime();
    const targetY = animate ? -0.55 + pointer.x * 0.25 + Math.sin(t * 0.2) * 0.06 : -0.55;
    root.current.rotation.y += (targetY - root.current.rotation.y) * 0.05;
    root.current.rotation.x += ((animate ? pointer.y * -0.08 : 0) + 0.04 - root.current.rotation.x) * 0.05;
  });
  return (
    <group ref={root}>
      {[-1.75, 0, 1.75].map((x, i) => (
        <Stack key={x} x={x} colors={palette[i]} phase={i * 1.7} animate={animate} />
      ))}
    </group>
  );
}

/**
 * react-three-fiber (MIT): three isolated workspaces as three separate stacks
 * of layers, with clear air between them. Decorative; the list beside it
 * carries the information.
 */
export default function IsolationScene() {
  const ref = useRef<HTMLDivElement>(null);
  // Create the WebGL context once, when the diagram first comes near; after
  // that only pause and resume it.
  const seen = useInView(ref, { rootMargin: "200px", once: true });
  const inView = useInView(ref, { rootMargin: "100px" });
  const reduce = useReducedMotion();
  const { theme } = useTheme();
  const animate = inView && !reduce;
  const camera = useMemo(() => ({ position: [4.6, 3.4, 5.6] as [number, number, number], fov: 32 }), []);

  return (
    <div ref={ref} className="relative aspect-[4/3] w-full" aria-hidden>
      {seen && (
        <Canvas
          camera={camera}
          dpr={[1, 2]}
          frameloop={animate ? "always" : "demand"}
          gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
          onCreated={({ camera: c }) => c.lookAt(0, 0, 0)}
        >
          <ambientLight intensity={theme === "dark" ? 0.55 : 0.9} />
          <directionalLight position={[4, 6, 3]} intensity={theme === "dark" ? 1.4 : 1.1} />
          <directionalLight position={[-5, 2, -2]} intensity={0.35} />
          <Scene theme={theme} animate={animate} />
        </Canvas>
      )}
    </div>
  );
}
