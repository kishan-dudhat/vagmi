import type { Metadata } from "next";
import { ContactBand } from "@/components/common/ContactBand";
import { BrandStory } from "@/components/home/BrandStory";
import { CategorySection } from "@/components/home/CategorySection";
import { EditorialBanner } from "@/components/home/EditorialBanner";
import { FeaturedCollection } from "@/components/home/FeaturedCollection";
import { HeroSection } from "@/components/home/HeroSection";
import { Lookbook } from "@/components/home/Lookbook";
import { NewArrivals } from "@/components/home/NewArrivals";
import { WhyChoose } from "@/components/home/WhyChoose";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.name} | ${siteConfig.tagline} for Every Occasion`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <NewArrivals />
      <EditorialBanner />
      <Lookbook />
      <FeaturedCollection />
      <WhyChoose />
      <BrandStory />
      <ContactBand />
    </>
  );
}
