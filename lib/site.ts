/** Year the company was established. Experience is always derived from it. */
const ESTABLISHED_YEAR = 2001;

export const GROUP_NAME = "Shahbaz Sons Group";

export const homeTitle =
  "Container Manufacturing in Pakistan · Portable Containers | SSG Containers";

export const site = {
  name: "SSG Containers Manufacturing",
  url: "https://ssgcontainers.shahbazsonsgroup.com",
  description:
    "Container manufacturer in Lahore: portable containers, office containers, containers for home and living room containers, custom built up to 12 × 40 ft.",
  email: "arainbilal596@gmail.com",
  phone: { display: "+92 325 5000879", href: "tel:+923255000879" },
  whatsapp: { href: "https://wa.me/923255000879" },
  factory: {
    address: "Near Motorway, Sherakot Bypass, Bund Road, Lahore, Pakistan",
    shortAddress: "Sherakot Bypass, Bund Road, Lahore, Pakistan",
    directionsHref: "https://maps.app.goo.gl/woBS6anfk389DYwz8",
    /** Coordinates the directions link resolves to, in an embeddable form. */
    mapEmbedSrc:
      "https://maps.google.com/maps?q=31.5416454,74.2654075&z=16&output=embed",
  },
  workforce: 54,
  maxSize: "12 × 40 ft",
  maxSizeLong: "12 ft × 40 ft",
  productLine:
    "Office Containers | Café Containers | Commercial Shops | Residential Containers | Customized Container Manufacturing",
};

/** Every "Request a Quote" button lands on the contact form. */
export const quoteHref = "/contact#quote-form";

export function quoteHrefFor(productSlug: string) {
  return `/contact?type=${productSlug}#quote-form`;
}

export const sisterBusinesses = [
  {
    name: GROUP_NAME,
    label: "Parent company",
    href: "https://shahbazsonsgroup.com",
    mark: "/brand/ssg-mark.png",
  },
  {
    name: "Imran Brothers",
    label: "Sister company",
    href: "https://imranbrothers.shahbazsonsgroup.com",
    mark: "/brand/imran-brothers-mark.png",
  },
] as const;

/** Menu shown in the header and the footer Explore column. */
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products & Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Company stats block on the About page. */
export function companyStats() {
  return [
    { label: "Established", value: String(ESTABLISHED_YEAR), count: false },
    {
      label: "Years of manufacturing experience",
      value: String(new Date().getFullYear() - ESTABLISHED_YEAR),
      count: true,
    },
    { label: "Employees", value: String(site.workforce), count: true },
    { label: "Maximum container size", value: site.maxSize, count: false },
  ];
}

/** Relocation is always conditional; this is the client's wording. */
export const relocationNote =
  "Our portable containers are designed for relocation when suitable transport, lifting equipment and site access are available.";

/** Standard footprints in feet (width × length); the last one is the maximum. */
export const sizeOptions = [
  { width: 8, length: 10 },
  { width: 8, length: 20 },
  { width: 10, length: 20 },
  { width: 10, length: 30 },
  { width: 12, length: 20 },
  { width: 12, length: 40 },
] as const;

/** Short labels for the quote form's size select. */
export const formSizeOptions = [
  ...sizeOptions.map((size) => `${size.width} × ${size.length} ft`),
  "Custom size",
];

export const customizationNote =
  "These are customization options available on request; not every unit includes every feature.";

export const customizationGroups = [
  {
    id: "structural",
    title: "Structural & Exterior Options",
    options: [
      "Fabricated steel structure",
      "Exterior cladding options",
      "Customized doors and windows",
      "Weather-resistant exterior finishing",
      "Customized paint and color schemes",
      "Company logo and business branding",
    ],
  },
  {
    id: "interior",
    title: "Interior Options",
    options: [
      "Insulated wall and ceiling panels",
      "Interior wall finishing",
      "PVC, vinyl or other suitable flooring options",
      "False ceiling options",
      "Customized partitions and room layouts",
      "Shelving, counters and storage cabinets",
    ],
  },
  {
    id: "electrical",
    title: "Electrical & Utility Options",
    options: [
      "Electrical wiring and lighting",
      "Switches and power sockets",
      "Air-conditioning provision",
      "Plumbing and water supply options",
      "Bathroom and washroom fittings where required",
      "Customized service connections",
    ],
  },
  {
    id: "commercial",
    title: "Commercial & Café Options",
    options: [
      "Serving windows",
      "Customer counters",
      "Commercial shop front",
      "Café interior layout",
      "Kitchen work areas",
      "Branding and signage provision",
    ],
  },
  {
    id: "residential",
    title: "Residential Options",
    options: [
      "Bedroom and living room layouts",
      "Insulation and ventilation",
      "Door and window arrangements",
      "Electrical and lighting setup",
      "Optional bathroom and kitchenette",
    ],
  },
] as const;

