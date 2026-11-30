"use client";

import React, { useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Wordmark from "./ui/Wordmark";
import OutboundLink from "./ui/OutboundLink";
import MarketLogo from "./ui/MarketLogo";
import { MARKETS, MarketKey } from "@/content";
import { useGsap, isReducedMotion, refreshScroll } from "@/lib/motion";
import gsap from "gsap";

const FOOTER_NAV = [
  { label: "The name", href: "/#name" },
  { label: "Four flexes", href: "/#scents" },
  { label: "The collection", href: "/#collection" },
  { label: "About", href: "/about" },
  { label: "Where to buy", href: "/#availability" },
];

export function Footer() {
  const currentYear = 2026;
  const marketKeys: MarketKey[] = ["amazon", "flipkart", "meesho"];
  const pathname = usePathname();

  const footerRef = useRef<HTMLElement>(null);
  const desktopTilesRef = useRef<HTMLDivElement>(null);
  const goldRuleRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const watermarkBandRef = useRef<HTMLDivElement>(null);

  const handleBackToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    const lenis = (
      window as unknown as {
        lenis?: {
          scrollTo: (
            target: number | string | HTMLElement,
            options?: Record<string, unknown>
          ) => void;
        };
      }
    ).lenis;

    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Watermark dynamic font size to span exactly ~92% of container width with equal side margins
  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateWatermarkSize = () => {
      if (!watermarkBandRef.current || !watermarkRef.current) return;
      const containerW = watermarkBandRef.current.clientWidth;
      if (containerW <= 0) return;

      const targetW = containerW * 0.92;
      watermarkRef.current.style.fontSize = "100px";
      const measuredW = watermarkRef.current.getBoundingClientRect().width;
      if (measuredW > 0) {
        const scale = targetW / measuredW;
        const computedFontSize = Math.round(100 * scale);
        watermarkRef.current.style.fontSize = `${computedFontSize}px`;
        // Show about 80% of the letter height (clips only the lowest 20%)
        watermarkBandRef.current.style.height = `${Math.round(computedFontSize * 0.72)}px`;
      }
    };

    updateWatermarkSize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && watermarkBandRef.current) {
      ro = new ResizeObserver(() => {
        updateWatermarkSize();
      });
      ro.observe(watermarkBandRef.current);
    }

    window.addEventListener("resize", updateWatermarkSize);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", updateWatermarkSize);
    };
  }, []);

  useGsap(() => {
    if (isReducedMotion()) return;

    // Desktop gold rule draw-in
    if (goldRuleRef.current) {
      gsap.fromTo(
        goldRuleRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: goldRuleRef.current,
            start: "top 90%",
          },
        }
      );
    }

    // Desktop availability tiles staggered rise
    if (desktopTilesRef.current) {
      const tiles = desktopTilesRef.current.querySelectorAll(".desktop-tile");
      gsap.fromTo(
        tiles,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: desktopTilesRef.current,
            start: "top 90%",
          },
        }
      );
    }

    // Watermark vertical reveal from translateY(35%) to 0 (scrub: true)
    if (watermarkRef.current && footerRef.current) {
      gsap.fromTo(
        watermarkRef.current,
        { yPercent: 35 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 60%",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }

    const t1 = setTimeout(() => refreshScroll(), 150);
    const t2 = setTimeout(() => refreshScroll(), 450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pathname], footerRef);

  return (
    <footer
      ref={footerRef}
      id="availability"
      className="relative bg-ink text-cream border-t border-cream/15 overflow-hidden pb-0"
    >
      {/* ========================================================================= */}
      {/* DESKTOP FOOTER (min-width 900px)                                         */}
      {/* ========================================================================= */}
      <div className="hidden min-[900px]:block relative z-10 max-w-[1200px] mx-auto px-8 pt-[120px] pb-0">
        {/* a) Heading row */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-display text-[clamp(48px,5.5vw,88px)] text-cream leading-tight tracking-[0.01em]">
            Available on
          </h2>

          {/* Short gold rule that draws in */}
          <div
            ref={goldRuleRef}
            className="w-16 h-[2px] bg-gold my-5 origin-center"
            aria-hidden="true"
          />

          <p className="font-sans text-base text-cream/80 max-w-xl font-normal leading-[1.6] tracking-[0.01em]">
            Sirra is sold through trusted marketplaces. Pick the one you shop on.
          </p>
        </div>

        {/* b) Label above the tiles & Three Equal Cream Tiles */}
        <div className="mt-14 mb-14">
          <div className="text-center mb-6">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-cream/60 select-none">
              SHOP THE FULL COLLECTION
            </span>
          </div>

          <div
            ref={desktopTilesRef}
            className="grid grid-cols-3 gap-6 w-full"
          >
            {marketKeys.map((key) => {
              const market = MARKETS[key];

              return (
                <OutboundLink
                  key={key}
                  market={key}
                  data-market={key}
                  className="desktop-tile relative bg-[#F3F0EA] text-ink min-h-[240px] p-8 flex flex-col items-center justify-between text-center transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_12px_24px_rgba(0,0,0,0.18)] focus-visible:-translate-y-2 focus-visible:shadow-[0_12px_24px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold group overflow-hidden"
                >
                  {/* Gold 2px top sweep bar on hover/focus */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 origin-left transition-transform duration-500 ease-out pointer-events-none"
                  />

                  {/* Top / Center: Centered Logo at ~64px tall */}
                  <div className="flex-1 w-full flex items-center justify-center">
                    <div className="h-[64px] flex items-center justify-center max-w-[85%] transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105">
                      <MarketLogo
                        market={key}
                        height={56}
                        showMeeshoWordmark={true}
                        className="max-h-[56px] max-w-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Hairline Divider */}
                  <div className="w-full h-[1px] bg-ink/10 my-4" />

                  {/* Bottom: Quiet action line "Open <name>" with small gold arrow-free underline */}
                  <div className="relative inline-flex flex-col items-center">
                    <span className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-ink select-none">
                      Open {market.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-full h-[1.5px] bg-gold scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 origin-center transition-transform duration-300 ease-out mt-1"
                    />
                  </div>
                </OutboundLink>
              );
            })}
          </div>
        </div>

        {/* d) Hairline above lower row (56px below tiles, 40px above lower row) */}
        <div className="w-full h-[1px] bg-cream/15 mb-10" />

        {/* e) Lower row: 12-column grid (3 / 6 / 3) */}
        <div className="grid grid-cols-12 items-start gap-4 xl:gap-6 pb-8">
          {/* Left: cols 1 to 3 -> Wordmark with "Your Sirra." beneath */}
          <div className="col-span-3 flex flex-col items-start gap-1">
            <Wordmark size="lg" className="text-cream" />
            <p className="font-display italic text-rust text-2xl mt-1 tracking-normal">
              Your Sirra.
            </p>
          </div>

          {/* Centre: cols 4 to 9 (6 columns) -> Single line nav with 28px gaps (20px below 1100px) */}
          <nav
            aria-label="Footer Navigation Desktop"
            className="col-span-6 flex items-center justify-center gap-[20px] min-[1100px]:gap-[28px] min-h-[44px] whitespace-nowrap"
          >
            {FOOTER_NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative font-sans text-[15px] font-medium text-cream/90 hover:text-cream transition-colors tracking-[0.02em] min-h-[44px] flex items-center whitespace-nowrap"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 w-full h-[1px] bg-cream scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                />
              </a>
            ))}
          </nav>

          {/* Right: cols 10 to 12 (3 columns) -> Label on one line with "Back to top" beneath */}
          <div className="col-span-3 flex flex-col items-end gap-2 text-right">
            <span className="font-sans text-xs uppercase tracking-[0.1em] text-cream/70 select-none whitespace-nowrap">
              FINE FRAGRANCE / EAU DE PARFUM (50ML)
            </span>
            <button
              type="button"
              onClick={handleBackToTop}
              className="group relative font-sans font-bold text-xs uppercase tracking-[0.14em] text-cream hover:text-gold cursor-pointer transition-colors min-h-[44px] flex items-center justify-end focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            >
              <span>Back to top</span>
              <span
                aria-hidden="true"
                className="absolute bottom-1 right-0 w-full h-[1px] bg-gold scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-300 ease-out"
              />
            </button>
          </div>
        </div>

        {/* Hairline above copyright row (32px below lower row) */}
        <div className="w-full h-[1px] bg-cream/15" />

        {/* f) Copyright row: 12px min, tracking 0.01em, cream at 65%, left-aligned */}
        <div className="pt-6 pb-6">
          <p className="font-sans text-xs tracking-[0.01em] text-cream/65">
            &copy; {currentYear} SIRRA. All rights reserved.
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* WATERMARK BAND: Spans ~92% of width with equal side margins, 24px below copyright, 0 bottom gap */}
      {/* ========================================================================= */}
      <div
        ref={watermarkBandRef}
        className="hidden min-[900px]:flex justify-center items-end w-full overflow-hidden relative pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        <span
          ref={watermarkRef}
          className="inline-block leading-none whitespace-nowrap select-none"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            letterSpacing: "0.16em",
            paddingLeft: "0.16em",
            WebkitTextStroke: "1px rgba(243, 240, 234, 0.08)",
            color: "transparent",
            transformOrigin: "center bottom",
          }}
        >
          SIRRA
        </span>
      </div>

      {/* ========================================================================= */}
      {/* PHONE FOOTER (max-width 899px) - UNCHANGED                                */}
      {/* ========================================================================= */}
      <div className="block min-[900px]:hidden relative z-10 w-full px-5 min-[390px]:px-6 pt-16 pb-[calc(env(safe-area-inset-bottom,0px)+32px)]">
        {/* a) Heading: left-aligned, line beneath it */}
        <div className="text-left mb-8">
          <h2 className="font-display text-[clamp(36px,9vw,44px)] text-cream leading-tight tracking-[0.01em]">
            Available on
          </h2>
          <p className="font-sans text-sm text-cream/70 mt-2 font-normal leading-[1.6] tracking-[0.01em]">
            Sirra is sold through trusted marketplaces. Pick the one you shop on.
          </p>
        </div>

        {/* b) Marketplace tiles: compact list of 3 full-width rows (cream #F3F0EA, 72px tall, 1px gap, no border radius) */}
        <div className="w-full flex flex-col gap-[1px] bg-ink/40 border border-cream/15 mb-8">
          {marketKeys.map((key) => {
            const market = MARKETS[key];

            return (
              <OutboundLink
                key={key}
                market={key}
                data-market={key}
                className="h-[72px] min-h-[72px] w-full bg-[#F3F0EA] text-ink px-5 flex items-center justify-between transition-colors active:bg-[#E0A52B]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {/* Left cell: Logo ~28px tall, optically equal, min 16px right margin */}
                <div className="h-7 flex items-center justify-start mr-4 shrink-0 max-w-[calc(100%-70px)]">
                  <MarketLogo
                    market={key}
                    height={28}
                    showMeeshoWordmark={true}
                    className="max-h-7 max-w-full object-contain"
                  />
                </div>

                {/* Right cell: "Open" in Archivo 700 12px uppercase with 1px underline offset 4px */}
                <div className="flex items-center shrink-0">
                  <span className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-ink underline decoration-1 underline-offset-4 decoration-ink/40 select-none">
                    Open <span className="sr-only">on {market.name}</span>
                  </span>
                </div>
              </OutboundLink>
            );
          })}
        </div>

        {/* c) Hairline, then nav as 2-column grid of text links (Archivo 500, 15px, min 44px tap height) */}
        <div className="w-full h-[1px] bg-cream/15 mb-6" />

        <nav aria-label="Footer Navigation Mobile" className="grid grid-cols-2 gap-x-6 gap-y-1 mb-8">
          {FOOTER_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="min-h-[44px] flex items-center text-cream/75 hover:text-cream text-[15px] font-sans font-medium tracking-[0.02em] transition-colors active:text-cream"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* d) Lower section: Wordmark with "Your Sirra." beneath, Label, copyright */}
        <div className="flex flex-col items-start gap-4 pt-6 border-t border-cream/10">
          <div className="flex flex-col items-start gap-1">
            <Wordmark size="base" className="text-cream" />
            <p className="font-display italic text-rust text-xl tracking-normal">
              Your Sirra.
            </p>
          </div>

          <div className="text-xs font-sans uppercase tracking-[0.12em] text-cream/50 mt-2 select-none">
            Fine Fragrance / Eau de Parfum (50ml)
          </div>

          <div className="text-xs font-sans tracking-[0.01em] text-cream/60">
            &copy; {currentYear} SIRRA. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
