"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement scroll reveal. Elements marked with `data-reveal`
 * stay visible without JS; once this mounts it hides off-screen ones and
 * fades them in as they enter the viewport. Respects reduced motion via CSS.
 */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const vh = window.innerHeight;
    // Anything already on screen is shown immediately — no flash.
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) el.classList.add("is-in");
    });
    document.documentElement.classList.add("js-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => !el.classList.contains("is-in") && io.observe(el));

    // Fallback for throttled observers (background tabs, fast jumps): never leave content hidden.
    const sweep = () => {
      const limit = window.innerHeight;
      for (const el of els) {
        if (!el.classList.contains("is-in") && el.getBoundingClientRect().top < limit) el.classList.add("is-in");
      }
    };
    window.addEventListener("scroll", sweep, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", sweep);
    };
  }, []);
  return null;
}
