"use client";

import { useEffect, useRef, useState } from "react";
import { paintLake } from "@/components/lake-paint";
import SkyScene from "@/components/sky-scene";
import { usePathname } from "next/navigation";


/** 0 until the overview is really on screen, then goes up each time you arrive there. */
function useOverviewVisit() {
  const path = usePathname();
  const [visit, setVisit] = useState(0);

  useEffect(() => {
    if (path !== "/") return;
    let there = false;
    const timer = setInterval(() => {
      // wait for the opening curtain and the PIN lock to get out of the way
      if (document.querySelector('.pb-intro:not([data-done="true"]), [aria-label="App lock"]')) return;
      const now = window.scrollY < window.innerHeight * 0.5;
      if (now && !there) setVisit((v) => v + 1);
      there = now;
    }, 200);
    return () => clearInterval(timer);
  }, [path]);

  return path === "/" ? visit : 0;
}

/** An all-black touring motorcycle parked by the lake. */
function Bike() {
  // your own picture at public/bike.png takes the place of the drawing
  const [photo, setPhoto] = useState(false);
  useEffect(() => {
    const image = new Image();
    image.onload = () => setPhoto(true);
    image.src = "/bike.png";
  }, []);
  const place = "pb-ride absolute bottom-[41%] left-0 w-[clamp(120px,15vw,230px)]";

  // eslint-disable-next-line @next/next/no-img-element
  if (photo) return <img src="/bike.png" alt="" className={place} />;

  return (
    <svg viewBox="0 0 240 150" overflow="visible" className={place}>
      <ellipse cx="120" cy="138" rx="105" ry="7" fill="#3b2c20" opacity="0.35" />
      {/* dust kicked up behind the back wheel */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} className="pb-dust-area">
          <circle className="pb-dust" cx="30" cy={128 - (i % 3) * 4} r={5 + (i % 3) * 2} fill="#f6ead3" style={{ animationDelay: `${i * -0.15}s` }} />
        </g>
      ))}
      {[48, 192].map((x) => (
        <g key={x} fill="none">
          <circle cx={x} cy="108" r="28" stroke="#0b0b0c" strokeWidth="11" />
          <g className="pb-wheel" style={{ transformOrigin: `${x}px 108px` }}>
            <circle cx={x} cy="108" r="18" stroke="#3a3d40" strokeWidth="2" />
            <path d={`M${x - 20} 108h40M${x} 88v40M${x - 14} 94l28 28M${x + 14} 94l-28 28`} stroke="#77797d" strokeWidth="1.5" />
          </g>
          <circle cx={x} cy="108" r="4" fill="#55585c" />
        </g>
      ))}
      <g className="pb-bounce">
      <path d="M186 58L236 40V84Z" fill="#fff3bd" opacity="0.35" className="pb-beam" />
      <path d="M192 108L164 40M48 108L98 100" stroke="#141416" strokeWidth="7" strokeLinecap="round" />
      <path d="M76 76L104 66Q122 40 150 46L176 56L208 68L172 72L156 92L140 112H100L88 92Z" fill="#131315" />
      <path d="M76 72Q94 60 122 62L118 72L80 80Z" fill="#232326" />
      <path d="M158 48L170 18L182 20L176 54Z" fill="#2a2e33" opacity="0.9" />
      <path d="M156 42L146 30H136" fill="none" stroke="#141416" strokeWidth="5" strokeLinecap="round" />
      <circle cx="177" cy="56" r="7" fill="#e9e4d4" stroke="#141416" strokeWidth="3" />
      <rect x="36" y="44" width="38" height="26" rx="5" fill="#161618" />
      <rect x="52" y="74" width="34" height="30" rx="5" fill="#1b1b1e" />
      <path d="M56 70L76 76M104 116L60 118" stroke="#222225" strokeWidth="7" strokeLinecap="round" />
      <circle cx="120" cy="96" r="15" fill="#242427" stroke="#3b3e42" strokeWidth="3" />
      <path d="M120 54Q140 46 158 54" fill="none" stroke="#6b6f75" strokeWidth="2" opacity="0.7" />
      <g className="pb-rider" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M96 70L132 78L126 108" stroke="#2f3b4a" strokeWidth="13" />
        <path d="M96 66L114 30" stroke="#8c3b22" strokeWidth="21" />
        <path d="M112 36L130 52L150 36" stroke="#a84a2c" strokeWidth="9" />
        <circle cx="122" cy="13" r="14" fill="#1d1f23" />
        <path d="M126 8h10v9h-9Z" fill="#9fd0e0" />
      </g>
      </g>
    </svg>
  );
}

export default function PolarBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const visit = useOverviewVisit();

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let width = 0;
    const resize = () => {
      // phone address bars change only the height, so do not repaint for that
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      paintLake(el, window.innerWidth, window.innerHeight);
    };
    // the lake fades back as you scroll, so tables stay easy to read
    const scroll = () => {
      if (veil.current) veil.current.style.opacity = String(Math.min(0.72, 0.05 + window.scrollY / 900));
    };
    resize();
    scroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden">
      <canvas ref={canvas} className="h-full w-full" />
      {visit > 0 && <Bike key={visit} />}
      <div ref={veil} className="absolute inset-0 bg-[#f7fbfc] opacity-5" />
      <SkyScene />
    </div>
  );
}
