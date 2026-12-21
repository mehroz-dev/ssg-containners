import { customizationGroups, type CustomizationGroupId } from "@/lib/site";

export type Product = {
  slug: string;
  group: "main" | "additional";
  name: string;
  shortDescription: string;
  /** Which "Customize Your Container" groups the detail page shows. */
  customizationGroups: readonly CustomizationGroupId[];
  /** SEO keyword, used once on the detail page. */
  keyword: string;
};

const core = ["structural", "interior", "electrical"] as const;
const allGroups = customizationGroups.map((group) => group.id);

export const products: readonly Product[] = [
  {
    slug: "office-container",
    group: "main",
    name: "Office Container",
    shortDescription:
      "Portable office containers for factories, construction sites, project offices and commercial operations.",
    customizationGroups: core,
    keyword: "office container Pakistan",
  },
  {
    slug: "cafe-container",
    group: "main",
    name: "Café Container",
    shortDescription:
      "Customized café containers with serving windows, counters and café interior layouts.",
    customizationGroups: [...core, "commercial"],
    keyword: "café container Pakistan",
  },
  {
    slug: "commercial-shop-container",
    group: "main",
    name: "Commercial Shop Container",
    shortDescription:
      "Portable shop and retail containers with a commercial shop front and branding.",
    customizationGroups: [...core, "commercial"],
    keyword: "container shop Pakistan",
  },
  {
    slug: "residential-living-container",
    group: "main",
    name: "Residential Living Container",
    shortDescription:
      "Residential container rooms and living units with insulation, ventilation and interior finishing.",
    customizationGroups: [...core, "residential"],
    keyword: "residential container Pakistan",
  },
  {
    slug: "factory-accommodation-container",
    group: "main",
    name: "Factory Accommodation Container",
    shortDescription:
      "Accommodation units for factory and project staff, built to the required layout.",
    customizationGroups: [...core, "residential"],
    keyword: "accommodation container Pakistan",
  },
  {
    slug: "site-office-container",
    group: "main",
    name: "Site Office Container",
    shortDescription:
      "Industrial and construction site offices designed for project operations.",
    customizationGroups: core,
    keyword: "site office container Lahore",
  },
  {
    slug: "washroom-container",
    group: "additional",
    name: "Washroom & Bathroom Container",
    shortDescription:
      "Portable washroom and bathroom containers with plumbing and fittings.",
    customizationGroups: core,
    keyword: "portable washroom container Pakistan",
  },
  {
    slug: "container-kitchen",
    group: "additional",
    name: "Container Kitchen",
    shortDescription:
      "Container kitchens and food preparation units with kitchen work areas.",
    customizationGroups: [...core, "commercial"],
    keyword: "container kitchen Pakistan",
  },
  {
    slug: "storage-container",
    group: "additional",
    name: "Storage Container",
    shortDescription:
      "Container stores and storage units with shelving and secure doors.",
    customizationGroups: ["structural", "interior"],
    keyword: "storage container Lahore",
  },
  {
    slug: "container-classroom",
    group: "additional",
    name: "Container Classroom",
    shortDescription:
      "Container classrooms and training rooms for schools, sites and institutions.",
    customizationGroups: core,
    keyword: "container classroom Pakistan",
  },
  {
    slug: "multi-unit-modular-building",
    group: "additional",
    name: "Multi-Unit Modular Building",
    shortDescription:
      "Multi-unit modular container buildings planned around the required layout.",
    customizationGroups: [...core, "residential"],
    keyword: "modular container building Pakistan",
  },
  {
    slug: "customized-industrial-container",
    group: "additional",
    name: "Customized Industrial Container",
    shortDescription:
      "Customized industrial and project containers built to the approved specification.",
    customizationGroups: allGroups,
    keyword: "custom container manufacturing Lahore",
  },
];

export const mainProducts = products.filter((p) => p.group === "main");

export function productHref(product: Pick<Product, "slug">) {
  return `/products/${product.slug}`;
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

/** Detail-page intro: the short description plus where it is made. */
export function productIntro(product: Product) {
  return `${product.shortDescription} Manufactured by SSG Containers Manufacturing in Lahore.`;
}
