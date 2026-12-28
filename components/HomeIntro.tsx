import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { relocationNote } from "@/lib/site";

const linkClass = "text-primary underline-offset-4 hover:underline";

/** "Portable Container Solutions for Every Purpose", right after the hero. */
export function HomeIntro() {
  return (
    <section id="about-intro" className="bg-background py-24 sm:py-32">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <SectionHeading
          eyebrow="Who we are"
          title="Portable Container Solutions"
          accent="for Every Purpose"
        />
        <div className="space-y-5 text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:pt-12">
          <p className="font-serif text-2xl leading-snug text-ink sm:text-3xl">
            At SSG Containers Manufacturing, we transform container structures
            into functional spaces for work, business and living.
          </p>
          <p>
            Our containers are designed to provide a flexible alternative to
            conventional construction. Whether you need a site office, a café, a
            retail shop, a factory accommodation unit or a residential container
            room, we manufacture solutions according to your size, layout and
            finishing requirements.
          </p>
          <p>
            As a container manufacturing company in Lahore, we build every{" "}
            <Link href="/products" className={linkClass}>
              portable container
            </Link>{" "}
            to order, from an{" "}
            <Link href="/products/office-container" className={linkClass}>
              office container
            </Link>{" "}
            to a{" "}
            <Link
              href="/products/residential-living-container"
              className={linkClass}
            >
              container for home or living room container
            </Link>
            .
          </p>
          <p>
            Our focus is on practical design, quality fabrication, customized
            interiors and convenient transportation.
          </p>
          <p className="text-sm text-ink/55">{relocationNote}</p>
        </div>
      </Container>
    </section>
  );
}
