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
import { homeTitle, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: site.description,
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
