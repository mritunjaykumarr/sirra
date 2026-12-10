import React from "react";
import type { Metadata } from "next";
import Tag from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Terms & Conditions | SIRRA · Fine Fragrance",
  description: "Terms, conditions, and disclaimer for SIRRA.",
};

export default function TermsPage() {
  return (
    <main className="w-full bg-cream text-ink min-h-[70vh] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <div className="max-w-[900px] mx-auto flex flex-col gap-8">
        <div>
          <Tag color="rust">LEGAL</Tag>
          <h1 className="font-display text-[clamp(40px,5vw,68px)] text-ink leading-tight mt-4">
            Terms & Conditions
          </h1>
          <div className="w-16 h-[1px] bg-gold mt-4" />
        </div>

        <div className="flex flex-col gap-6 border-t border-ink/10 pt-8 font-sans text-sm md:text-base text-ink/80 leading-relaxed">
          <p>
            All brand copy, product imagery, and visual assets on this site belong to SIRRA. Unauthorized reproduction or commercial redistribution is prohibited.
          </p>
          <section id="disclaimer" className="flex flex-col gap-2 pt-2">
            <h2 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-ink">
              Disclaimer
            </h2>
            <p>
              All product purchases, pricing, availability, shipping, and returns are governed by the terms of the respective third-party marketplace (Amazon, Flipkart, or Meesho) at the time of purchase.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
