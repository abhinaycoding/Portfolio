"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Atom,
  Triangle,
  DraftingCompass,
  Wind,
  Zap,
  ShieldCheck,
  Database,
  Box,
  CreditCard,
  Code2,
  Globe,
  Link,
  RotateCcw,
  Smartphone,
} from "lucide-react";
import {
  NotebookHighlight,
  NotebookSectionHeader,
} from "@/components/ui/notebook-elements";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const STACK = [
  {
    category: "Frontend",
    chip: "bg-[#efdfbf]",
    dot: "bg-[#c99a45]",
    items: [
      {
        name: "React",
        icon: Atom,
        proficiency: 95,
        featured: true,
        description: "Component-driven UI architecture & state management.",
      },
      { name: "Next.js", icon: Triangle, proficiency: 92, featured: false },
      { name: "JavaScript", icon: Code2, proficiency: 94, featured: false },
      { name: "TypeScript", icon: ShieldCheck, proficiency: 88, featured: false },
      { name: "Tailwind CSS", icon: Wind, proficiency: 95, featured: false },
      {
        name: "Responsive UI",
        icon: Smartphone,
        proficiency: 96,
        featured: true,
        description: "Fluid, mobile-first design systems across all devices.",
      },
      { name: "Animations", icon: Zap, proficiency: 90, featured: false },
      { name: "GSAP", icon: DraftingCompass, proficiency: 85, featured: false },
    ],
  },
  {
    category: "Product & Integration",
    chip: "bg-[#f0cfc6]",
    dot: "bg-[#cf5f4c]",
    items: [
      {
        name: "Firebase Auth",
        icon: ShieldCheck,
        proficiency: 90,
        featured: true,
        description: "Secure user authentication & session management.",
      },
      { name: "Firestore", icon: Database, proficiency: 88, featured: false },
      { name: "API Integration", icon: Link, proficiency: 92, featured: false },
      { name: "Payment Flows", icon: CreditCard, proficiency: 85, featured: false },
      {
        name: "AI Workflows",
        icon: Zap,
        proficiency: 82,
        featured: true,
        description: "Automated AI toolchains & intelligent feature integration.",
      },
      { name: "SaaS Features", icon: Box, proficiency: 88, featured: false },
      { name: "Iteration", icon: RotateCcw, proficiency: 90, featured: false },
    ],
  },
  {
    category: "Tools",
    chip: "bg-[#d6dcdf]",
    dot: "bg-[#6f7d86]",
    items: [
      {
        name: "GitHub",
        icon: Code2,
        proficiency: 92,
        featured: true,
        description: "Version control & collaborative engineering workflows.",
      },
      { name: "Vercel", icon: Globe, proficiency: 95, featured: false },
      { name: "AI Dev", icon: Zap, proficiency: 90, featured: false },
    ],
  },
];

const PRINCIPLES = [
  "Type-Safe",
  "Performance-First",
  "Clean Architecture",
  "Ship Fast",
];

export default function TechnicalSkills() {
  const [activeCategory, setActiveCategory] = useState(0);
  const current = STACK[activeCategory];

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
        note="Everything I reach for to ship responsive interfaces, clean integrations, and resilient web apps."
      />

      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Skill categories"
        className="mb-10 flex flex-wrap items-center gap-3"
      >
        {STACK.map((group, idx) => {
          const active = activeCategory === idx;
          return (
            <button
              key={group.category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(idx)}
              className={`inline-flex items-center gap-2.5 rounded-[2px] border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors sm:text-sm ${
                active
                  ? "border-[#1f1b16] bg-[#1f1b16] text-[#f1ebe1]"
                  : "border-[#1f1b16]/20 bg-[#faf6ee] text-[#1f1b16] hover:border-[#1f1b16]/45"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${group.dot}`} />
              <span>{group.category}</span>
              <span className="opacity-60">({group.items.length})</span>
            </button>
          );
        })}
      </div>

      {/* Skills Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: EASE_OUT }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6"
        >
          {current.items.map((skill, i) => {
            const Icon = skill.icon;
            const isFeatured = skill.featured;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04, ease: EASE_OUT }}
                className={`nb-card flex flex-col justify-between p-6 ${
                  isFeatured ? "sm:col-span-2 lg:col-span-3" : "lg:col-span-2"
                }`}
              >
                <div>
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-[#1f1b16]/15 ${current.chip}`}
                      >
                        <Icon className="h-5 w-5 text-[#1f1b16]" strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-[#1f1b16]">
                          {skill.name}
                        </h3>
                        <p className="text-[11px] uppercase tracking-[0.08em] text-[#a27b54]">
                          {skill.proficiency > 90 ? "Expert" : "Proficient"}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-bold text-[#4b433a]">
                      {skill.proficiency}%
                    </span>
                  </div>

                  {isFeatured && skill.description && (
                    <p className="mb-5 text-sm leading-relaxed text-[#4b433a]">
                      {skill.description}
                    </p>
                  )}
                </div>

                <div className="mt-2">
                  <div className="h-2 w-full overflow-hidden rounded-[1px] border border-[#1f1b16]/15 bg-[#ece4d6]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT }}
                      className="h-full bg-[#1f1b16]"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Principles Strip */}
      <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-[#cbc1b2] pt-8">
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
