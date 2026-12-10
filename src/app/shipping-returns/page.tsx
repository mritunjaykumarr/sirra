import React from "react";
import type { Metadata } from "next";
import Tag from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Shipping & Returns | SIRRA · Fine Fragrance",
  description: "Shipping, delivery, and return policy for SIRRA fragrances.",
};

export default function ShippingReturnsPage() {
  return (
    <main className="w-full bg-cream text-ink min-h-[70vh] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <div className="max-w-[900px] mx-auto flex flex-col gap-10">
        <div>
          <Tag color="rust">CUSTOMER SUPPORT</Tag>
          <h1 className="font-display text-[clamp(40px,5vw,68px)] text-ink leading-tight mt-4">
            Shipping & Returns
          </h1>
          <div className="w-16 h-[1px] bg-gold mt-4" />
        </div>

        <div className="flex flex-col gap-8 border-t border-ink/10 pt-8">
          <section className="flex flex-col gap-2">
            <h2 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-ink">
              Shipping & Delivery
            </h2>
            <p className="font-sans text-sm md:text-base text-ink/80 leading-relaxed">
              Orders are fulfilled and shipped through Amazon, Flipkart, and Meesho across India. Delivery timelines and shipping fees are displayed at checkout on your chosen marketplace.
            </p>
          </section>

          <section id="refunds" className="flex flex-col gap-2">
            <h2 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-ink">
              Returns & Refund Policy
            </h2>
            <p className="font-sans text-sm md:text-base text-ink/80 leading-relaxed">
              For damaged, defective, or incorrect items received, please initiate a return or replacement request directly from your order details page on Amazon, Flipkart, or Meesho within the marketplace return window.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
