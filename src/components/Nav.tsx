"use client";

import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/data/profile";
import { pad2 } from "@/lib/format";

/**
 * Tracks which section is in view and whether the page has scrolled at all.
 * Active = last section whose top has passed 35% of the viewport; at the very
 * bottom, the last section wins even if it's short.
 */
function useScrollSpy(items: NavItem[]) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => el !== null);
    const update = () => {
      setScrolled(window.scrollY > 8);
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1]?.id ?? current;
      }
      setActive(current);
    };
    // A handful of rect reads per scroll is cheap; React bails out when the value is unchanged.
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return { active, scrolled };
}

/* The section list comes from the server page as props, so anchors are defined
   once (in profile.ts) and the profile data stays out of the client bundle. */
export function Nav({
  items,
  brand,
  title,
  hireHref,
}: {
  items: NavItem[];
  brand: string;
  title: string;
  hireHref: string;
}) {
  const { active, scrolled } = useScrollSpy(items);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const close = () => setOpen(false);

  // Opening the menu moves focus into it; Escape closes it and hands focus back to the toggle.
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-14 items-center justify-between gap-6">
        <a href="#top" className="flex items-baseline gap-2 text-[0.9375rem] font-semibold tracking-tight">
          {brand}
          <span className="hidden font-normal text-fg-3 lg:inline">/ {title}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative block px-3 py-2 text-sm transition-colors ${isActive ? "text-fg" : "text-fg-3 hover:text-fg"}`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3 -bottom-[11px] h-px bg-accent transition-transform duration-300 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={hireHref}
            onClick={close}
            className="inline-flex h-11 items-center rounded-[4px] border border-line-strong px-4 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent md:h-9 md:px-3 md:text-[0.8125rem]"
          >
            Hire me
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-line-strong text-fg md:hidden"
          >
            <span className="relative block h-2.5 w-3.5" aria-hidden>
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-200 ${open ? "top-1/2 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-200 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav ref={menuRef} id="mobile-nav" aria-label="Mobile" className="border-t border-line md:hidden">
          <ul className="container-x py-2">
            {items.map((item, i) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={close}
                    className={`flex items-baseline gap-4 border-b border-line py-3.5 last:border-0 ${isActive ? "text-fg" : "text-fg-2"}`}
                  >
                    <span className="t-meta w-6">{pad2(i + 1)}</span>
                    <span className="text-lg tracking-tight">{item.label}</span>
                    {isActive && <span className="ml-auto h-1.5 w-1.5 self-center rounded-full bg-accent" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
