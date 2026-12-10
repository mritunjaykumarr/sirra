"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Wordmark from "./ui/Wordmark";
import OutboundLink from "./ui/OutboundLink";
import MarketLogo from "./ui/MarketLogo";
import { MARKETS, MarketKey } from "@/content";
import { useGsap, isReducedMotion, refreshScroll } from "@/lib/motion";
import gsap from "gsap";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "The Collection", href: "/#collection" },
  { label: "Our Story", href: "/about" },
  { label: "Where to Buy", href: "/#availability" },
];

const SUPPORT_LINKS = [
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faq" },
  { label: "Shipping & Returns", href: "/shipping-returns" },
  { label: "Order Support", href: "/contact#order-support" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/shipping-returns#refunds" },
  { label: "Disclaimer", href: "/terms#disclaimer" },
];

export function Footer() {
  const currentYear = 2026;
  const marketKeys: MarketKey[] = ["amazon", "flipkart", "meesho"];
  const pathname = usePathname();

  const footerRef = useRef<HTMLElement>(null);
  const desktopTilesRef = useRef<HTMLDivElement>(null);
  const goldRuleRef = useRef<HTMLDivElement>(null);

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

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

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  useGsap(() => {
    if (isReducedMotion()) return;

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

    if (desktopTilesRef.current) {
      const tiles = desktopTilesRef.current.querySelectorAll(".desktop-tile");
      gsap.fromTo(
        tiles,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: desktopTilesRef.current,
            start: "top 90%",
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
      className="relative bg-ink text-cream border-t border-cream/15 overflow-hidden pb-[calc(env(safe-area-inset-bottom,0px)+24px)]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 md:pt-24">
        {/* ========================================================================= */}
        {/* 1. MARKETPLACE AVAILABILITY BAND                                          */}
        {/* ========================================================================= */}
        <div className="mb-14 md:mb-16">
          <div className="flex flex-col md:items-center md:text-center mb-8">
            <h2 className="font-display text-[clamp(36px,5vw,68px)] text-cream leading-tight tracking-[0.01em]">
              Available on
            </h2>
            <div
              ref={goldRuleRef}
              className="hidden md:block w-16 h-[2px] bg-gold my-4 origin-center"
              aria-hidden="true"
            />
            <p className="font-sans text-sm md:text-base text-cream/75 max-w-xl font-normal leading-[1.6] tracking-[0.01em] mt-2 md:mt-0">
              Sirra is sold through trusted marketplaces. Pick the one you shop on.
            </p>
          </div>

          {/* Desktop 3-column tiles */}
          <div
            ref={desktopTilesRef}
            className="hidden min-[900px]:grid grid-cols-3 gap-6 w-full"
          >
            {marketKeys.map((key) => {
              const market = MARKETS[key];
              return (
                <OutboundLink
                  key={key}
                  market={key}
                  data-market={key}
                  className="desktop-tile relative bg-[#F3F0EA] text-ink min-h-[200px] p-7 flex flex-col items-center justify-between text-center transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_12px_24px_rgba(0,0,0,0.18)] focus-visible:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold group overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 origin-left transition-transform duration-500 ease-out pointer-events-none"
                  />
                  <div className="flex-1 w-full flex items-center justify-center">
                    <div className="h-[56px] flex items-center justify-center max-w-[85%] transition-transform duration-300 group-hover:scale-105">
                      <MarketLogo
                        market={key}
                        height={52}
                        showMeeshoWordmark={true}
                        className="max-h-[52px] max-w-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="w-full h-[1px] bg-ink/10 my-3" />
                  <div className="relative inline-flex flex-col items-center">
                    <span className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-ink select-none">
                      Open {market.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-full h-[1.5px] bg-gold scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-300 ease-out mt-1"
                    />
                  </div>
                </OutboundLink>
              );
            })}
          </div>

          {/* Mobile compact 72px rows */}
          <div className="flex min-[900px]:hidden w-full flex-col gap-[1px] bg-ink/40 border border-cream/15">
            {marketKeys.map((key) => {
              const market = MARKETS[key];
              return (
                <OutboundLink
                  key={key}
                  market={key}
                  data-market={key}
                  className="h-[72px] min-h-[72px] w-full bg-[#F3F0EA] text-ink px-5 flex items-center justify-between transition-colors active:bg-[#E0A52B]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div className="h-7 flex items-center justify-start mr-4 shrink-0 max-w-[calc(100%-70px)]">
                    <MarketLogo
                      market={key}
                      height={28}
                      showMeeshoWordmark={true}
                      className="max-h-7 max-w-full object-contain"
                    />
                  </div>
                  <div className="flex items-center shrink-0">
                    <span className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-ink underline decoration-1 underline-offset-4 decoration-ink/40 select-none">
                      Open <span className="sr-only">on {market.name}</span>
                    </span>
                  </div>
                </OutboundLink>
              );
            })}
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="w-full h-[1px] bg-cream/15 mb-10" />

        {/* ========================================================================= */}
        {/* 2. TOP BRAND & SOCIAL ROW (Page 5 Mockup)                                 */}
        {/* ========================================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-cream/15">
          <div className="flex flex-col items-start gap-1.5">
            <Wordmark size="lg" className="text-cream" />
            <p className="font-display italic text-rust text-2xl tracking-normal">
              Your Sirra.
            </p>
            <p className="font-sans text-sm text-cream/75 tracking-[0.01em] mt-0.5">
              Fine Fragrance. Your Identity.
            </p>
          </div>

          <div className="flex items-center gap-4 text-sm font-sans text-cream/85">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SIRRA on Instagram"
              className="inline-flex items-center gap-2 hover:text-gold transition-colors min-h-[44px] px-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>Instagram</span>
            </a>
            <span className="text-cream/30" aria-hidden="true">
              ·
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center hover:text-gold transition-colors min-h-[44px] px-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. MULTI-COLUMN NAVIGATION, SHOP, SUPPORT & NEWSLETTER                    */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-10 border-b border-cream/15">
          {/* Explore */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-cream mb-1">
              Explore
            </h3>
            <ul className="flex flex-col gap-1">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center min-h-[44px] sm:min-h-[34px] font-sans text-sm text-cream/75 hover:text-cream transition-colors tracking-[0.01em]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-cream mb-1">
              Customer Support
            </h3>
            <ul className="flex flex-col gap-1">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center min-h-[44px] sm:min-h-[34px] font-sans text-sm text-cream/75 hover:text-cream transition-colors tracking-[0.01em]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-cream mb-1">
              Shop Links
            </h3>
            <ul className="flex flex-col gap-1">
              {marketKeys.map((key) => {
                const market = MARKETS[key];
                return (
                  <li key={key}>
                    <OutboundLink
                      market={key}
                      className="inline-flex items-center justify-start min-h-[44px] sm:min-h-[34px] font-sans text-sm text-cream/75 hover:text-gold transition-colors tracking-[0.01em]"
                    >
                      {market.name}
                    </OutboundLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h3 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-cream mb-1">
              Newsletter
            </h3>
            <p className="font-sans text-sm text-cream/75 leading-relaxed">
              Updates on new releases and restocks across marketplaces.
            </p>
            {subscribed ? (
              <p className="font-sans text-sm text-gold py-2">
                Thank you. You are on the list.
              </p>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-2 mt-1"
              >
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 min-h-[44px] px-3.5 bg-transparent border border-cream/25 text-cream placeholder:text-cream/45 font-sans text-sm focus:outline-none focus:border-gold"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-5 bg-cream text-ink font-sans font-bold text-xs uppercase tracking-[0.14em] hover:bg-gold transition-colors cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. LEGAL ROW                                                              */}
        {/* ========================================================================= */}
        <div className="py-6 border-b border-cream/15 flex flex-col gap-2">
          <span className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-cream">
            Legal
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm font-sans text-cream/75">
            {LEGAL_LINKS.map((item, idx) => (
              <React.Fragment key={item.label}>
                <Link
                  href={item.href}
                  className="hover:text-cream transition-colors py-1"
                >
                  {item.label}
                </Link>
                {idx < LEGAL_LINKS.length - 1 && (
                  <span className="text-cream/30" aria-hidden="true">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 5. COPYRIGHT & BACK TO TOP                                                */}
        {/* ========================================================================= */}
        <div className="pt-6 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-sans text-xs tracking-[0.01em] text-cream/65">
            &copy; {currentYear} SIRRA. All rights reserved.
          </p>
          <button
            type="button"
            onClick={handleBackToTop}
            className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-gold hover:text-cream cursor-pointer transition-colors min-h-[44px] flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <span>BACK TO TOP</span>
            <span aria-hidden="true">&uarr;</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
