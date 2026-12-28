import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: {
    absolute:
      "Portable Containers: Office, Home, Café & Shop · SSG Containers",
  },
  description:
    "Portable office containers, containers for home, living room, café, shop, washroom, kitchen, storage and classroom containers, made in Lahore.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Products & Services" }]}
        title="Products"
        highlight="& Services"
        description="Portable container solutions for work, business and living, manufactured to your size, layout and finishing requirements."
      />

      <section id="all-products" className="bg-background py-24 sm:py-32">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} full />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
