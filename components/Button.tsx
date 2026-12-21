import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline-dark";

const styles: Record<Variant, string> = {
  primary:
    "bg-primary text-white shadow-[0_8px_24px_-8px_rgb(35_123_233/0.6)] hover:bg-primary-hover",
  "outline-dark": "border border-line-strong text-ink hover:bg-surface",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition",
        styles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
