import { cn } from "@/lib/cn";

/** Small mono label with a rule, shown above section titles. */
export function Eyebrow({
  children,
  className = "text-accent",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase",
        className,
      )}
    >
      <span className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}