export type CustomizationGroupId = (typeof customizationGroups)[number]["id"];

export const whyChoose = [
  {
    title: "Customized Manufacturing",
    description:
      "We manufacture containers according to your required size, layout, application and finishing preferences.",
  },
  {
    title: "Portable & Relocatable Design",
    description:
      "Our container solutions are designed for convenient transportation and relocation, subject to suitable transport and site conditions.",
  },
  {
    title: "Multiple Applications",
    description:
      "From office cabins and commercial shops to café containers and residential living units, we provide solutions for different business and living requirements.",
  },
  {
    title: "Flexible Size Options",
    description:
      "We manufacture smaller container units as well as larger units up to 12 × 40 ft.",
  },
  {
    title: "Practical Design",
    description:
      "Every project is planned around the customer's intended use, available space and required features.",
  },
  {
    title: "Manufacturing & Fit-Out",
    description:
      "We provide container fabrication and customized fit-out options according to the approved project specifications.",
  },
  {
    title: "Project-Based Quotation",
    description:
      "Our quotations are prepared according to container size, quantity, material specifications, interior finishing and delivery requirements.",
  },
] as const;

export const processSteps = [
  {
    title: "Share Your Requirement",
    description:
      "Tell us the container type, required size, intended use, quantity and delivery location.",
  },
  {
    title: "Design & Planning",
    description:
      "We discuss the layout, doors, windows, partitions, electrical work and finishing options.",
  },
  {
    title: "Quotation & Approval",
    description:
      "We provide a project quotation based on the approved specifications and requirements.",
  },
  {
    title: "Manufacturing & Fabrication",
    description:
      "Our team fabricates the container structure and carries out the agreed finishing and fit-out work.",
  },
  {
    title: "Inspection & Quality Check",
    description:
      "The completed container is checked against the approved project specifications before dispatch.",
  },
  {
    title: "Delivery & Placement",
    description:
      "We coordinate transportation and placement at the customer's site, subject to access, lifting and transport arrangements.",
  },
] as const;

/** About page values; each line reuses the "Why Choose" copy. */
export const coreValues = [
  { title: "Customized Manufacturing", description: whyChoose[0].description },
  { title: "Practical Design", description: whyChoose[4].description },
  { title: "Quality Fabrication", description: whyChoose[5].description },
  { title: "Flexible Size Options", description: whyChoose[3].description },
  { title: "Project-Based Quotation", description: whyChoose[6].description },
  { title: "Customer-Focused Planning", description: whyChoose[2].description },
] as const;

export const faqs = [
  {
    question: "What is the maximum container size you manufacture?",
    answer:
      "Our maximum container size is 12 ft × 40 ft. We can also manufacture smaller sizes and customized dimensions according to customer requirements.",
  },
  {
    question: "Can you manufacture a container according to my own design?",
    answer:
      "Yes. Customers can share their drawings, reference images or layout requirements. We can discuss the design and manufacture the container according to the approved specifications.",
  },
  {
    question: "Are your containers movable?",
    answer:
      "Our containers are designed as portable or relocatable units. Relocation depends on suitable transport, lifting equipment, site access and applicable transportation requirements.",
  },
  {
    question: "Can I use a container as an office?",
    answer:
      "Yes. Office containers can be customized for factories, construction sites, project offices, commercial operations and other workplace requirements.",
  },
  {
    question: "Do you manufacture café and shop containers?",
    answer:
      "Yes. We manufacture customized café containers, commercial shop containers, retail units and other business spaces according to the required layout.",
  },
  {
    question: "Can a container be used for residential purposes?",
    answer:
      "Yes. Residential containers can be customized as living rooms, accommodation units and modular living spaces with suitable insulation, ventilation and interior finishing.",
  },
  {
    question: "Can I get a living room container for my home?",
    answer:
      "Yes. We manufacture containers for home use, including living room containers and extra rooms, built to your size and layout with suitable insulation, ventilation and interior finishing.",
  },
  {
    question: "Do you provide air conditioning?",
    answer:
      "Air-conditioning provision or installation can be discussed according to the project specification.",
  },
  {
    question: "Do you deliver containers outside Lahore?",
    answer:
      "Delivery arrangements can be discussed for customers in other cities. Transportation cost and feasibility depend on container dimensions, destination and site access.",
  },
  {
    question: "How much does a container cost?",
    answer:
      "The price depends on the size, structure, materials, insulation, interior finishing, electrical work, quantity and delivery location. Contact us for a customized quotation.",
  },
  {
    question: "How can I get a quotation?",
    answer:
      "Call or WhatsApp us, or submit the Request a Quote form with your container size, intended use, quantity and delivery location.",
  },
] as const;
