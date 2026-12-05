"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { PenUnderline } from "@/components/ui/henry";

export { PenUnderline };

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function NotebookHighlight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const filterId = `nb-hl-${useId().replace(/[^\w-]/g, "")}`;

  return (
    <span ref={ref} className="relative isolate inline-block">
      <motion.span
        aria-hidden
        initial={{ clipPath: "polygon(0% 0%, 0% 0%, -10% 100%, 0% 100%)" }}
        animate={
          inView
            ? { clipPath: "polygon(0% 0%, 110% 0%, 100% 100%, 0% 100%)" }
            : undefined
        }
        transition={{ duration: 0.95, delay: 0.15, ease: [0.4, 0, 0.3, 1] }}
        className="pointer-events-none absolute -left-[0.12em] -right-[0.1em] top-[0.21em] bottom-[0.22em] -z-10 text-[#ffae21] opacity-55"
      >
        <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="block size-full overflow-visible">
          <defs>
            <filter id={filterId} x="-3%" y="-15%" width="106%" height="130%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.004 0.35" numOctaves={2} seed={4} result="streaks" />
              <feColorMatrix
                in="streaks"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.4"
                result="grain"
              />
              <feComposite in="SourceGraphic" in2="grain" operator="in" result="inked" />
              <feTurbulence type="fractalNoise" baseFrequency="0.04 0.08" numOctaves={2} seed={9} result="wobble" />
              <feDisplacementMap in="inked" in2="wobble" scale={4} xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <path
            d="M14 5 C 90 3, 200 2, 297 4 L 289 56 C 190 58, 90 58, 3 56 Z"
            fill="currentColor"
            filter={`url(#${filterId})`}
          />
        </svg>
      </motion.span>
      {children}
    </span>
  );
}

export function NotebookSectionHeader({
  index,
  label,
  title,
  note,
}: {
  index: string;
  label: string;
  title: ReactNode;
  note?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
      className="mb-8 md:mb-10"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
        <div>
          <p className="mb-2 flex items-center gap-3 text-xs tracking-[0.14em] text-[#a27b54] uppercase sm:text-sm">
            <span>[{index}]</span>
            <span>{label}</span>
          </p>
          <h2 className="text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#1f1b16] sm:text-4xl md:text-5xl">
            {title}
          </h2>
        </div>

        {note && (
          <p className="max-w-sm border-l border-[#cbc1b2] pl-4 text-sm leading-relaxed text-[#4b433a]">
            {note}
          </p>
        )}
      </div>

      <div className="nb-section-rule mt-5" />
    </motion.div>
  );
}

const STICKY_LINKS = [
  { label: "About", key: "a", href: "#about" },
  { label: "Skills", key: "s", href: "#skills" },
  { label: "Work", key: "w", href: "#projects" },
  { label: "Honors", key: "h", href: "#achievements" },
  { label: "Contact", key: "c", href: "#contact" },
];

export function StickyNotebookBar() {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const show = window.scrollY > Math.max(480, window.innerHeight * 0.75);
      setVisible(show);
      if (!show) setMenuOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.div
      initial={false}
      animate={{
        y: visible ? 0 : -72,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.28, ease: EASE_OUT }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className="fixed top-0 left-0 right-0 z-40 border-b border-[#cbc1b2] bg-[#f1ebe1]/95 backdrop-blur-sm"
    >
      <div className="nb-page-gutter flex h-14 items-center justify-between gap-3 text-sm">
        <a
          href="#me"
          onClick={() => setMenuOpen(false)}
          className="font-bold text-[#1f1b16] transition-opacity hover:opacity-75 whitespace-nowrap"
        >
          Hi, I’m Abhinay.
        </a>

        {/* Desktop Links */}
        <nav aria-label="Section quick links" className="hidden md:flex items-center gap-6">
          {STICKY_LINKS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="nb-pen-link py-1 text-xs font-normal text-[#4b433a] hover:text-[#1f1b16]"
            >
              {item.label}
              <span className="ml-1 text-[11px] text-[#a27b54]">[{item.key.toUpperCase()}]</span>
              <PenUnderline className="nb-pen-underline" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-1 rounded-[2px] border border-[#1f1b16]/25 bg-[#faf6ee] px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1f1b16] transition-colors hover:bg-[#1f1b16] hover:text-[#f1ebe1] whitespace-nowrap sm:px-3 sm:text-xs"
          >
            Resume <span aria-hidden>↗</span>
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="nb-sticky-mobile-index"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex items-center gap-2 rounded-[2px] border border-[#1f1b16]/25 bg-[#faf6ee] px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#1f1b16] md:hidden"
          >
            <span>{menuOpen ? "Close" : "Index"}</span>
            <span aria-hidden className="flex flex-col gap-[3px]">
              <span
                className={`block h-[1.5px] w-3 bg-[#1f1b16] transition-transform duration-200 ${
                  menuOpen ? "translate-y-[2.25px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-3 bg-[#1f1b16] transition-transform duration-200 ${
                  menuOpen ? "-translate-y-[2.25px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && visible && (
          <motion.nav
            id="nb-sticky-mobile-index"
            aria-label="Mobile quick navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="nb-page-gutter border-t border-[#cbc1b2] bg-[#faf6ee] pb-3 pt-2 shadow-[0_14px_28px_-14px_rgba(60,40,20,0.3)] md:hidden"
          >
            <ul className="divide-y divide-[#cbc1b2]">
              {STICKY_LINKS.map((item, idx) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-2.5 text-sm font-bold text-[#1f1b16]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[11px] font-normal text-[#a27b54]">0{idx + 1}</span>
                      <span>{item.label}</span>
                    </span>
                    <span aria-hidden className="text-xs font-normal text-[#4b433a]">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
