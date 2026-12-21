"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "@/components/icons";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/data/projects";

const INTERVAL_MS = 3000;
/** The list is rendered three times so it can loop without a visible jump. */
const COPIES = 3;

/**
 * Single-row project strip that loops endlessly: it advances one card
 * every 3 seconds and, when it drifts into a cloned copy, silently jumps back
 * to the same card in the middle copy. It pauses while hovered, touched or
 * focused, and stays still under reduced motion. The scrollbar is hidden.
 */
export function PortfolioCarousel({
  projects,
  header,
}: {
  projects: readonly Project[];
  /** Section heading, shown to the left of the arrow buttons. */
  header: React.ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  /** Width of one card plus the gap after it. */
  const cardStep = useCallback(() => {
    const el = track.current;
    if (!el) return 0;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return (card?.offsetWidth ?? 0) + gap;
  }, []);

  /** Keep the view inside the middle copy, jumping instantly if needed. */
  const recentre = useCallback(() => {
    const el = track.current;
    const distance = cardStep();
    if (!el || !distance) return;
    const setWidth = distance * projects.length;
    if (el.scrollLeft < setWidth * 0.5) {
      el.scrollTo({ left: el.scrollLeft + setWidth, behavior: "instant" });
    } else if (el.scrollLeft >= setWidth * 1.5) {
      el.scrollTo({ left: el.scrollLeft - setWidth, behavior: "instant" });
    }
  }, [cardStep, projects.length]);

  const step = useCallback(
    (direction: 1 | -1) => {
      const el = track.current;
      if (!el) return;
      recentre();
      el.scrollBy({ left: direction * cardStep(), behavior: "smooth" });
    },
    [cardStep, recentre],
  );

  // Start on the first card of the middle copy; re-align on resize.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const align = () =>
      el.scrollTo({
        left: cardStep() * projects.length,
        behavior: "instant",
      });
    align();
    window.addEventListener("resize", align);
    return () => window.removeEventListener("resize", align);
  }, [cardStep, projects.length]);

  // After any scroll settles (auto, arrows or a manual swipe), recentre.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(recentre, 150);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      el.removeEventListener("scroll", onScroll);
    };
  }, [recentre]);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) step(1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, step]);

  const arrowClass =
    "grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-white text-ink transition hover:border-primary hover:text-primary";

  return (
    <>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        {header}
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => step(-1)}
            className={arrowClass}
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => step(1)}
            className={arrowClass}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={track}
        role="region"
        aria-roledescription="carousel"
        aria-label="Portfolio projects"
        tabIndex={0}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="-mx-5 mt-14 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-12 lg:scroll-px-12 lg:px-12 2xl:-mx-[100px] 2xl:scroll-px-[100px] 2xl:px-[100px] [&::-webkit-scrollbar]:hidden"
      >
        {Array.from({ length: COPIES }, (_, copy) =>
          projects.map((project) => {
            const clone = copy !== 1;
            return (
              <div
                key={`${copy}-${project.slug}`}
                aria-hidden={clone || undefined}
                inert={clone || undefined}
                className="flex w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <ProjectCard project={project} />
              </div>
            );
          }),
        )}
      </div>
    </>
  );
}
