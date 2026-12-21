import { cn } from "@/lib/cn";

/**
 * Shared section header: mono eyebrow, serif title with an optional accent
 * phrase in brand blue, and a sans intro line.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: string;
  /** Phrase rendered in the accent colour after the title. */
  accent?: string;
  description?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase",
            dark ? "text-accent-soft" : "text-accent",
          )}
        >
          <span className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "mt-5 text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span className={dark ? "text-sky-400" : "text-primary"}>
              {accent}
            </span>
          </>
        ) : null}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-7 sm:text-lg sm:leading-8",
            dark ? "text-white/65" : "text-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
