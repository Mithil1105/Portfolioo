import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type ShapeKey = "torus" | "icosa" | "knot" | "ribbon" | "sphere";
const SHAPE_ORDER: ShapeKey[] = ["torus", "knot", "icosa", "ribbon", "sphere"];
const COUNT = 1400;

function sampleGeometry(geom: THREE.BufferGeometry, count: number): Float32Array {
  const pos = geom.attributes.position as THREE.BufferAttribute;
  const index = geom.index;
  const out = new Float32Array(count * 3);
  const tris: number[][] = [];
  if (index) {
    for (let i = 0; i < index.count; i += 3) tris.push([index.getX(i), index.getX(i + 1), index.getX(i + 2)]);
  } else {
    for (let i = 0; i < pos.count; i += 3) tris.push([i, i + 1, i + 2]);
  }
  const areas: number[] = [];
  let total = 0;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const ab = new THREE.Vector3(), ac = new THREE.Vector3();
  for (const [i0, i1, i2] of tris) {
    a.fromBufferAttribute(pos, i0); b.fromBufferAttribute(pos, i1); c.fromBufferAttribute(pos, i2);
    ab.subVectors(b, a); ac.subVectors(c, a);
    const area = ab.cross(ac).length() * 0.5;
    areas.push(area); total += area;
  }
  for (let i = 0; i < count; i++) {
    let r = Math.random() * total; let ti = 0;
    for (; ti < areas.length; ti++) { r -= areas[ti]; if (r <= 0) break; }
    const [i0, i1, i2] = tris[Math.min(ti, tris.length - 1)];
    a.fromBufferAttribute(pos, i0); b.fromBufferAttribute(pos, i1); c.fromBufferAttribute(pos, i2);
    let u = Math.random(), v = Math.random();
    if (u + v > 1) { u = 1 - u; v = 1 - v; }
    const w = 1 - u - v;
    out[i * 3]     = a.x * w + b.x * u + c.x * v;
    out[i * 3 + 1] = a.y * w + b.y * u + c.y * v;
    out[i * 3 + 2] = a.z * w + b.z * u + c.z * v;
  }
  return out;
}

/**
 * A particle "drawing" of the current shape with an inner glowing core.
 * - Pointer rotates it (parallax)
 * - Continuous slow breathing
 * - Click cycles shape
 */
