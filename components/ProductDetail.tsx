import { Container } from "@/components/Container";
import { CustomizationOptions } from "@/components/CustomizationOptions";
import { CustomizationNote } from "@/components/CustomizeContainer";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { productIntro, type Product } from "@/data/products";
import { projectPhotoSlots, projects } from "@/data/projects";
import { cn } from "@/lib/cn";
import { site, sizeOptions } from "@/lib/site";

export function ProductDetail({ product }: { product: Product }) {
  const specs = [
    { field: "Container type", value: product.name },
    {
      field: "Available sizes",
      value: `${sizeOptions
        .map((size) => `${size.width} × ${size.length}`)
        .join(", ")} ft, or custom size`,
    },
    { field: "Maximum size", value: site.maxSizeLong },
    { field: "Layout", value: "Customized to the approved design" },
    {
      field: "Finishing",
      value: "According to the approved project specifications",
    },
    { field: "Delivery", value: "Subject to transport, lifting and site access" },
    { field: "Price", value: "Project-based quotation" },
  ];
  const related = projects.filter(
    (project) => project.relatedProduct === product.slug,
  );

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Products & Services", href: "/products" },
          { label: product.name },
        ]}
        eyebrow={product.keyword}
        title={product.name}
        description={productIntro(product)}
      />

      {/* Gallery */}
      <section aria-label={`${product.name} photos`} className="bg-background pt-20 sm:pt-28">
        <Container
          className={cn(
            "grid gap-4",
            product.photos?.length === 1 && "max-w-4xl",
            product.photos?.length === 2 && "md:grid-cols-2",
            (!product.photos || product.photos.length > 2) && "md:grid-cols-3",
          )}
        >
          {product.photos
            ? product.photos.map((photo) => (
                <Photo
                  key={photo.alt}
                  photo={photo}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="aspect-[4/3] rounded-[1.75rem]"
                />
              ))
            : projectPhotoSlots.map((slot) => (
                <MediaPlaceholder
                  key={slot}
                  caption={slot}
                  className="aspect-[4/3]"
                />
              ))}
        </Container>
      </section>

      {/* Specification */}
      <section className="bg-background py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <SectionHeading
            eyebrow="Specification"
            title="Product"
            accent="details"
          />
          <div className="overflow-hidden rounded-[1.75rem] border border-line">
            <table className="w-full text-left text-sm sm:text-base">
              <tbody className="divide-y divide-line">
                {specs.map((spec) => (
                  <tr key={spec.field} className="bg-card even:bg-surface">
                    <th
                      scope="row"
                      className="w-2/5 px-5 py-4 align-top font-medium text-ink sm:px-6"
                    >
                      {spec.field}
                    </th>
                    <td className="px-5 py-4 text-muted sm:px-6">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Customization */}
      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Customization"
              title="Customization"
              accent="options"
            />
            <CustomizationNote>
              Options available on request; not every unit includes every
              feature.
            </CustomizationNote>
          </div>
          <div className="mt-12">
            <CustomizationOptions groups={product.customizationGroups} />
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="bg-background py-20 sm:py-28">
          <Container>
            <SectionHeading
              eyebrow="Portfolio"
              title="Related"
              accent="projects"
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  showDetailsLink={false}
                />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
