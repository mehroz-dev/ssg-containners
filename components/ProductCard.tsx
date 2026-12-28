import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { Photo } from "@/components/Photo";
import { cn } from "@/lib/cn";
import { productHref, type Product } from "@/data/products";
import { quoteHrefFor, site } from "@/lib/site";

/**
 * Product card. The compact version (Home) shows "View Details" only; the
 * full version (Products page) adds the size line and a quote button.
 */
export function ProductCard({
  product,
  full = false,
  className,
}: {
  product: Product;
  full?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card p-3 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_50px_-28px_rgb(35_123_233/0.45)]",
        className,
      )}
    >
      {product.photos ? (
        <Photo
          photo={product.photos[0]}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3] rounded-[1.25rem]"
        />
      ) : (
        <MediaPlaceholder className="aspect-[4/3] rounded-[1.25rem]" />
      )}
      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <h3 className="text-2xl tracking-tight text-ink">
          <Link href={productHref(product)} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted">
          {product.shortDescription}
        </p>
        {full ? (
          <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-ink/60 uppercase">
            Sizes: up to {site.maxSize}
          </p>
        ) : null}
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
          <Link
            href={productHref(product)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:text-primary-hover"
          >
            View Details
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
          {full ? (
            <Link
              href={quoteHrefFor(product.slug)}
              className="inline-flex items-center rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-ink transition hover:border-accent hover:text-accent"
            >
              Request a Quote
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
