import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { processSteps } from "@/lib/site";

/** The single manufacturing process section on Home (`/#process`). */
export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32"
    >
      <div
        aria-hidden
        className="absolute -top-40 -left-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-primary/30 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute -right-32 -bottom-48 -z-10 h-[26rem] w-[34rem] rounded-full bg-accent/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000,transparent)] bg-[size:22px_22px]"
      />

      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="dark"
            eyebrow="Manufacturing process"
            title="From Your Idea to a"
            accent="Finished Container"
          />
          <div className="max-w-sm shrink-0 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 backdrop-blur">
            <p className="font-mono text-[11px] tracking-[0.18em] text-accent-soft uppercase">
              In-house
            </p>
            <p className="mt-1 font-serif text-xl text-white">
              Fabricated, fitted and checked in our own factory.
            </p>
          </div>
        </div>

        <ol className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition hover:border-white/25 hover:bg-white/[0.07] sm:p-8"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-linear-to-br from-primary to-accent-soft font-mono text-base text-white">
                {index + 1}
              </span>
              <h3 className="mt-6 text-2xl tracking-tight">{step.title}</h3>
              <p className="mt-3 text-base leading-7 text-white/65">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
