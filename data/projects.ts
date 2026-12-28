import { photos, type Photo } from "@/data/photos";

type ProjectType = "Office" | "Café" | "Shop" | "Residential" | "Industrial";

/**
 * Portfolio projects. Only `title`, `type` and `relatedProduct` are known so
 * far; every other field stays empty until the client sends it, and the UI
 * hides empty fields. Never fill `customer` with an invented name.
 */
export type Project = {
  slug: string;
  title: string;
  /** Shown as a tag on the project card. */
  type: ProjectType;
  /** Product slug used by "Request a Similar Container". */
  relatedProduct: string;
  /** Customer or project name (client has permission to show names). */
  customer?: string;
  containerSize?: string;
  containerType?: string;
  features?: readonly string[];
  location?: string;
  photo?: Photo;
};

/** Gallery slots shown on a product page that has no photos yet. */
export const projectPhotoSlots = [
  "Front exterior view",
  "Side exterior view",
  "Interior view",
] as const;

export const projects: readonly Project[] = [
  {
    slug: "factory-office-container",
    photo: photos.executiveOffice,
    title: "Factory Office Container",
    type: "Office",
    relatedProduct: "office-container",
  },
  {
    slug: "modern-cafe-container",
    photo: photos.cafeGlassFront,
    title: "Modern Café Container",
    type: "Café",
    relatedProduct: "cafe-container",
  },
  {
    slug: "portable-commercial-shop",
    photo: photos.shopContainerExterior,
    title: "Portable Commercial Shop",
    type: "Shop",
    relatedProduct: "commercial-shop-container",
  },
  {
    slug: "residential-living-container",
    photo: photos.aFrameExterior,
    title: "Residential Living Container",
    type: "Residential",
    relatedProduct: "residential-living-container",
  },
  {
    slug: "industrial-site-office",
    photo: photos.siteOffice,
    title: "Industrial Site Office",
    type: "Industrial",
    relatedProduct: "site-office-container",
  },
  {
    slug: "customized-container-project",
    photo: photos.industrialContainer,
    title: "Customized Container Project",
    type: "Industrial",
    relatedProduct: "customized-industrial-container",
  },
];
