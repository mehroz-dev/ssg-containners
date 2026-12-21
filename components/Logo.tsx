import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

// Same logo, two wordmark colours: navy for the light header, white for the
// navy footer. Sizes are the rendered CSS pixels of the 345×200 source.
const variants = {
  header: {
    src: "/brand/ssg-containers-dark.png",
    width: 83,
    height: 48,
    className: "h-12",
  },
  footer: {
    src: "/brand/ssg-containers-light.png",
    width: 138,
    height: 80,
    className: "h-20",
  },
} as const;

export function Logo({ size = "header" }: { size?: keyof typeof variants }) {
  const variant = variants[size];

  return (
    <Link
      href="/"
      className="inline-flex shrink-0 leading-none"
      aria-label={`${site.name} · Home`}
    >
      <Image
        src={variant.src}
        alt={site.name}
        width={variant.width}
        height={variant.height}
        loading={size === "header" ? "eager" : "lazy"}
        className={cn("w-auto object-contain", variant.className)}
      />
    </Link>
  );
}
