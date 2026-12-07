"use client";

import { useEffect } from "react";

// Reveals ".rise" elements as they enter the viewport and drives the pointer glow on service tiles.
export function PageEffects() {
  useEffect(() => {
    // tells the boot script in <head> that the page is interactive (see RootShell)
    document.documentElement.dataset.ready = "1";

    const items = Array.from(document.querySelectorAll<HTMLElement>(".rise"));
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries, self) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add("in");
                self.unobserve(entry.target);
              }
            },
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
          )
        : null;
    for (const el of items) {
      if (observer) observer.observe(el);
      else el.classList.add("in");
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      const tile = e.target.closest<HTMLElement>(".tile");
      if (!tile) return;
      const rect = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      tile.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      observer?.disconnect();
      document.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return null;
}
