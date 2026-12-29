"use client";

import SkyDive from "@/components/sky-dive";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";


/** The Dolomites skydive, shown behind the Transactions section. */
export default function SkyScene() {
  const holder = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const fade = () => {
      const section = document.getElementById("transactions");
      const h = window.innerHeight;
      const amount = section
        ? Math.min(1, Math.max(0, (h * 0.95 - section.getBoundingClientRect().top) / (h * 0.65)))
        : path === "/transactions" ? 1 : 0;
      el.style.opacity = String(amount);
      el.style.visibility = amount ? "visible" : "hidden";
    };
    fade();
    window.addEventListener("scroll", fade, { passive: true });
    window.addEventListener("resize", fade);
    return () => {
      window.removeEventListener("scroll", fade);
      window.removeEventListener("resize", fade);
    };
  }, [path]);

  return (
    <div ref={holder} className="absolute inset-0 bg-[#cfe6f2]" style={{ opacity: 0, visibility: "hidden" }}>
      <SkyDive />
    </div>
  );
}
