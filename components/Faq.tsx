"use client";

import { useState } from "react";
import { Container } from "@/components/Container";
import { PlusIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { faqs } from "@/lib/site";

// Split into two columns, filled top to bottom.
const half = Math.ceil(faqs.length / 2);
const columns = [faqs.slice(0, half), faqs.slice(half)];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export function Faq() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="faq" className="bg-background py-24 sm:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Container>
        <div className="text-center">
          <p className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-accent uppercase">
            <span className="h-px w-8 bg-current" />
            FAQs
            <span className="h-px w-8 bg-current" />
          </p>
          <h2 className="mt-5 text-4xl leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl items-start gap-4 md:grid-cols-2 md:gap-6">
          {columns.map((items, columnIndex) => (
            <div
              key={columnIndex}
              className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-card shadow-[0_1px_2px_rgb(15_23_42/0.04)]"
            >
              {items.map((item) => {
                const isOpen = open === item.question;
                const panelId = `faq-${faqs.indexOf(item)}`;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : item.question)}
                      className={cn(
                        "flex w-full items-center justify-between gap-6 px-5 py-4 text-left transition sm:px-6 sm:py-5",
                        isOpen ? "bg-surface" : "hover:bg-surface/70",
                      )}
                    >
                      <span className="font-serif text-base text-ink sm:text-lg">
                        {item.question}
                      </span>
                      <PlusIcon
                        className={cn(
                          "h-5 w-5 shrink-0 text-ink transition-transform duration-300",
                          isOpen && "rotate-45 text-primary",
                        )}
                      />
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-out",
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pt-1 pb-5 text-sm leading-6 text-muted sm:px-6 sm:text-base sm:leading-7">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
