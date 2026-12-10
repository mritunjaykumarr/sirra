"use client";

import React from "react";
import Image from "next/image";
import { COPY, PRODUCTS } from "@/content";

export function MarqueeSection() {
  const phrase = "SIRRA   ·   50ML EAU DE PARFUM   ·   “YOU'RE ALREADY THE PEAK.”   ·   ";
  const stream = Array(4).fill(phrase).join(" ");

  return (
    <div className="w-full flex flex-col">
      {/* Visual Marquee Track: Subtle, slower luxury ticker */}
      <a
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
          style={{ animationDuration: "120s" }}
        >
          <span className="font-display italic text-[clamp(20px,2.2vw,32px)] tracking-[0.18em] pr-12">
            {stream}
          </span>
          <span className="font-display italic text-[clamp(20px,2.2vw,32px)] tracking-[0.18em] pr-12">
            {stream}
          </span>
        </div>
      </a>

      {/* Skim Strip: Three Quick Hits with Subtle Product Visuals */}
      <div className="w-full bg-cream text-ink py-12 md:py-16 px-5 md:px-10 border-b border-ink/10">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-10">
          <div className="text-center max-w-2xl">
            <p className="font-display italic text-2xl md:text-3xl text-rust mb-2">
              Sirra (Punjabi): the absolute peak.
            </p>
            <p className="font-sans text-sm md:text-base text-ink/75 font-normal">
              We bottled it for those who already live there.
            </p>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-6 border-t border-ink/10">
            {COPY.hero.skimStrip.map((hit, idx) => {
              const isFourScents = idx === 1;
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center md:items-start text-center md:text-left gap-2.5 p-4 border border-ink/8 bg-[#FAF8F4]"
                >
                  <div className="w-full flex items-center justify-between">
                    <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-rust font-semibold">
                      0{idx + 1}
                    </span>
                    <span className="w-6 h-[1px] bg-gold/60" aria-hidden="true" />
                  </div>

                  <span className="font-display text-xl md:text-2xl text-ink font-semibold">
                    {hit.title}
                  </span>
                  <span className="font-sans text-xs md:text-sm text-ink/70 leading-relaxed">
                    {hit.desc}
                  </span>

                  {/* Subtle product pack-shot strip for "Four scents." */}
                  {isFourScents && (
                    <div className="flex items-center gap-2 pt-2">
                      {PRODUCTS.map((prod) => (
                        <a
                          key={prod.slug}
                          href={`#${prod.slug}`}
                          aria-label={prod.name}
                          className="relative w-10 h-12 bg-[#ECECEA] border border-ink/10 overflow-hidden flex items-center justify-center transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                        >
                          <Image
                            src={prod.packShot.src}
                            alt={prod.packShot.alt}
                            fill
                            sizes="40px"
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
            <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-ink/55 font-medium">
              {COPY.hero.footerLine}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MarqueeSection;
