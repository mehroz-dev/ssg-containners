import type { Metadata } from "next";
import { ContainerSizes } from "@/components/ContainerSizes";
import { CustomizeContainer } from "@/components/CustomizeContainer";
import { Faq } from "@/components/Faq";
import { HomeHero } from "@/components/HomeHero";
import { HomeIntro } from "@/components/HomeIntro";
import { PortfolioPreview } from "@/components/PortfolioPreview";
import { ProcessSection } from "@/components/ProcessSection";
import { ProductsShowcase } from "@/components/ProductsShowcase";
import { WhyChoose } from "@/components/WhyChoose";

export const metadata: Metadata = {
  title: {
    absolute:
      "SSG Containers Manufacturing | Portable Office, Café & Shop Containers Pakistan",
  },
  description:
    "SSG Containers Manufacturing, Lahore: custom office, café, shop and residential containers up to 12 × 40 ft, built to your size, layout and finishing requirements.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <ProductsShowcase />
      <ContainerSizes />
      <CustomizeContainer />
      <WhyChoose />
      <ProcessSection />
      <PortfolioPreview />
      <Faq />
    </>
  );
}
