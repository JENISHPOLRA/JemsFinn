"use client";
import { useEffect, useRef } from "react";
import { drawSky } from "./sky-draw";

export default function SkyDive() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let id = 0;
    let start = 0;
    let photo: HTMLImageElement | undefined;
    const image = new Image();
    image.onload = () => { photo = image; };
    image.src = "/dolomites.jpg";
    const loop = (ms: number) => {
      id = requestAnimationFrame(loop);
      // hidden until you scroll towards Transactions: wait, and begin the jump from the start
      if (getComputedStyle(c).visibility !== "visible") { start = 0; return; }
      start ||= ms;
      const w = Math.round(c.clientWidth * Math.min(devicePixelRatio, 2));
      const h = Math.round(w * c.clientHeight / c.clientWidth);
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      if (w && h) drawSky(c, Math.round((720 * w) / h), 720, still ? 3 : (ms - start) / 1000, undefined, photo);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);
  return <canvas ref={ref} role="img" aria-label="A skydiver shown over the Dolomites" style={{ width: "100%", height: "100%", display: "block" }} />;
}
