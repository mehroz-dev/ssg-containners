import { Container } from "@/components/Container";
import { ValueIcon } from "@/components/icons";
import { SectionHeading } from "@/components/SectionHeading";
import { coreValues } from "@/lib/site";

export function CoreValues() {
  return (
    <section id="values" className="bg-surface py-24 sm:py-32">
      <Container>
        <div className="rounded-[2rem] border border-line bg-card px-4 py-8 sm:p-12 lg:p-16">
          <SectionHeading
            eyebrow="Core values"
            title="What we"
            accent="stand for."
            className="px-3 sm:px-0"
          />

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, index) => (
              <article
                key={value.title}
                className="group relative bg-card p-7 transition-colors duration-300 hover:bg-surface sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-linear-to-br from-primary/10 to-accent/10 text-primary transition group-hover:from-primary group-hover:to-accent-soft group-hover:text-white">
                    <ValueIcon index={index} className="h-6 w-6" />
                  </span>
                  <span className="font-mono text-xs text-ink/35">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-7 text-2xl tracking-tight text-ink">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
