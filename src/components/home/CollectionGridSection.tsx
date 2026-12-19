"use client";

import React, { useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { ProductCard } from "@/components/collection/ProductCard";
import { PRODUCTS, MarketKey, COPY } from "@/content";
import { useGsap, fadeUpStagger } from "@/lib/motion";

export interface CollectionGridSectionProps {
  availableLogos?: Record<MarketKey, boolean>;
}

export function CollectionGridSection({
  availableLogos,
}: CollectionGridSectionProps = {}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const [activeCardIdx, setActiveCardIdx] = useState(0);

  const handleCarouselScroll = () => {
    const el = mobileCarouselRef.current;
    if (!el || el.children.length === 0) return;
    const cardWidth = el.children[0].getBoundingClientRect().width + 12;
    if (cardWidth > 0) {
      const idx = Math.min(
        PRODUCTS.length - 1,
        Math.max(0, Math.round(el.scrollLeft / cardWidth))
      );
      setActiveCardIdx(idx);
    }
  };

  const scrollToCard = (idx: number) => {
    const el = mobileCarouselRef.current;
    if (!el || !el.children[idx]) return;
    (el.children[idx] as HTMLElement).scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveCardIdx(idx);
  };

  useGsap(() => {
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll(".product-card");
      fadeUpStagger(Array.from(cards), {
        trigger: gridRef.current,
        start: "top 75%",
        stagger: 0.12,
      });
    }
  }, [], sectionRef);

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="w-full bg-grey py-18 md:py-28 px-5 md:px-10 border-b border-ink/10"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-10 md:gap-14">
        {/* Section Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-ink/15 pb-6">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-ink/60 mb-2 block">
              {COPY.collection.eyebrow}
            </span>
            <h2 className="font-display text-[clamp(40px,5vw,72px)] text-ink leading-none">
              {COPY.collection.headline}
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-ink/75 max-w-md uppercase tracking-wider font-medium">
            {COPY.collection.subhead}
          </p>
        </div>

        {/* Mobile (< 900px): Horizontal Snap Carousel (78% width, 12px gap, 4 dots) */}
        <div className="block min-[900px]:hidden">
          <div
            ref={mobileCarouselRef}
            onScroll={handleCarouselScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-3 overscroll-x-contain -mx-5 px-5 pb-2"
          >
            {PRODUCTS.map((product) => (
              <div
                key={product.slug}
                className="w-[78vw] sm:w-[48vw] shrink-0 snap-center"
              >
                <ProductCard
                  product={product}
                  availableLogos={availableLogos}
                />
              </div>
            ))}
          </div>

          <div
            className="flex items-center justify-center gap-1 mt-2"
            role="tablist"
            aria-label="Collection slides"
          >
            {PRODUCTS.map((prod, idx) => {
              const active = idx === activeCardIdx;
              return (
                <button
                  key={prod.slug}
                  type="button"
                  role="tab"
                  onClick={() => scrollToCard(idx)}
                  aria-label={`View ${prod.name} card`}
                  aria-selected={active}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`block w-2 h-2 rounded-full transition-colors ${
                      active ? "bg-ink" : "bg-ink/25"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop (>= 900px): Original Rabanne-style 4-col Product Grid (UNCHANGED) */}
        <div ref={gridRef} className="hidden min-[900px]:grid min-[900px]:grid-cols-2 lg:grid-cols-4 gap-1">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              availableLogos={availableLogos}
            />
          ))}
        </div>

        {/* Trust Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-4 border-t border-ink/10 text-xs sm:text-sm font-sans text-ink/75 text-center">
          {COPY.collection.trustStrip.map((item, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <span className="text-ink/30 select-none">·</span>}
              <a
                href={item.href}
                className="hover:text-ink underline-offset-4 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold px-1 py-0.5"
              >
                [ {item.text} ]
              </a>
            </React.Fragment>
          ))}
        </div>

        {/* View Full Collection Action */}
        <div className="flex justify-center pt-2">
          <Button variant="dark" href="/collection">
            View the full collection
          </Button>
        </div>
      </div>
    </section>
  );
}

export default CollectionGridSection;
