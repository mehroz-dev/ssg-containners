import Image from "next/image";
import { Container } from "@/components/Container";
import { ArrowRight } from "@/components/icons";
import { sisterBusinesses } from "@/lib/site";

/** Places SSG Containers Manufacturing inside the Shahbaz Sons Group family. */
export function GroupBanner() {
  return (
    <section className="bg-surface py-24 sm:py-32">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-linear-to-br from-white via-[#f3f7ff] to-[#e8f0ff] p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden
            className="absolute -top-24 -right-24 -z-10 h-80 w-80 rounded-full bg-primary/20 blur-[100px]"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 left-1/3 -z-10 h-64 w-64 rounded-full bg-orange-300/30 blur-[100px]"
          />

          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-accent uppercase">
                <span className="h-px w-8 bg-current" />
                Part of the group
              </p>
              <h2 className="mt-5 text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
                Backed by the{" "}
                <span className="text-primary">Shahbaz Sons Group.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                SSG Containers Manufacturing operates alongside Imran Brothers Bus
                Body Makers, the group&apos;s bus body manufacturer.
              </p>
            </div>

            <ul className="grid gap-3">
              {sisterBusinesses.map((business) => (
                <li key={business.name}>
                  <a
                    href={business.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/80 bg-white/70 p-5 shadow-[0_1px_2px_rgb(15_23_42/0.04)] backdrop-blur transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_16px_40px_-24px_rgb(35_123_233/0.5)]"
                  >
                    <span className="flex h-12 w-16 shrink-0 items-center justify-center">
                      <Image
                        src={business.mark}
                        alt=""
                        width={64}
                        height={64}
                        unoptimized
                        className="h-10 w-auto max-w-full object-contain"
                      />
                    </span>
                    <span className="flex-1">
                      <span className="block font-mono text-[11px] tracking-wide text-ink/50 uppercase">
                        {business.label}
                      </span>
                      <span className="block font-serif text-xl text-ink">
                        {business.name}
                      </span>
                    </span>
                    <ArrowRight className="h-5 w-5 -rotate-45 text-ink/40 transition group-hover:text-primary" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
