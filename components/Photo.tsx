import Image from "next/image";
import type { Photo as PhotoData } from "@/data/photos";
import { cn } from "@/lib/cn";

/** A photo that fills its box (cropped unless `contain`); the box's shape comes from `className`. */
export function Photo({
  photo,
  sizes,
  eager = false,
  className,
}: {
  photo: PhotoData;
  /** How wide the box renders, so Next picks the right file size. */
  sizes: string;
  /** For the photo visible on first load. */
  eager?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-neutral-100", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className={photo.contain ? "object-contain" : "object-cover"}
      />
    </div>
  );
}
