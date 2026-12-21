import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/cn";
import { relocationNote, site, sizeOptions } from "@/lib/site";

const longest = Math.max(...sizeOptions.map((size) => size.length));

/**
 * "Customized Container Sizes", on Home: every standard footprint drawn to
 * scale against the 40 ft maximum, so the sizes compare at a glance.
 */
export function ContainerSizes() {
  return (
    <section id="sizes" className="bg-background py-24 sm:py-32">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Sizes"
            title="Customized"
            accent="Container Sizes"
          />
          <div className="mt-6 max-w-xl space-y-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
            <p>
              SSG Containers Manufacturing offers portable container solutions
              in different sizes to suit a wide range of commercial, industrial
              and residential applications.
            </p>
            <p>
              We can manufacture smaller container units in customized
              dimensions according to the customer&apos;s requirements, site
              conditions and intended use.
            </p>
          </div>

          <div className="mt-10 flex max-w-xl items-end justify-between gap-6 border-t border-line pt-8">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">
                Maximum container size
              </p>
              <p className="mt-2 font-serif text-5xl tracking-tight text-ink sm:text-6xl">
                {site.maxSize.replace(" ft", "")}
                <span className="ml-2 text-2xl text-primary sm:text-3xl">ft</span>
              </p>
            </div>
            <p className="max-w-[13rem] text-right text-sm leading-6 text-muted">
              Smaller and customized dimensions available on request.
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:24px_24px]"
          />

          <div className="relative">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl tracking-tight text-ink">
                Available Size Options
              </h3>
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink/45 uppercase">
                Drawn to scale
              </p>
            </div>

            <ul className="mt-8 space-y-5">
              {sizeOptions.map((size, index) => {
                const max = index === sizeOptions.length - 1;
                return (
                  <li
                    key={`${size.width}x${size.length}`}
                    className="group grid grid-cols-[6.5rem_1fr] items-center gap-4 sm:grid-cols-[8rem_1fr] sm:gap-6"
                  >
                    <div>
                      <p className="font-serif text-lg text-ink sm:text-xl">
                        {size.width} × {size.length} ft
                      </p>
                      <p className="font-mono text-[11px] tracking-wide text-ink/45">
                        {size.width * size.length} sq ft
                      </p>
                    </div>
                    <div
                      className={cn(
                        "flex items-center justify-end rounded-md border-2 px-2 transition duration-300",
                        max
                          ? "border-primary bg-primary shadow-[0_12px_30px_-12px_rgb(35_123_233/0.7)]"
                          : "border-primary/50 bg-primary/10 group-hover:border-primary group-hover:bg-primary/20",
                      )}
                      style={{
                        width: `${(size.length / longest) * 100}%`,
                        height: `${size.width * 3}px`,
                      }}
                    >
                      {max ? (
                        <span className="font-mono text-[10px] tracking-wider text-white uppercase">
                          Max
                        </span>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 flex items-center gap-3 rounded-2xl border border-dashed border-primary/40 bg-white/70 px-5 py-4 text-sm text-primary">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-base leading-none text-white">
                +
              </span>
              Other customized sizes available on request
            </p>

            <div className="mt-6 space-y-1.5 text-xs leading-5 text-ink/55">
              <p>
                All dimensions are subject to design approval, structural
                requirements and transportation feasibility.
              </p>
              <p>{relocationNote}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
