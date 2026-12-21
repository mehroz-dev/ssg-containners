import Link from "next/link";
import { Fragment } from "react";
import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";

type Crumb = { label: string; href?: string };

/**
 * Compact hero for inner pages: same aurora backdrop as the home hero,
 * with a breadcrumb trail, centred title, and intro.
 */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  highlight,
  description,
  children,
}: {
  /** Trail after "Home"; the last crumb is the current page. */
  crumbs: readonly Crumb[];
  /** Small line above the title. */
  eyebrow?: string;
  title: string;
  /** Trailing phrase rendered in the accent gradient after the title. */
  highlight?: string;
  description?: string;
  children?: React.ReactNode;
}) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];

  return (
    <section className="relative isolate overflow-hidden bg-surface">
      <HeroBackdrop />

      <Container className="animate-hero-rise pt-36 pb-20 text-center sm:pt-44 sm:pb-28">
        <nav aria-label="Breadcrumb">
          <ol className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-neutral-200/80 bg-white/70 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-ink/60 uppercase shadow-sm backdrop-blur">
            {trail.map((crumb, index) => {
              const last = index === trail.length - 1;
              return (
                <Fragment key={crumb.label}>
                  {index > 0 ? (
                    <li aria-hidden className="text-ink/30">
                      ›
                    </li>
                  ) : null}
                  <li>
                    {last || !crumb.href ? (
                      <span
                        aria-current={last ? "page" : undefined}
                        className="flex items-center gap-2 text-ink"
                      >
                        {last ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        ) : null}
                        {crumb.label}
                      </span>
                    ) : (
                      <Link href={crumb.href} className="transition hover:text-ink">
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                </Fragment>
              );
            })}
          </ol>
        </nav>

        {eyebrow ? (
          <p className="mt-6 font-mono text-xs tracking-[0.18em] text-accent uppercase">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="mx-auto mt-6 max-w-5xl font-serif text-5xl leading-[1.04] font-medium tracking-[-0.02em] text-ink sm:text-6xl lg:text-7xl">
          {title}
          {highlight ? (
            <>
              {" "}
              <span className="bg-linear-to-r from-primary to-sky-500 bg-clip-text text-transparent">
                {highlight}
              </span>
            </>
          ) : null}
        </h1>

        {description ? (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {description}
          </p>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
