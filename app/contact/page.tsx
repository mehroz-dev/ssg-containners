import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { ArrowRight, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { getProduct } from "@/data/products";
import { GROUP_NAME, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Contact SSG Containers Manufacturing · Request a Quote",
  },
  description:
    "Request a quote for a custom office, café, shop or residential container. Call or WhatsApp +92 325 5000879. Factory: Sherakot Bypass, Bund Road, Lahore.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: PageProps<"/contact">) {
  const { type } = await searchParams;
  const slug = typeof type === "string" ? type : undefined;
  const defaultType = slug && getProduct(slug) ? slug : undefined;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Contact Us" }]}
        title="Let's Build"
        highlight="Your Container"
        description="Have an idea for an office, café, commercial shop or residential container? Contact SSG Containers Manufacturing and share your requirements. Our team will discuss the suitable container size, layout, customization options and quotation for your project."
      />

      <section className="bg-background py-20 sm:py-28">
        <Container className="grid items-start gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-accent uppercase">
              <span className="h-px w-8 bg-current" />
              Get in touch
            </p>

            <ul className="mt-8 space-y-3">
              <li className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={site.phone.href}
                    className="mt-1 block text-ink transition hover:text-primary"
                  >
                    {site.phone.display}
                  </a>
                </div>
              </li>
              <li className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <MailIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-1 block break-all text-ink transition hover:text-primary"
                  >
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <PinIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">
                    Factory
                  </p>
                  <p className="mt-1 text-ink">{site.factory.address}</p>
                  <a
                    href={site.factory.directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:text-primary-hover"
                  >
                    Get directions
                    <ArrowRight className="h-3.5 w-3.5 -rotate-45" />
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-6 overflow-hidden rounded-2xl border border-line">
              <iframe
                title={`Map: ${site.name} factory`}
                src={site.factory.mapEmbedSrc}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <p className="mt-8 text-base leading-7 text-ink">
              We look forward to helping you create a practical and customized
              container solution.
            </p>
            <p className="mt-2 font-mono text-xs tracking-[0.14em] text-ink/55 uppercase">
              {site.name} — A {GROUP_NAME} company
            </p>
          </div>

          <ContactForm key={defaultType ?? "none"} defaultType={defaultType} />
        </Container>
      </section>
    </>
  );
}
