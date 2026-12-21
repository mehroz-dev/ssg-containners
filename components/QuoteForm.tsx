"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";

/** Preselects the container type from `/contact?type=<product slug>`. */
export function QuoteForm() {
  const type = useSearchParams().get("type") ?? undefined;

  return <ContactForm key={type ?? "none"} defaultType={type} />;
}
