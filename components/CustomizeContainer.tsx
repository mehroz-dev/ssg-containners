import { Container } from "@/components/Container";
import { CustomizationOptions } from "@/components/CustomizationOptions";
import { SectionHeading } from "@/components/SectionHeading";
import { customizationNote } from "@/lib/site";

/** "Customize Your Container", on Home. */
export function CustomizeContainer() {
  return (
    <section id="customize" className="bg-surface py-24 sm:py-32">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Built Around Your Requirements"
            title="Customize"
            accent="Your Container"
            description="Every container can be customized according to its intended use, design and budget."
          />
          <CustomizationNote>{customizationNote}</CustomizationNote>
        </div>

        <div className="mt-14">
          <CustomizationOptions />
        </div>
      </Container>
    </section>
  );
}

/** Small "options on request" disclaimer shown beside the heading. */
export function CustomizationNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex max-w-sm shrink-0 items-start gap-3 text-sm leading-6 text-muted lg:text-right">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent lg:order-last" />
      {children}
    </p>
  );
}
