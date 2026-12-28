import { CompanyStats } from "@/components/CompanyStats";
import { Container } from "@/components/Container";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { photos } from "@/data/photos";

/** About page "Who We Are" block with the company stats underneath. */
export function AboutSection() {
  return (
    <section id="who-we-are" className="bg-background py-24 sm:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="About us" title="Who" accent="We Are" />
            <div className="mt-8 space-y-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">
              <p className="text-ink">
                SSG Containers Manufacturing is a container fabrication and
                manufacturing business focused on creating portable, customized
                spaces for commercial, industrial and residential use.
              </p>
              <p>
                We manufacture container solutions designed around the
                customer&apos;s requirements, including office containers, café
                containers, commercial shops, residential living units and other
                customized applications.
              </p>
              <p>
                Our approach combines practical design, fabrication, customized
                fit-out and project-based planning to deliver container
                solutions that meet the intended purpose.
              </p>
              <p>
                As part of the Shahbaz Sons Group, SSG Containers Manufacturing
                is committed to providing customers with flexible container
                solutions for their business and project needs.
              </p>
            </div>
          </div>
          <Photo
            photo={photos.shopContainerExterior}
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="aspect-square w-full self-center rounded-[1.75rem]"
          />
        </div>

        <CompanyStats className="mt-14" />
      </Container>
    </section>
  );
}
