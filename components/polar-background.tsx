"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const NIGHT = { sky: "#07070c", low: "#0d0c17", high: "#2b2440", line: "#d8b56a" };
const DAY = { sky: "#f4efe4", low: "#e6dcc6", high: "#fffaf0", line: "#a8823a" };

/** Full-screen 3D waves and coins: night at the top of the page, daylight as you scroll to Transactions. */
export default function PolarBackground() {
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      return; // no WebGL: the plain dark page is shown
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 14;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment());
    scene.environment = environment.texture;

    // the wave sheet covers the whole screen
    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uLow: { value: new THREE.Color() },
      uHigh: { value: new THREE.Color() },
      uLine: { value: new THREE.Color() },
    };
    const waveMaterial = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        uniform float uTime, uScroll;
        varying float vH; varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          float s = uScroll * 6.0;
          vH = sin(p.x * 0.32 + uTime * 0.5 + s) * cos(p.y * 0.41 - uTime * 0.35 + s)
             + 0.5 * sin((p.x + p.y) * 0.62 + uTime * 0.8);
          p.z += vH * 1.4;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 uLow, uHigh, uLine;
        varying float vH; varying vec2 vUv;
        void main() {
          vec3 color = mix(uLow, uHigh, smoothstep(-1.2, 1.4, vH));
          float contour = 1.0 - smoothstep(0.0, 0.035, abs(fract(vH * 2.2) - 0.5));
          color = mix(color, uLine, contour * 0.22);
          gl_FragColor = vec4(color, 1.0);
          #include <colorspace_fragment>
        }`,
    });
    const waveGeometry = new THREE.PlaneGeometry(60, 44, 180, 130);
    const waves = new THREE.Mesh(waveGeometry, waveMaterial);
    waves.position.z = -7;
    waves.rotation.x = -0.35;
    scene.add(waves);

    // floating gold coins and rings, at different depths
    const gold = new THREE.MeshStandardMaterial({ color: "#d9ae52", metalness: 1, roughness: 0.28 });
    const coinGeometry = new THREE.CylinderGeometry(0.62, 0.62, 0.13, 40);
    const ringGeometry = new THREE.TorusGeometry(0.8, 0.07, 16, 60);
    // [x as a share of half the screen width, y, z, size, shape]
    const layout = [
      [-0.96, 1.8, 0, 1, 0], [0.9, 4.2, -2, 1.3, 1], [0.95, -1.5, 1, 0.9, 0], [-0.88, -3.8, -1, 1.2, 1],
      [0.45, -5, -3, 0.8, 0], [-0.4, 5.4, -4, 0.9, 0], [0.1, 1, -5, 0.7, 1], [-0.97, 0.2, -2, 0.7, 0],
    ];
    const floaters = layout.map(([x, y, z, size, shape], i) => {
      const mesh = new THREE.Mesh(shape ? ringGeometry : coinGeometry, gold);
      mesh.scale.setScalar(size);
      mesh.rotation.set(1.2 + i, i * 0.7, i * 0.4);
      scene.add(mesh);
      return { mesh, x, y, z, speed: 0.25 + (i % 3) * 0.12 };
    });

    let halfWidth = 8;
    const resize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      halfWidth = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z * camera.aspect;
      waves.scale.x = Math.max(1, camera.aspect / 1.8);
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    resize();
    window.addEventListener("resize", resize);
    const mouse = { x: 0, y: 0 };
    const move = (e: PointerEvent) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", move);

    // 0 = night, 1 = day
    const daylight = () => {
      const section = document.getElementById("transactions");
      const h = window.innerHeight;
      if (section) return THREE.MathUtils.clamp((h * 0.75 - section.getBoundingClientRect().top) / (h * 0.4), 0, 1);
      const max = document.documentElement.scrollHeight - h;
      return max > h * 0.5 ? window.scrollY / max : 0;
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sky = new THREE.Color();
    const mix = (target: THREE.Color, key: keyof typeof NIGHT, amount: number) =>
      target.set(NIGHT[key]).lerp(new THREE.Color(DAY[key]), amount);
    let day = 0;
    let last = 0;
    renderer.setAnimationLoop((time) => {
      const dt = Math.min((time - last) / 1000, 0.1);
      last = time;
      day = THREE.MathUtils.damp(day, daylight(), still ? 100 : 7, dt);
      // page text switches colour at the halfway point (see globals.css)
      document.documentElement.classList.toggle("pb-day", day > 0.5);

      renderer.setClearColor(mix(sky, "sky", day));
      mix(uniforms.uLow.value, "low", day);
      mix(uniforms.uHigh.value, "high", day);
      mix(uniforms.uLine.value, "line", day);

      const seconds = still ? 0 : time / 1000;
      const scroll = window.scrollY / window.innerHeight;
      uniforms.uTime.value = seconds;
      uniforms.uScroll.value = still ? 0 : scroll * 0.25;
      floaters.forEach(({ mesh, x, y, z, speed }, i) => {
        // coins nearer to you travel faster while scrolling, and wrap around
        const travel = y + (still ? 0 : scroll * (3 + z * 0.4));
        mesh.position.set(x * halfWidth, ((((travel + 7) % 14) + 14) % 14) - 7 + Math.sin(seconds * speed + i) * 0.4, z);
        if (!still) {
          mesh.rotation.x += dt * speed;
          mesh.rotation.y += dt * speed * 0.7;
        }
      });
      camera.position.x = mouse.x * 1.2;
      camera.position.y = -mouse.y * 0.8;
      camera.lookAt(0, 0, -4);
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("pb-day");
      [waveGeometry, coinGeometry, ringGeometry, waveMaterial, gold, environment, pmrem].forEach((x) => x.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={holder} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
