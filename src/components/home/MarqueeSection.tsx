"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { COPY, PRODUCTS } from "@/content";

export function MarqueeSection() {
  const phrase = "SIRRA   ·   50ML EAU DE PARFUM   ·   “YOU'RE ALREADY THE PEAK.”   ·   ";
  const stream = Array(4).fill(phrase).join(" ");
  const trackRef = useRef<HTMLAnchorElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Pause marquee when off-screen (saves mobile CPU/GPU)
  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsPaused(!entry.isIntersecting),
      { threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="w-full flex flex-col">
      {/* Visual Marquee Track: 28px type & ~24px/s on mobile, pauses off-screen */}
      <a
        ref={trackRef}
        href="#availability"
        title="Available on Amazon, Flipkart, and Meesho — view where to buy"
        className="group relative block w-full bg-ink text-gold/85 py-4 md:py-5 overflow-hidden border-y border-gold/20 select-none hover:bg-[#1a1816] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <span className="sr-only">
          Available on Amazon, Flipkart, Meesho. Fine Fragrance 50ml Eau de Parfum.
        </span>
        <div
          aria-hidden="true"
          className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none whitespace-nowrap"
          style={{
            animationDuration: "140s",
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          <span className="font-display italic text-[28px] min-[900px]:text-[clamp(20px,2.2vw,32px)] tracking-[0.18em] pr-12">
            {stream}
          </span>
          <span className="font-display italic text-[28px] min-[900px]:text-[clamp(20px,2.2vw,32px)] tracking-[0.18em] pr-12">
            {stream}
          </span>
        </div>
      </a>

      {/* Skim Strip: Three Quick Hits with Subtle Product Visuals */}
      <div className="w-full bg-cream text-ink py-12 md:py-16 px-5 md:px-10 border-b border-ink/10">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-8 md:gap-10">
          <div className="text-center max-w-2xl">
            <p className="font-display italic text-2xl md:text-3xl text-rust mb-2">
              Sirra (Punjabi): the absolute peak.
            </p>
            <p className="font-sans text-base md:text-base text-ink/75 font-normal">
              We bottled it for those who already live there.
            </p>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 pt-6 border-t border-ink/10">
            {COPY.hero.skimStrip.map((hit, idx) => {
              const isFourScents = idx === 1;
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center md:items-start text-center md:text-left gap-2.5 p-5 border border-ink/8 bg-[#FAF8F4]"
                >
                  <div className="w-full flex items-center justify-between">
                    <span className="font-sans text-xs uppercase tracking-[0.2em] text-rust font-semibold">
                      0{idx + 1}
                    </span>
                    <span className="w-6 h-[1px] bg-gold/60" aria-hidden="true" />
                  </div>

                  <span className="font-display text-2xl text-ink font-semibold">
                    {hit.title}
                  </span>
                  <span className="font-sans text-sm md:text-sm text-ink/75 leading-relaxed">
                    {hit.desc}
                  </span>

                  {/* Subtle product pack-shot strip for "Four scents." */}
                  {isFourScents && (
                    <div className="flex items-center gap-2.5 pt-2">
                      {PRODUCTS.map((prod) => (
                        <a
                          key={prod.slug}
                          href={`#${prod.slug}`}
                          aria-label={prod.name}
                          className="mobile-tap-feedback relative w-11 h-12 bg-[#ECECEA] border border-ink/10 overflow-hidden flex items-center justify-center transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                        >
                          <Image
                            src={prod.packShot.src}
                            alt={prod.packShot.alt}
                            fill
                            sizes="44px"
                            placeholder="blur"
                            blurDataURL={prod.packShot.blurDataURL}
                            className="object-contain p-0.5 mix-blend-multiply"
                          />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-1">
            <span className="font-sans text-xs uppercase tracking-[0.22em] text-ink/60 font-medium text-center block">
              {COPY.hero.footerLine}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MarqueeSection;
