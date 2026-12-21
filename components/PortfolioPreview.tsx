import { Container } from "@/components/Container";
import { PortfolioCarousel } from "@/components/PortfolioCarousel";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/projects";

export function PortfolioPreview() {
  return (
    <section id="portfolio" className="overflow-hidden bg-surface py-24 sm:py-32">
      <Container>
        <PortfolioCarousel
          projects={projects}
          header={
            <SectionHeading
              eyebrow="Featured work"
              title="Our Manufacturing"
              accent="Portfolio"
              description="Explore our container manufacturing projects, including portable offices, commercial containers, café units, residential cabins and customized container solutions."
            />
          }
        />
      </Container>
    </section>
  );
}
