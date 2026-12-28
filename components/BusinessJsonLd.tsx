import { site } from "@/lib/site";

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: site.url,
  description: site.description,
  image: `${site.url}/opengraph-image.jpg`,
  telephone: site.phone.display,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Motorway, Sherakot Bypass, Bund Road",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  geo: { "@type": "GeoCoordinates", latitude: 31.5416454, longitude: 74.2654075 },
  hasMap: site.factory.directionsHref,
  areaServed: "PK",
};

export function BusinessJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
    />
  );
}
