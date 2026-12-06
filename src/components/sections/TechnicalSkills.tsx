"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  NotebookHighlight,
  NotebookSectionHeader,
} from "@/components/ui/notebook-elements";
import { TechLogo } from "@/components/ui/tech-logos";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const STACK = [
  {
    code: "01",
    category: "Frontend Development",
    short: "01 Frontend",
    chip: "bg-[#efdfbf]",
    dot: "bg-[#c99a45]",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "shadcn/ui",
    ],
  },
  {
    code: "02",
    category: "Backend Development",
    short: "02 Backend",
    chip: "bg-[#f0cfc6]",
    dot: "bg-[#cf5f4c]",
    items: [
      "Node.js",
      "Express.js",
      "Firebase Authentication",
      "Firestore",
      "Supabase",
      "REST APIs",
      "PostgreSQL",
    ],
  },
  {
    code: "03",
    category: "Cloud & Deployment",
    short: "03 Cloud",
    chip: "bg-[#d6dcdf]",
    dot: "bg-[#6f7d86]",
    items: [
      "Firebase",
      "Vercel",
      "Google Cloud Platform",
      "GitHub Pages",
    ],
  },
  {
    code: "04",
    category: "Tools & Workflow",
    short: "04 Tools",
    chip: "bg-[#dce8d5]",
    dot: "bg-[#5a9a4e]",
    items: [
      "Git",
      "GitHub",
      "Figma",
      "VS Code",
      "Postman",
      "Docker",
      "Google Antigravity",
      "Cursor",
      "Remix IDE",
    ],
  },
  {
    code: "05",
    category: "Web3 & Emerging Tech",
    short: "05 Web3",
    chip: "bg-[#e7ddf0]",
    dot: "bg-[#8b6fa8]",
    items: [
      "Solidity",
      "Ethereum",
      "Smart Contracts",
      "SpacetimeDB",
      "Web3.js",
    ],
  },
];

const PRINCIPLES = [
  "Type-Safe",
  "Performance-First",
  "Clean Architecture",
  "Ship Fast",
];

const TOTAL_COUNT = STACK.reduce((sum, group) => sum + group.items.length, 0);

export default function TechnicalSkills() {
  // -1 = All categories, 0..4 = specific category
  const [activeTab, setActiveTab] = useState<number>(0);

  const visibleGroups = activeTab === -1 ? STACK : [STACK[activeTab]];

  return (
    <section
      id="skills"
      className="nb-page-gutter relative z-10 py-10 md:py-14"
    >
      <div className="nb-section-rule mb-8 md:mb-10" />

      <NotebookSectionHeader
        index="02"
        label="TECH STACK"
        title={
          <>
            Tools &amp; <NotebookHighlight>craft</NotebookHighlight> in daily use.
          </>
        }
        note="35 technologies across frontend, backend, cloud, workflow tooling, and Web3 systems."
      />

      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Skill categories"
        className="mb-8 flex flex-wrap items-center gap-2.5"
      >
        {STACK.map((group, idx) => {
          const active = activeTab === idx;
          return (
            <button
              key={group.code}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(idx)}
              className={`inline-flex items-center gap-2 rounded-[2px] border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                active
                  ? "border-[#1f1b16] bg-[#1f1b16] text-[#f1ebe1]"
                  : "border-[#1f1b16]/20 bg-[#faf6ee] text-[#1f1b16] hover:border-[#1f1b16]/45"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${group.dot}`} />
              <span>{group.short}</span>
              <span className="opacity-60">({group.items.length})</span>
            </button>
          );
        })}

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === -1}
          onClick={() => setActiveTab(-1)}
          className={`inline-flex items-center gap-2 rounded-[2px] border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
            activeTab === -1
              ? "border-[#1f1b16] bg-[#1f1b16] text-[#f1ebe1]"
              : "border-[#1f1b16]/20 bg-[#faf6ee] text-[#1f1b16] hover:border-[#1f1b16]/45"
          }`}
        >
          <span>All</span>
          <span className="opacity-60">({TOTAL_COUNT})</span>
        </button>
      </div>

      {/* Pixel Icon Skills Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
          className="space-y-8"
        >
          {visibleGroups.map((group) => (
            <div key={group.code}>
              <div className="mb-3.5 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[#a27b54]">
                <span className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${group.dot}`} />
                  <span>
                    {group.code} — {group.category}
                  </span>
                </span>
                <span className="text-[#4b433a]">{group.items.length} ITEMS</span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-3.5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {group.items.map((name, i) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: i * 0.025,
                      ease: EASE_OUT,
                    }}
                    className="nb-card group flex flex-col items-start gap-2.5 overflow-hidden p-3 sm:flex-row sm:items-center sm:gap-3.5 sm:p-4"
                  >
                    <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:shrink-0">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-[#1f1b16]/15 bg-[#f1ebe1] transition-transform duration-200 group-hover:-translate-y-0.5 sm:h-11 sm:w-11"
                      >
                        <TechLogo name={name} className="h-5 w-5 sm:h-6 sm:w-6" />
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.08em] text-[#a27b54] sm:hidden">
                        {group.code}
                      </span>
                    </div>
                    <div className="w-full min-w-0 flex-1">
                      <h3 className="break-words text-xs font-bold leading-snug text-[#1f1b16] sm:text-sm">
                        {name}
                      </h3>
                      <p className="mt-0.5 hidden text-[10px] uppercase tracking-[0.08em] text-[#a27b54] sm:block">
                        {group.code} / {group.short.slice(3)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Principles Strip */}
      <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[#cbc1b2] pt-6">
        <span className="mr-2 text-xs uppercase tracking-[0.12em] text-[#a27b54]">
          Principles:
        </span>
        {PRINCIPLES.map((p) => (
          <span
            key={p}
            className="rounded-[2px] border border-[#1f1b16]/20 bg-[#faf6ee] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1f1b16]"
          >
            {p}
          </span>
        ))}
      </div>
    </section>
  );
}
