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
};

/** The three photo slots each project will get. */
export const projectPhotoSlots = [
  "Front exterior view",
  "Side exterior view",
  "Interior view",
] as const;

export const projects: readonly Project[] = [
  {
    slug: "factory-office-container",
    title: "Factory Office Container",
    type: "Office",
    relatedProduct: "office-container",
  },
  {
    slug: "modern-cafe-container",
    title: "Modern Café Container",
    type: "Café",
    relatedProduct: "cafe-container",
  },
  {
    slug: "portable-commercial-shop",
    title: "Portable Commercial Shop",
    type: "Shop",
    relatedProduct: "commercial-shop-container",
  },
  {
    slug: "residential-living-container",
    title: "Residential Living Container",
    type: "Residential",
    relatedProduct: "residential-living-container",
  },
  {
    slug: "industrial-site-office",
    title: "Industrial Site Office",
    type: "Industrial",
    relatedProduct: "site-office-container",
  },
  {
    slug: "customized-container-project",
    title: "Customized Container Project",
    type: "Industrial",
    relatedProduct: "customized-industrial-container",
  },
];
