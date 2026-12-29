import Link from "next/link";
import { ArrowRight, CheckIcon, CustomizationIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import {
  customizationGroups,
  quoteHref,
  type CustomizationGroupId,
} from "@/lib/site";

/**
 * Every customization group as an open card (nothing hidden behind tabs),
 * followed by a quote card. Spans are set so the last row is always full.
 */
export function CustomizationOptions({
  groups,
}: {
  groups?: readonly CustomizationGroupId[];
}) {
  const visible = groups
    ? customizationGroups.filter((group) => groups.includes(group.id))
    : customizationGroups;
  const total = visible.length + 1;

  const span = (index: number) =>
    cn(
      "lg:col-span-2",
      total % 2 === 1 && index === total - 1 && "sm:col-span-2",
      total % 3 === 1 && index === total - 1 && "lg:col-span-6",
      total % 3 === 2 && index >= total - 2 && "lg:col-span-3",
    );

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {visible.map((group, index) => (
        <article
          key={group.id}
          className={cn(
            "group flex flex-col rounded-[1.75rem] border border-line bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_50px_-28px_rgb(238_63_36/0.45)] sm:p-8",
            span(index),
          )}
        >
          <div className="flex items-center justify-between">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
              <CustomizationIcon group={group.id} />
            </span>
            <span className="font-mono text-xs text-ink/35">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h3 className="mt-7 text-2xl tracking-tight text-ink">
            {group.title}
          </h3>
          <ul className="mt-5 divide-y divide-line border-t border-line">
            {group.options.map((option) => (
              <li
                key={option}
                className="flex items-start gap-3 py-3 text-sm leading-6 text-ink/80"
              >
                <CheckIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-primary" />
                {option}
              </li>
            ))}
          </ul>
        </article>
      ))}

      <article
        className={cn(
          "relative flex flex-col justify-between gap-8 overflow-hidden rounded-[1.75rem] bg-linear-to-br from-primary to-accent-soft p-7 text-white sm:p-8",
          span(total - 1),
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full border border-white/20"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-6 -right-6 h-28 w-28 rounded-full border border-white/20"
        />
        <div className="relative">
          <p className="font-mono text-[11px] tracking-[0.18em] text-white/70 uppercase">
            Your design
          </p>
          <h3 className="mt-4 text-2xl tracking-tight sm:text-3xl">
            Have a specific layout in mind?
          </h3>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/80">
            Share your drawings, reference images or requirements and we will
            plan the container with you.
          </p>
        </div>
        <Link
          href={quoteHref}
          className="group/cta relative inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition hover:bg-neutral-100"
        >
          Request a Quote
          <ArrowRight className="h-4 w-4 transition group-hover/cta:translate-x-0.5" />
        </Link>
      </article>
    </div>
  );
}