function MorphMesh({
  shape,
  pointer,
  accent,
}: {
  shape: ShapeKey;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  accent: THREE.Color;
}) {
  const groupRef = useRef<THREE.Group>(null!);
  void accent; // accent kept in API but unused now
  const tRef = useRef(1);

  const shapes = useMemo(() => {
    const make = (g: THREE.BufferGeometry) => {
      const arr = sampleGeometry(g, COUNT);
      g.dispose();
      return arr;
    };
    return {
      torus: make(new THREE.TorusGeometry(1, 0.42, 48, 140)),
      icosa: make(new THREE.IcosahedronGeometry(1.25, 3)),
      knot:  make(new THREE.TorusKnotGeometry(0.9, 0.32, 200, 28)),
      
      ribbon: make(new THREE.TorusGeometry(1.15, 0.06, 8, 240)),
      sphere: make(new THREE.SphereGeometry(1.15, 64, 48)),
    } as Record<ShapeKey, Float32Array>;
  }, []);

  // particle attributes: position + offsets for noise
  const { geometry, seeds } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(shapes.torus.slice(), 3));
    (g as any).__base = shapes.torus.slice();
    (g as any).__target = shapes.torus.slice();
    const seeds = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) seeds[i] = Math.random() * Math.PI * 2;
    return { geometry: g, seeds };
  }, [shapes]);

  useEffect(() => {
    const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
    (geometry as any).__base = (pos.array as Float32Array).slice();
    (geometry as any).__target = shapes[shape].slice();
    tRef.current = 0;
  }, [shape, geometry, shapes]);

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 30);
    const t = state.clock.elapsedTime;

    const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const base: Float32Array = (geometry as any).__base;
    const tgt: Float32Array = (geometry as any).__target;

    if (tRef.current < 1) tRef.current = Math.min(1, tRef.current + d * 1.0);
    const k = 1 - Math.pow(1 - tRef.current, 3);

    // breathing scale
    const breath = 1 + Math.sin(t * 0.6) * 0.03;

    for (let i = 0, p = 0; i < COUNT; i++, p += 3) {
      const bx = base[p], by = base[p + 1], bz = base[p + 2];
      const tx = tgt[p],  ty = tgt[p + 1],  tz = tgt[p + 2];
      const x = bx + (tx - bx) * k;
      const y = by + (ty - by) * k;
      const z = bz + (tz - bz) * k;
      const s = seeds[i];
      // gentle vertex jitter — feels like graphite, not random
      const n = Math.sin(t * 0.9 + s) * 0.01;
      arr[p]     = (x + n) * breath;
      arr[p + 1] = (y + n) * breath;
      arr[p + 2] = (z + n * 0.5) * breath;
    }
    pos.needsUpdate = true;

    if (groupRef.current) {
      const targetRotY = pointer.current.x * 0.9 + t * 0.05;
      const targetRotX = -pointer.current.y * 0.6;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.07;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.07;
    }
  });


  return (
    <group ref={groupRef}>
      <points geometry={geometry}>
        <pointsMaterial
          size={0.018}
          sizeAttenuation
          color="#15110d"
          transparent
          opacity={0.9}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export function MorphingObject() {
  const [supported, setSupported] = useState(true);
  const [shapeIdx, setShapeIdx] = useState(0);
  const [pos, setPos] = useState({ x: 75, y: 35 });
  const [heroVisible, setHeroVisible] = useState(true);
  const pointer = useRef({ x: 0, y: 0 });
  const accent = useMemo(() => new THREE.Color("#d8ee2a"), []);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl2") || c.getContext("webgl");
      if (!gl) setSupported(false);
    } catch { setSupported(false); }
  }, []);

  // Fade out once user scrolls past the hero section
  useEffect(() => {
    const onScroll = () => setHeroVisible(window.scrollY < window.innerHeight * 0.85);
    onScroll(); // set correct state for current scroll position on mount
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Object trails the cursor with strong easing — feels alive, not chasing.
  useEffect(() => {
    let raf = 0;
    let tx = 75, ty = 35;
    let cx = 75, cy = 35;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 100;
      ty = (e.clientY / window.innerHeight) * 100;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const tick = () => {
      cx += (tx - cx) * 0.045;
      cy += (ty - cy) * 0.045;
      setPos({ x: cx, y: cy });
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // morph on click — only when NOT clicking a link/button so nav still works
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, [role="button"], input, select, textarea')) return;
      setShapeIdx((i) => (i + 1) % SHAPE_ORDER.length);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  if (!supported) return null;

  return (
    <>
      {/* tiny hint label — disappears after first click */}
      {shapeIdx === 0 && (
        <div
          aria-hidden
          className="pointer-events-none fixed bottom-6 right-6 z-50 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground text-right"
        >
          click anywhere to reshape
        </div>
      )}
      <div
        aria-hidden
        className="pointer-events-none fixed z-40"
        style={{
          left: `${pos.x}vw`,
          top: `${pos.y}vh`,
          width: "min(40vw, 440px)",
          height: "min(40vw, 440px)",
          transform: "translate(-50%, -50%)",
          mixBlendMode: "multiply",
          willChange: "left, top",
          filter: "drop-shadow(0 24px 40px rgba(20,15,8,0.18))",
          opacity: heroVisible ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      >
        <Canvas
          camera={{ position: [0, 0, 3.4], fov: 45 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ pointerEvents: "none" }}
        >
          <ambientLight intensity={0.7} />
          <MorphMesh shape={SHAPE_ORDER[shapeIdx]} pointer={pointer} accent={accent} />
        </Canvas>
      </div>
    </>
  );
}
