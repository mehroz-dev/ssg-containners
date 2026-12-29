import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ArrowRight } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  navLinks,
  quoteHref,
  site,
  sisterBusinesses,
} from "@/lib/site";

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] tracking-[0.22em] text-accent-soft uppercase">
      {children}
    </p>
  );
}

/** Closing call to action, shared by every page (it sits on top of the footer). */
function FinalCta() {
  return (
    <Container className="pt-20 pb-16 text-center sm:pt-28 sm:pb-20">
      <h2 className="mx-auto max-w-4xl text-4xl leading-[1.06] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
        Let&apos;s Build{" "}
        <span className="bg-linear-to-r from-primary via-accent-soft to-accent-soft bg-clip-text text-transparent">
          Your Container
        </span>
      </h2>
      <p className="mx-auto mt-6 max-w-2xl text-sm leading-6 text-white/70 sm:text-base sm:leading-7">
        Have an idea for an office, café, commercial shop or residential
        container? Contact SSG Containers Manufacturing and share your
        requirements. Our team will discuss the suitable container size, layout,
        customization options and quotation for your project.
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Button href={quoteHref} className="group py-3.5">
          Request a Quote
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Button>
        <WhatsAppButton className="py-3.5" />
      </div>
    </Container>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden rounded-t-[2rem] bg-navy text-white sm:rounded-t-[2.5rem]">
      {/* Glow rising from the bottom, in the logo's red */}
      <div
        aria-hidden
        className="absolute bottom-[-18rem] left-1/2 -z-10 h-[34rem] w-[70rem] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute bottom-[-12rem] left-[58%] -z-10 h-[22rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[110px]"
      />

      {/* Outlined wordmark watermark */}
      <p
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[-0.18em] -z-10 text-center font-serif text-[12.5vw] leading-none whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_rgb(238_63_36/0.35)]"
      >
        SSG Containers
      </p>

      <FinalCta />

      {/* Link columns */}
      <Container>
        <div className="grid gap-12 border-t border-white/10 pt-14 pb-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr] lg:gap-10">
          <div>
            <Logo size="footer" />
            <p className="mt-6 font-mono text-xs tracking-[0.2em] text-white uppercase">
              {site.name}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">
              {site.productLine}
            </p>
          </div>

          <div>
            <ColumnHeading>Explore</ColumnHeading>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>The Group</ColumnHeading>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              {sisterBusinesses.map((business) => (
                <li key={business.name}>
                  <a
                    href={business.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    {business.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>Get in Touch</ColumnHeading>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>
                Phone / WhatsApp:{" "}
                <a href={site.phone.href} className="text-white transition hover:underline">
                  {site.phone.display}
                </a>
              </li>
              <li>
                Email:{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-white transition hover:underline"
                >
                  {site.email}
                </a>
              </li>
              <li>Factory: {site.factory.shortAddress}</li>
              <li>
                <a
                  href={site.factory.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-medium text-accent-soft transition hover:text-white"
                >
                  Get directions
                  <ArrowRight className="h-3.5 w-3.5 -rotate-45" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center gap-5 border-t border-white/10 py-7 text-center text-xs text-white/55 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:text-left">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <a
            href="https://studio.mojjisbymehroz.com/"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-3 transition hover:text-white"
          >
            Powered by
            <Image
              src="/brand/mojjis-studio.png"
              alt="Mojji's Studio"
              width={119}
              height={28}
              className="h-7 w-auto"
            />
          </a>
          <a
            href="#top"
            className="group inline-flex items-center gap-3 text-sm font-medium text-white/80 transition hover:text-white lg:justify-self-end"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary shadow-[0_8px_24px_-6px_rgb(238_63_36/0.8)] transition group-hover:-translate-y-0.5">
              <ArrowRight className="h-4 w-4 -rotate-90" />
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
