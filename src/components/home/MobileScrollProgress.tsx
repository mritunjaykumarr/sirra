"use client";

import React, { useEffect, useRef } from "react";
import { isReducedMotion } from "@/lib/motion";

export function MobileScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isReducedMotion()) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (!barRef.current) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      barRef.current.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="block min-[900px]:hidden fixed top-[56px] left-0 right-0 h-[2px] z-40 pointer-events-none motion-reduce:hidden"
    >
      <div
        ref={barRef}
        className="w-full h-full bg-gold origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

export default MobileScrollProgress;
