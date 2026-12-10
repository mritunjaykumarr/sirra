import React from "react";
import type { Metadata } from "next";
import Tag from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "FAQs | SIRRA · Fine Fragrance",
  description: "Frequently asked questions about SIRRA 50ml Eau de Parfum fragrances.",
};

const FAQS = [
  {
    q: "What concentration are SIRRA fragrances?",
    a: "Every SIRRA bottle is a 50ml Eau de Parfum, formulated for lasting presence without overwhelming projection.",
  },
  {
    q: "Where can I buy SIRRA?",
    a: "SIRRA is sold exclusively through trusted marketplaces: Amazon, Flipkart, and Meesho.",
  },
  {
    q: "How do I choose between Wayfarer, Equinox, Silk & Smoke, and Heartthrob?",
    a: "Wayfarer is fresh and aquatic; Equinox is refined woody and warm amber; Silk & Smoke is spicy, smoky leather; Heartthrob is warm amber and luminous floral.",
  },
  {
    q: "How do returns or replacements work?",
    a: "All shipping, replacements, and returns are handled directly under the policy of the marketplace (Amazon, Flipkart, or Meesho) where your order was placed.",
  },
];

export default function FaqPage() {
  return (
    <main className="w-full bg-cream text-ink min-h-[70vh] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <div className="max-w-[900px] mx-auto flex flex-col gap-10">
        <div>
          <Tag color="rust">CUSTOMER SUPPORT</Tag>
          <h1 className="font-display text-[clamp(40px,5vw,68px)] text-ink leading-tight mt-4">
            Frequently Asked Questions
          </h1>
          <div className="w-16 h-[1px] bg-gold mt-4" />
        </div>

        <div className="flex flex-col divide-y divide-ink/10 border-t border-b border-ink/10">
          {FAQS.map((item) => (
            <div key={item.q} className="py-6 flex flex-col gap-2">
              <h2 className="font-display text-2xl text-ink">{item.q}</h2>
              <p className="font-sans text-sm md:text-base text-ink/80 leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
