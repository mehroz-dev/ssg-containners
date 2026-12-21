import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

// Same logo, two wordmark colours: navy for the light header, white for the
// navy footer. Both are 345×200 and served as-is (they are already small).
const variants = {
  header: { src: "/brand/ssg-containers-dark.png", className: "h-12" },
  footer: { src: "/brand/ssg-containers-light.png", className: "h-20" },
} as const;

export function Logo({
  className,
  size = "header",
}: {
  className?: string;
  size?: "header" | "footer";
}) {
  const variant = variants[size];

  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 leading-none", className)}
      aria-label={`${site.name} · Home`}
    >
      <Image
        src={variant.src}
        alt={site.name}
        width={345}
        height={200}
        unoptimized
        priority={size === "header"}
        className={cn("w-auto object-contain", variant.className)}
      />
    </Link>
  );
}
