import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { ArrowRight } from "@/components/icons";
import { Photo } from "@/components/Photo";
import { photos } from "@/data/photos";
import { GROUP_NAME, quoteHref, site } from "@/lib/site";

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-surface lg:min-h-[max(100svh,48rem)]">
      <HeroBackdrop />

      <Container className="grid flex-1 items-center gap-12 pt-32 pb-20 sm:pt-36 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-[calc(4.5rem+3rem)] lg:pb-20">
        <div className="animate-hero-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white/70 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-ink/80 uppercase shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {site.name}
          </span>

          <h1 className="mt-5 font-serif text-5xl leading-[1.04] font-medium tracking-[-0.02em] text-ink sm:text-6xl lg:text-7xl">
            <span className="block whitespace-nowrap">Smart Spaces.</span>{" "}
            <span className="block whitespace-nowrap bg-linear-to-r from-primary to-accent-soft bg-clip-text text-transparent">
              Built to Move.
            </span>
          </h1>

          <div className="mt-5 max-w-xl space-y-3 text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:text-[1.0625rem] lg:leading-7 2xl:max-w-2xl">
            <p>
              SSG Containers Manufacturing designs and manufactures high-quality
              portable container solutions for commercial, industrial and
              residential applications.
            </p>
            <p>
              From modern office containers and café containers to commercial
              shops and comfortable residential living units, we create
              customized spaces that are practical, durable and designed around
              your requirements.
            </p>
          </div>

          <p className="mt-5 max-w-xl border-l-2 border-accent pl-4 text-sm leading-6 text-ink sm:text-base">
            <strong className="font-semibold">
              Maximum standard container size: {site.maxSize}
            </strong>
            <br />
            <span className="text-muted">
              Smaller sizes and customized layouts are also available.
            </span>
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={quoteHref} className="group">
              Request a Quote
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Button>
            <Button href="/products" variant="outline-dark" className="bg-white/70">
              Explore Our Products
            </Button>
          </div>
          <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">
            A {GROUP_NAME} company
          </p>
        </div>

        <div
          className="animate-hero-rise relative"
          style={{ animationDelay: "120ms" }}
        >
          <div
            aria-hidden
            className="animate-drift-c absolute -inset-6 -z-10 rounded-[3rem] bg-conic-[from_140deg] from-primary/50 via-red-300/50 via-40% to-rose-300/50 opacity-60 blur-3xl"
          />
          <Photo
            photo={photos.cafeGlassFront}
            sizes="(min-width: 1024px) 46vw, 100vw"
            eager
            className="aspect-[4/3] w-full rounded-[2rem] shadow-[0_30px_80px_-30px_rgb(15_23_42/0.35)] lg:aspect-[5/4]"
          />

        </div>
      </Container>

    </section>
  );
}
