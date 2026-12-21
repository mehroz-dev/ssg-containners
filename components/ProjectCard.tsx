import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { productHref } from "@/data/products";
import { projectPhotoSlots, type Project } from "@/data/projects";
import { quoteHrefFor } from "@/lib/site";

/**
 * Portfolio card. Optional fields (customer, size, type, features, location)
 * render only when the client has supplied them. "View Details" opens the
 * related product's page; it is hidden on that product's own page.
 */
export function ProjectCard({
  project,
  showDetailsLink = true,
}: {
  project: Project;
  showDetailsLink?: boolean;
}) {
  const detailsHref = productHref({ slug: project.relatedProduct });

  const details = [
    { label: "Customer / project", value: project.customer },
    { label: "Container size", value: project.containerSize },
    { label: "Type of container", value: project.containerType },
    { label: "Location / sector", value: project.location },
  ].filter((detail): detail is { label: string; value: string } =>
    Boolean(detail.value?.trim()),
  );
  const features = project.features?.filter((f) => f.trim()) ?? [];

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card p-3">
      <div className="grid grid-cols-2 gap-2">
        <MediaPlaceholder
          caption={projectPhotoSlots[0]}
          className="col-span-2 aspect-[16/10] rounded-[1.25rem]"
        />
        {projectPhotoSlots.slice(1).map((slot) => (
          <MediaPlaceholder
            key={slot}
            caption={slot}
            className="aspect-[4/3] gap-1.5 rounded-[1rem] [&_svg]:h-6 [&_svg]:w-6 [&>span:last-child]:text-xs"
          />
        ))}
      </div>

      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <span className="w-fit rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] tracking-wide text-ink/70 uppercase">
          {project.type}
        </span>
        <h3 className="mt-4 text-2xl tracking-tight text-ink">
          {showDetailsLink ? (
            <Link href={detailsHref} className="hover:text-primary">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>

        {details.length > 0 ? (
          <dl className="mt-4 space-y-2 text-sm">
            {details.map((detail) => (
              <div key={detail.label} className="flex gap-2">
                <dt className="text-muted">{detail.label}:</dt>
                <dd className="text-ink">{detail.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {features.length > 0 ? (
          <ul className="mt-4 list-inside list-disc space-y-1 text-sm text-muted">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
          {showDetailsLink ? (
            <Link
              href={detailsHref}
              className="group/details inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:text-primary-hover"
            >
              View Details
              <ArrowRight className="h-4 w-4 transition group-hover/details:translate-x-0.5" />
            </Link>
          ) : null}
          <Link
            href={quoteHrefFor(project.relatedProduct)}
            className="group inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-ink transition hover:border-accent hover:text-accent"
          >
            Request a Similar Container
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
