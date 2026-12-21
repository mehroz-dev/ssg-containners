import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ArrowRight } from "@/components/icons";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/cn";
import { mainProducts } from "@/data/products";

/**
 * Home "Our Products": a two-row preview (3 × 2 on desktop, 2 × 2 on
 * tablets and phones); the full list of 12 is on /products.
 */
export function ProductsShowcase() {
  return (
    <section id="products" className="bg-surface py-24 sm:py-32">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="What we build"
            title="Our"
            accent="Products"
          />
          <Button href="/products" className="group shrink-0 self-start sm:self-auto">
            View All Products &amp; Services
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Button>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mainProducts.slice(0, 6).map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              className={cn(index >= 4 && "max-lg:hidden")}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
