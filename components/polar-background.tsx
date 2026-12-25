"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const SIZE = 300;
type Draw = (g: CanvasRenderingContext2D) => void;

const line = (g: CanvasRenderingContext2D, pts: number[][], w: number) => {
  g.lineWidth = w;
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.stroke();
};

const rupee: Draw = (g) => {
  g.font = "bold 270px serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("₹", 150, 160);
};
const chart: Draw = (g) => {
  [50, 85, 125, 175].forEach((h, i) => g.fillRect(40 + i * 60, 270 - h, 34, h));
  line(g, [[35, 180], [100, 135], [160, 150], [260, 45]], 12);
  line(g, [[210, 45], [260, 45], [260, 95]], 12);
};
const arrows: Draw = (g) => {
  line(g, [[40, 100], [250, 100], [200, 55]], 22);
  line(g, [[260, 200], [50, 200], [100, 245]], 22);
};
const shield: Draw = (g) => {
  line(g, [[150, 25], [255, 65], [235, 200], [150, 280], [65, 200], [45, 65], [150, 25]], 16);
  line(g, [[100, 150], [138, 190], [205, 110]], 24);
};

const shapeFor = (path: string): Draw =>
  path.startsWith("/analytics") ? chart
  : path.startsWith("/transactions") ? arrows
  : path === "/" ? rupee
  : shield;

function sample(draw: Draw, count: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const g = canvas.getContext("2d")!;
  g.fillStyle = g.strokeStyle = "#fff";
  g.lineCap = g.lineJoin = "round";
  draw(g);
  const data = g.getImageData(0, 0, SIZE, SIZE).data;
  const filled: number[] = [];
  for (let i = 3; i < data.length; i += 4) if (data[i] > 128) filled.push((i - 3) / 4);
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const k = filled[(Math.random() * filled.length) | 0];
    out.set([((k % SIZE) - 150) / 55, (150 - Math.floor(k / SIZE)) / 55, (Math.random() - 0.5) * 0.4], i * 3);
  }
  return out;
}

export default function PolarBackground() {
  const holder = useRef<HTMLDivElement>(null);
  const morph = useRef<(path: string) => void>(() => {});

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return; // no WebGL: the app still works without the background
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);

    const count = window.innerWidth < 800 ? 7000 : 18000;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 12;
    const current = new Float32Array(count * 3).map(() => (Math.random() - 0.5) * 24);
    let target = sample(shapeFor(window.location.pathname), count);
    morph.current = (path) => { target = sample(shapeFor(path), count); };

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(current, 3));
    const material = new THREE.PointsMaterial({ size: 0.04, transparent: true, depthWrite: false });
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    scene.add(points);

    material.color.set("#e8c87a");
    material.opacity = 0.5;
    material.blending = THREE.AdditiveBlending;

    const resize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      points.position.x = camera.aspect > 1.1 ? 3.2 : 0;
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    resize();
    const mouse = { x: 0, y: 0 };
    const move = (e: PointerEvent) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setAnimationLoop((time) => {
      for (let i = 0; i < current.length; i++) {
        current[i] += (target[i] - current[i]) * (still ? 1 : 0.015 + (i % 97) * 0.0005);
      }
      geometry.attributes.position.needsUpdate = true;
      if (!still) {
        points.rotation.y = Math.sin(time * 0.0003) * 0.35 + mouse.x * 0.6;
        points.rotation.x = mouse.y * 0.3;
      }
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    const change = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      morph.current(id === "overview" ? "/" : `/${id}`);
    };
    window.addEventListener("pb:section", change);
    return () => window.removeEventListener("pb:section", change);
  }, []);

  return <div ref={holder} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
