"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import type { Dict } from "@/content/id";
import { PATHS, SECTION_IDS, type Lang } from "@/lib/site";

const links = [
  { id: SECTION_IDS.services, key: "services" },
  { id: SECTION_IDS.work, key: "work" },
  { id: SECTION_IDS.process, key: "process" },
  { id: SECTION_IDS.contact, key: "contact" },
] as const;

function toggleTheme() {
  const root = document.documentElement;
  const current = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // storage can be blocked; the theme still applies for this visit
  }
}

export function Nav({ lang, dict }: { lang: Lang; dict: Dict["nav"] }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const lastY = useRef(0);
  const { scrollY } = useScroll();

  // hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (y) => {
    if (y <= 160) {
      setHidden(false);
      lastY.current = y;
      return;
    }
    const dy = y - lastY.current;
    if (Math.abs(dy) > 4) {
      setHidden(dy > 0);
      lastY.current = y;
    }
  });

  // mobile menu: close on Escape, outside click, or when the viewport grows to desktop
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    const media = matchMedia("(min-width: 901px)");
    const onMedia = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    media.addEventListener("change", onMedia);
    return () => {
      removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      media.removeEventListener("change", onMedia);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      ref={header}
      className={`nav${hidden && !open ? " hide" : ""}`}
      onFocusCapture={() => setHidden(false)}
    >
      <a className="brand" href="#top">
        <Image className="brand-mark" src="/images/logo-mark.webp" alt="" width={32} height={32} loading="eager" />
        <span>Atras Shalhan</span>
      </a>

      <nav className="nav-links" aria-label={dict.main}>
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`}>
            {dict[l.key]}
          </a>
        ))}
      </nav>

      <div className="nav-tools">
        <div className="seg" role="group" aria-label={dict.language}>
          <a href={PATHS.id} lang="id" hrefLang="id" aria-current={lang === "id" ? "true" : undefined}>
            ID
          </a>
          <a href={PATHS.en} lang="en" hrefLang="en" aria-current={lang === "en" ? "true" : undefined}>
            EN
          </a>
        </div>
        <button type="button" className="icon-btn" aria-label={dict.theme} onClick={toggleTheme}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M10 3a7 7 0 0 0 0 14z" fill="currentColor" />
          </svg>
        </button>
        <a className="btn btn-accent btn-sm" href={`#${SECTION_IDS.contact}`}>
          <span>{dict.cta}</span>
          <svg aria-hidden="true">
            <use href="#i-arrow" />
          </svg>
        </a>
        <button
          ref={menuButton}
          type="button"
          className="icon-btn menu-btn"
          aria-label={dict.menu}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 7h14M3 13h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <nav className={`menu${open ? " open" : ""}`} id="menu" aria-label={dict.menu}>
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={closeMenu}>
            {dict[l.key]}
          </a>
        ))}
        <a className="btn btn-accent" href={`#${SECTION_IDS.contact}`} onClick={closeMenu}>
          <span>{dict.cta}</span>
          <svg aria-hidden="true">
            <use href="#i-arrow" />
          </svg>
        </a>
      </nav>
    </header>
  );
}
