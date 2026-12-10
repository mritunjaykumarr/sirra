import React from "react";
import type { Metadata } from "next";
import Tag from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Privacy Policy | SIRRA · Fine Fragrance",
  description: "Privacy policy for SIRRA.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full bg-cream text-ink min-h-[70vh] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <div className="max-w-[900px] mx-auto flex flex-col gap-8">
        <div>
          <Tag color="rust">LEGAL</Tag>
          <h1 className="font-display text-[clamp(40px,5vw,68px)] text-ink leading-tight mt-4">
            Privacy Policy
          </h1>
          <div className="w-16 h-[1px] bg-gold mt-4" />
        </div>

        <div className="flex flex-col gap-6 border-t border-ink/10 pt-8 font-sans text-sm md:text-base text-ink/80 leading-relaxed">
          <p>
            SIRRA respects your privacy. This website is an informational brand showcase and does not process payments, store payment details, or require user accounts.
          </p>
          <p>
            When you click a marketplace link to Amazon, Flipkart, or Meesho, you are directed to that third-party platform, and their respective privacy policies apply.
          </p>
          <p>
            If you contact us by email or subscribe to updates, your details are used solely to respond to your inquiry or share brand updates.
          </p>
        </div>
      </div>
    </main>
  );
}
