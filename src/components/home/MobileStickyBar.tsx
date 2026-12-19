"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { COPY } from "@/content";

export function MobileStickyBar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    let footerInView = false;
    let pastHero = false;

    const checkVisibility = () => {
      setIsVisible(pastHero && !footerInView);
    };

    const handleScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.75;
      checkVisibility();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const footer = document.getElementById("availability");
    let observer: IntersectionObserver | null = null;

    if (footer && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          footerInView = entries[0]?.isIntersecting ?? false;
          checkVisibility();
        },
        { threshold: 0.05 }
      );
      observer.observe(footer);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (observer) observer.disconnect();
    };
  }, [isHome]);

  if (!isHome || !isVisible) return null;

  return (
    <div
      className="block min-[900px]:hidden fixed bottom-0 left-0 w-full z-40 bg-ink border-t border-cream/20 px-4 pt-2.5 pb-[calc(env(safe-area-inset-bottom,0px)+10px)]"
      style={{ minHeight: "calc(64px + env(safe-area-inset-bottom, 0px))" }}
    >
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <a
          href="#collection"
          className="mobile-tap-feedback flex-1 min-h-[44px] px-4 bg-gold text-ink text-xs font-sans font-bold uppercase tracking-wider flex items-center justify-center text-center hover:bg-[#EBB43F] transition-colors"
        >
          {COPY.ui.discoverCollection}
        </a>
        <a
          href="#availability"
          className="mobile-tap-feedback min-h-[44px] px-4 border border-cream/45 text-cream text-xs font-sans font-bold uppercase tracking-wider flex items-center justify-center text-center hover:bg-cream/10 transition-colors shrink-0"
        >
          Where to buy
        </a>
      </div>
    </div>
  );
}

export default MobileStickyBar;
