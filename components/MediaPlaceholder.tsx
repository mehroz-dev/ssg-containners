import { ContainerIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

/**
 * Stand-in for every photo spot until the client's own photos are ready:
 * a neutral grey box with a container icon and a short label.
 */
export function MediaPlaceholder({
  caption,
  className,
}: {
  /** Optional slot name, e.g. "Front exterior view". */
  caption?: string;
  className?: string;
}) {
  const label = "Photo coming soon";

  return (
    <div
      role="img"
      aria-label={caption ? `${caption}: ${label}` : label}
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-line bg-neutral-100 p-4 text-center text-neutral-400",
        className,
      )}
    >
      <ContainerIcon className="h-10 w-10" />
      {caption ? (
        <span className="font-mono text-[11px] tracking-[0.18em] text-neutral-500 uppercase">
          {caption}
        </span>
      ) : null}
      <span className="text-sm text-neutral-500">{label}</span>
    </div>
  );
}
