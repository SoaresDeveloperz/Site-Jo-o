"use client";

import { useEffect, useState } from "react";
import { site, waLink } from "@/content/site";
import { Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open
          ? "border-b border-line bg-background/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 font-display text-base font-bold text-black">
            JG
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg uppercase tracking-wide">{site.name}</span>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-muted">Personal trainer</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <a
            href={waLink(site.hero.ctaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110"
          >
            {site.hero.cta}
          </a>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-muted hover:text-foreground md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>

      {open && (
        <nav className="border-t border-line px-4 pb-6 pt-2 md:hidden">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-muted hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <a
            href={waLink(site.hero.ctaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-lg bg-accent px-4 py-3 text-center font-semibold text-black"
          >
            {site.hero.cta}
          </a>
        </nav>
      )}
    </header>
  );
}
