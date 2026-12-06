"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siGithub } from "simple-icons";
import {
  NotebookHighlight,
  NotebookSectionHeader,
  PenUnderline,
} from "@/components/ui/notebook-elements";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const PROJECTS = [
  {
    title: "NoteNook",
    subtitle: "Master Your Studies",
    desc: "A premium, gamified study platform for ambitious students. Master your curriculum with focused tools and deep-work integration for maximum academic impact.",
    tech: ["Next.js", "Framer Motion", "Tailwind", "Radix UI"],
    metrics: ["Gamified XP", "Study Mode"],
    year: "2026",
    link: "https://notenook-app.vercel.app/",
    chip: "bg-[#efdfbf]",
    dot: "bg-[#c99a45]",
  },
  {
    title: "PodStream",
    subtitle: "Curating the Signal",
    desc: "Minimalism for the auditory obsessive. A high-performance podcast aggregation dashboard engineered with a typography-first interface.",
    tech: ["React State", "Lucide", "Next.js", "Zustand"],
    metrics: ["Sub-second loads", "No Bloat"],
    year: "2026",
    link: "https://podstream-two.vercel.app/dashboard",
    chip: "bg-[#f0cfc6]",
    dot: "bg-[#cf5f4c]",
  },
  {
    title: "StellarHUB",
    subtitle: "Stellar Testnet Console",
    desc: "A developer control panel built for the Stellar Testnet. Surfaces trustlines, live Horizon ledger streams, and multi-hop DEX path payments with Freighter wallet signing.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Stellar SDK"],
    metrics: ["Testnet DEX", "Soroban"],
    year: "2026",
    link: "https://stellar-hub-sandy.vercel.app",
    chip: "bg-[#d6dcdf]",
    dot: "bg-[#6f7d86]",
  },
];

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="nb-page-gutter relative z-10 py-10 md:py-14"
    >
      <div className="nb-section-rule mb-8 md:mb-10" />

      <NotebookSectionHeader
        index="03"
        label="MY WORK"
        title={
          <>
            Selected <NotebookHighlight>projects</NotebookHighlight>.
          </>
        }
        note="A curated selection of products I’ve built, refined, and shipped to production."
      />

      <div className="space-y-6">
        {PROJECTS.map((project, index) => (
          <motion.a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.06, ease: EASE_OUT }}
            className="nb-card group block p-6 sm:p-8 md:p-10"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              {/* Left: Index + Title + Description */}
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.12em] text-[#a27b54]">
                  <span>NO. 0{index + 1}</span>
                  <span>/</span>
                  <span>{project.year}</span>
                  <span className={`nb-chip ${project.chip} ml-1`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${project.dot}`} />
                    {project.subtitle}
                  </span>
                </div>

                <div className="flex items-baseline gap-3">
                  <h3 className="text-2xl font-bold tracking-tight text-[#1f1b16] sm:text-3xl">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#a27b54] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#1f1b16]"
                    strokeWidth={1.8}
                  />
                </div>

                <p className="max-w-2xl text-sm leading-[1.85] text-[#4b433a] sm:text-base">
                  {project.desc}
                </p>
              </div>

              {/* Right: Tech & Metrics */}
              <div className="flex flex-col justify-between gap-5 lg:w-80 lg:items-end lg:text-right">
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-[2px] border border-[#1f1b16]/15 bg-[#f1ebe1] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1f1b16]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-[#cbc1b2] pt-4 w-full lg:justify-end">
                  <div className="flex flex-wrap gap-2">
                    {project.metrics.map((m) => (
                      <span
                        key={m}
                        className="text-[11px] uppercase tracking-[0.08em] text-[#a27b54]"
                      >
                        • {m}
                      </span>
                    ))}
                  </div>

                  <span className="nb-pen-link ml-auto lg:ml-0 text-xs uppercase tracking-wider">
                    Visit Live ↗
                    <PenUnderline className="nb-pen-underline" />
                  </span>
                </div>
              </div>
            </div>
          </motion.a>
        ))}

        {/* Explore More on GitHub */}
        <motion.a
          href="https://github.com/abhinaycoding?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT }}
          className="nb-card group flex flex-col items-start justify-between gap-4 border-dashed bg-[#faf6ee]/80 p-6 sm:flex-row sm:items-center sm:px-8 sm:py-6"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[#1f1b16]/15 bg-[#f1ebe1] transition-transform duration-200 group-hover:-translate-y-0.5">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-[#1f1b16]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={siGithub.path} />
              </svg>
            </span>
            <div>
              <p className="text-base font-bold text-[#1f1b16] sm:text-lg">
                Explore more projects on GitHub
              </p>
              <p className="text-xs uppercase tracking-[0.1em] text-[#a27b54]">
                @abhinaycoding · Repositories &amp; experiments
              </p>
            </div>
          </div>

          <span className="nb-pen-link inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1f1b16]">
            View GitHub
            <ArrowUpRight
              className="h-4 w-4 text-[#a27b54] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1f1b16]"
              strokeWidth={1.8}
            />
            <PenUnderline className="nb-pen-underline" />
          </span>
        </motion.a>
      </div>
    </section>
  );
}
