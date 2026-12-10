import React from "react";
import type { Metadata } from "next";
import Tag from "@/components/ui/Tag";
import OutboundLink from "@/components/ui/OutboundLink";

export const metadata: Metadata = {
  title: "Contact Us | SIRRA · Fine Fragrance",
  description: "Contact SIRRA customer support and marketplace order assistance.",
};

export default function ContactPage() {
  return (
    <main className="w-full bg-cream text-ink min-h-[70vh] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <div className="max-w-[900px] mx-auto flex flex-col gap-10">
        <div>
          <Tag color="rust">CUSTOMER SUPPORT</Tag>
          <h1 className="font-display text-[clamp(40px,5vw,68px)] text-ink leading-tight mt-4">
            Contact Us
          </h1>
          <div className="w-16 h-[1px] bg-gold mt-4" />
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-ink/10 pt-8">
          <div className="flex flex-col gap-3">
            <h2 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-ink">
              General Inquiries
            </h2>
            <p className="font-sans text-sm text-ink/80 leading-relaxed">
              For brand, press, or product questions, reach out to our team. We respond within 1 to 2 business days.
            </p>
            <p className="font-sans text-sm font-semibold text-rust">
              support@sirra.in
            </p>
          </div>

          <div id="order-support" className="flex flex-col gap-3">
            <h2 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-ink">
              Order Support
            </h2>
            <p className="font-sans text-sm text-ink/80 leading-relaxed">
              SIRRA fragrances are fulfilled directly through Amazon, Flipkart, and Meesho. For delivery tracking, invoices, or order changes, use your order history on the marketplace you purchased from.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <OutboundLink
                market="amazon"
                className="px-4 py-2 border border-ink/20 text-xs font-sans font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-cream transition-colors"
              >
                Amazon
              </OutboundLink>
              <OutboundLink
                market="flipkart"
                className="px-4 py-2 border border-ink/20 text-xs font-sans font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-cream transition-colors"
              >
                Flipkart
              </OutboundLink>
              <OutboundLink
                market="meesho"
                className="px-4 py-2 border border-ink/20 text-xs font-sans font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-cream transition-colors"
              >
                Meesho
              </OutboundLink>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
