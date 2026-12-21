import { Container } from "@/components/Container";
import { ValueIcon } from "@/components/icons";
import { SectionHeading } from "@/components/SectionHeading";
import { whyChoose } from "@/lib/site";

export function WhyChoose() {
  return (
    <section id="why-us" className="bg-background py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why us"
          title="Why Choose"
          accent="SSG Containers Manufacturing?"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item, index) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-line bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_50px_-28px_rgb(35_123_233/0.45)] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-linear-to-br from-primary/10 to-accent/10 text-primary transition group-hover:from-primary group-hover:to-sky-500 group-hover:text-white">
                  <ValueIcon index={index % 6} className="h-6 w-6" />
                </span>
                <span className="font-mono text-xs text-ink/35">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-7 text-2xl tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
