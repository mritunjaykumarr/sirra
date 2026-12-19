import {
  HeroFragranceSection,
  MarqueeSection,
  RangeStorySection,
  ScentChapters,
  CollectionGridSection,
  IntroStatementSection,
  MantraSection,
  MobileStickyBar,
  ScrollRefresher,
} from "@/components/home";
import MobileScrollProgress from "@/components/home/MobileScrollProgress";
import Label from "@/components/ui/Label";
import { getLogoAvailability } from "@/lib/logos.server";

export default function Home() {
  const availableLogos = getLogoAvailability();

  return (
    <div className="w-full flex flex-col overflow-x-hidden pb-[calc(64px+env(safe-area-inset-bottom,0px))] min-[900px]:pb-0">
      <MobileScrollProgress />
      <ScrollRefresher />

      {/* 1. HERO: Fragrance First */}
      <HeroFragranceSection />

      {/* 2. MARQUEE */}
      <MarqueeSection />

      {/* 3. RANGE STORY: Range-level Storytelling (id="range") */}
      <RangeStorySection />

      {/* 4. SCENT CHAPTERS: The Catalogue Story (id="scents") */}
      <ScentChapters availableLogos={availableLogos} />

      {/* 5. COLLECTION AT A GLANCE: Catalogue Index (id="collection") */}
      <CollectionGridSection availableLogos={availableLogos} />

      {/* 6. THE HOUSE: Concise Brand Story Anchor (full story on /about) */}
      <section id="house" className="w-full flex flex-col">
        <div className="w-full bg-cream pt-14 pb-2 px-5 md:px-10 border-t border-ink/10 flex justify-center">
          <Label className="tracking-[0.25em] text-ink/60">
            THE HOUSE OF SIRRA
          </Label>
        </div>

        <IntroStatementSection />
      </section>

      {/* 7. THE BRAND MANTRA */}
      <MantraSection />

      {/* Mobile-only Sticky Bottom Action Bar */}
      <MobileStickyBar />
    </div>
  );
}
