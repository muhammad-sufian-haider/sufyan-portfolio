"use client";

import { useRef, useMemo, useCallback, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* ── Runtime glow sprite texture ─────────────────────────────────────────── */

function createGlowTexture(): THREE.Texture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const half = size / 2;

  // Radial gradient: bright core → colored halo → transparent
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
  gradient.addColorStop(0.15, "rgba(255, 255, 255, 0.8)");
  gradient.addColorStop(0.4, "rgba(255, 255, 255, 0.25)");
  gradient.addColorStop(0.7, "rgba(255, 255, 255, 0.05)");
  gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/* ── Constants ───────────────────────────────────────────────────────────── */

const MAIN_COUNT = 2000;
const NEBULA_COUNT = 400;
const FIELD_DEPTH = 300; // How far ahead particles spawn
const FIELD_RADIUS = 120; // Spread in X/Y
const FLIGHT_SPEED = 12; // Units per second the "camera" flies forward
const MOUSE_SENSITIVITY = 0.15; // Radians max rotation from mouse
const FPS_CAP = 30;
const FRAME_INTERVAL = 1 / FPS_CAP;

/* ── Neon Circuit palette ────────────────────────────────────────────────── */

const CYAN = new THREE.Color("#22E1FF");
const BLUE = new THREE.Color("#2F8FFF");

/* ── Particle field component ────────────────────────────────────────────── */

interface ParticleFieldProps {
  count: number;
  color: THREE.Color;
  sizeRange: [number, number]; // [min, max]
  opacityRange: [number, number];
  depthRange: [number, number]; // How far ahead [min, max]
  radiusRange: [number, number]; // Spread in X/Y
  speed: number; // Fraction of FLIGHT_SPEED
}

function ParticleField({
  count,
  color,
  sizeRange,
  opacityRange,
  depthRange,
  radiusRange,
  speed,
}: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const glowTexture = useMemo(() => createGlowTexture(), []);

  // Build initial positions and per-particle sizes
  const { positions, sizes, opacities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    const op = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * (radiusRange[1] - radiusRange[0]) + radiusRange[0];
      pos[i * 3] = Math.cos(angle) * r; // X
      pos[i * 3 + 1] = Math.sin(angle) * r; // Y
      pos[i * 3 + 2] = -(Math.random() * (depthRange[1] - depthRange[0]) + depthRange[0]); // Z (negative = ahead)
      sz[i] = Math.random() * (sizeRange[1] - sizeRange[0]) + sizeRange[0];
      op[i] = Math.random() * (opacityRange[1] - opacityRange[0]) + opacityRange[0];
    }
    return { positions: pos, sizes: sz, opacities: op };
  }, [count, sizeRange, opacityRange, depthRange, radiusRange]);

  // Frame-rate capped animation
  const accum = useRef(0);

  useFrame((_, delta) => {
    accum.current += delta;
    if (accum.current < FRAME_INTERVAL) return;
    accum.current = accum.current % FRAME_INTERVAL;

    const points = pointsRef.current;
    if (!points) return;
    const posArr = points.geometry.attributes.position.array as Float32Array;

    const moveZ = FLIGHT_SPEED * speed * FRAME_INTERVAL;

    for (let i = 0; i < count; i++) {
      const zi = i * 3 + 2;
      posArr[zi] += moveZ; // Move particle toward camera

      // Recycle particle that passed behind camera
      if (posArr[zi] > 10) {
        const angle = Math.random() * Math.PI * 2;
        const r = Math.random() * (radiusRange[1] - radiusRange[0]) + radiusRange[0];
        posArr[i * 3] = Math.cos(angle) * r;
        posArr[i * 3 + 1] = Math.sin(angle) * r;
        posArr[zi] = -(depthRange[1] + Math.random() * 40);
      }
    }
    points.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-aSize"
          args={[sizes, 1]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-aOpacity"
          args={[opacities, 1]}
          count={count}
        />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uColor: { value: color },
          uTexture: { value: glowTexture },
        }}
        vertexShader={`
          attribute float aSize;
          attribute float aOpacity;
          varying float vOpacity;
          void main() {
            vOpacity = aOpacity;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = aSize * (200.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          uniform vec3 uColor;
          uniform sampler2D uTexture;
          varying float vOpacity;
          void main() {
            vec4 texColor = texture2D(uTexture, gl_PointCoord);
            gl_FragColor = vec4(uColor, texColor.a * vOpacity);
          }
        `}
      />
    </points>
  );
}

/* ── Mouse-driven camera rotation ────────────────────────────────────────── */

function CameraController({ reduced }: { reduced: boolean }) {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    // Normalize to -1..1
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
  }, []);

  useEffect(() => {
    if (reduced) return;
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [reduced, handleMouseMove]);

  useFrame(() => {
    if (reduced) return;
    // Lerp toward mouse position for smoothness
    target.current.x += (mouse.current.y * MOUSE_SENSITIVITY - target.current.x) * 0.04;
    target.current.y += (mouse.current.x * MOUSE_SENSITIVITY - target.current.y) * 0.04;
    camera.rotation.x = target.current.x;
    camera.rotation.y = -target.current.y;
  });

  return null;
}

/* ── Scene (rendered inside Canvas) ──────────────────────────────────────── */

function Scene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <CameraController reduced={reduced} />
      {/* Main cyan particle field */}
      <ParticleField
        count={MAIN_COUNT}
        color={CYAN}
        sizeRange={[1.5, 5]}
        opacityRange={[0.4, 1.0]}
        depthRange={[10, FIELD_DEPTH]}
        radiusRange={[5, FIELD_RADIUS]}
        speed={1.0}
      />
      {/* Nebula blue layer — larger, dimmer, sparser */}
      <ParticleField
        count={NEBULA_COUNT}
        color={BLUE}
        sizeRange={[4, 12]}
        opacityRange={[0.08, 0.25]}
        depthRange={[40, FIELD_DEPTH * 1.5]}
        radiusRange={[20, FIELD_RADIUS * 1.3]}
        speed={0.4}
      />
    </>
  );
}

/* ── Exported canvas wrapper ─────────────────────────────────────────────── */

export default function GalaxyCanvas() {
  const reduced = useReducedMotion();

  return (
    <Canvas
      camera={{ position: [0, 0, 0], fov: 75, near: 0.1, far: 1000 }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "low-power",
      }}
      dpr={[1, 1.5]} // Cap pixel ratio
      frameloop={reduced ? "demand" : "always"}
      style={{ position: "absolute", inset: 0 }}
    >
      <Scene reduced={reduced} />
    </Canvas>
  );
}
