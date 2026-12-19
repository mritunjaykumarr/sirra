"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Tag from "@/components/ui/Tag";
import Button from "@/components/ui/Button";
import { COPY, IMAGES } from "@/content";
import { useGsap, parallax, wordReveal, maskReveal } from "@/lib/motion";

export function MantraSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);

  const bottle = IMAGES["mantra-bottle"];
  const statementWords = COPY.mantra.statement.split(" ");

  useGsap(() => {
    if (imageFrameRef.current) {
      maskReveal(imageFrameRef.current, { start: "top 75%" });
    }

    if (imageInnerRef.current && imageFrameRef.current) {
      parallax(imageInnerRef.current, 0.06, {
        trigger: imageFrameRef.current,
        start: "top bottom",
        end: "bottom top",
      });
    }

    if (statementRef.current) {
      const isDesktop = typeof window !== "undefined" && window.innerWidth >= 768;
      if (isDesktop) {
        wordReveal(statementRef.current, {
          start: "top 80%",
          end: "bottom 55%",
          scrub: 0.6,
        });
      }
    }
  }, [], sectionRef);

  return (
    <section
      id="mantra"
      ref={sectionRef}
      className="w-full bg-cream py-16 px-5 md:py-30 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-0 items-stretch shadow-md">
        {/* Mantra Panel: Above bottle image on mobile (order-1), Right on desktop (md:order-2) */}
        <div className="order-1 md:order-2 md:col-span-6 bg-ink text-cream px-6 py-10 sm:p-14 lg:p-20 flex flex-col justify-center border-b md:border-b-0 md:border-l border-cream/10">
          {/* Tag "THE BRAND MANTRA" in gold */}
          <div className="mb-6">
            <Tag color="gold">{COPY.mantra.tag}</Tag>
          </div>

          {/* Statement in Archivo 800 uppercase (3 to 5 lines on phone) */}
          <h2
            ref={statementRef}
            className="font-sans font-extrabold text-[clamp(22px,6vw,34px)] lg:text-4xl text-cream uppercase tracking-wide leading-[1.22] mb-6 select-none"
            aria-label={COPY.mantra.statement}
          >
            {statementWords.map((word, idx) => (
              <span
                key={idx}
                className="reveal-word inline-block mr-[0.25em] transition-opacity duration-150"
              >
                {word}
              </span>
            ))}
          </h2>

          {/* Gold Divider Rule */}
          <div className="w-20 md:w-28 h-[1px] bg-gold/70 my-4 md:my-6" />

          {/* Cormorant Italic Lines */}
          <p className="font-display italic text-2xl sm:text-3xl lg:text-4xl text-gold leading-snug mb-8">
            {COPY.mantra.italicLines}
          </p>

          {/* Action button: [ Find Your Sirra ] */}
          <div className="mb-6">
            <Button variant="light" href="/#scents" className="min-h-[48px] w-full sm:w-auto">
              {COPY.mantra.action}
            </Button>
          </div>

          {/* Sign-off */}
          <div>
            <span className="font-sans font-bold text-cream/80 uppercase tracking-[0.18em] text-xs">
              {COPY.mantra.signoff}
            </span>
          </div>
        </div>

        {/* Bottle Image: Below panel on mobile (order-2), Left on desktop (md:order-1) */}
        <div className="order-2 md:order-1 md:col-span-6 flex items-center justify-center bg-ink">
          <div
            ref={imageFrameRef}
            className="relative w-full h-[300px] sm:h-[380px] md:h-full min-h-[280px] md:min-h-[500px] lg:min-h-[640px] overflow-hidden"
          >
            <div ref={imageInnerRef} className="absolute -top-[10%] left-0 w-full h-[120%]">
              <Image
                src={bottle.src}
                alt={bottle.alt}
                fill
                placeholder="blur"
                blurDataURL={bottle.blurDataURL}
                quality={90}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 680px"
                className="object-cover object-center grayscale"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MantraSection;

