"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import {
  ArrowRight,
  CloseIcon,
  MenuIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/cn";
import { navLinks, quoteHref, site } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "liquid-glass fixed inset-x-0 top-0 z-50 text-ink transition-[box-shadow,background-color] duration-300",
        scrolled || open ? "bg-white/40" : "bg-white/10",
      )}
    >
      <Container className="relative flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-1 rounded-full border border-white/70 bg-white/35 p-1 text-sm shadow-[inset_0_1px_0_rgb(255_255_255/0.9)] lg:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 whitespace-nowrap transition xl:px-5",
                  active
                    ? "bg-white font-medium text-ink shadow-[0_1px_2px_rgb(15_23_42/0.08),0_4px_12px_-4px_rgb(15_23_42/0.12)]"
                    : "text-ink/70 hover:bg-white/60 hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Chat"
            className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-3 py-2.5 text-sm font-medium whitespace-nowrap text-white shadow-[0_8px_24px_-8px_rgb(37_211_102/0.7)] transition hover:bg-[#1ebe5a] sm:px-5"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp Chat</span>
          </a>

          <Link
            href={quoteHref}
            className="group hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium whitespace-nowrap text-white shadow-[0_8px_24px_-8px_rgb(242_106_46/0.7)] transition hover:bg-[#e05a1f] sm:inline-flex"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/50 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </Container>

      {open ? (
        <div className="relative max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/60 lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-3 text-base transition",
                  isActive(pathname, link.href)
                    ? "bg-white/80 font-medium"
                    : "hover:bg-white/50",
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-sm font-medium text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Chat
            </a>
            <Link
              href={quoteHref}
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
