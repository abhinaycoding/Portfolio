"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
    title: "Veltrix Labs",
    subtitle: "Digital Future Collective",
    desc: "A digital product agency collective building the future of web experiences. High-fidelity branding meets sophisticated frontend engineering for startups.",
    tech: ["GSAP", "Next.js", "WebGL Logic", "Premium UI"],
    metrics: ["Agency Grade", "Custom Motion"],
    year: "2026",
    link: "https://veltrixlabs.vercel.app/",
    chip: "bg-[#d6dcdf]",
    dot: "bg-[#6f7d86]",
  },
  {
    title: "YouthForce Security",
    subtitle: "Enterprise Defense Systems",
    desc: "Professional security infrastructure engineered for high-load operational monitoring, multi-layered defense coordination, and real-time response tracking.",
    tech: ["Vercel Edge", "Next.js", "Security Ops", "Scalable Systems"],
    metrics: ["Client Work", "Ops Ready"],
    year: "2026",
    link: "https://client-work-1-rose.vercel.app/",
    chip: "bg-[#efdfbf]",
    dot: "bg-[#c99a45]",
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
      </div>
    </section>
  );
}
