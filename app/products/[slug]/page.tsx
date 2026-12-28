import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/ProductDetail";
import { getProduct, productHref, products } from "@/data/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  return {
    title: {
      absolute: product.seo
        ? `${product.seo.title} | SSG Containers`
        : `${product.name} Manufacturer in Lahore · SSG Containers Manufacturing`,
    },
    description:
      product.seo?.description ??
      `${product.shortDescription} Sizes up to 12 × 40 ft, customized in Lahore.`,
    alternates: { canonical: productHref(product) },
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return <ProductDetail product={product} />;
}
