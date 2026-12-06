"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Sparkles,
  Zap,
  Lightbulb,
  Cpu,
  Flame,
  MapPin,
} from "lucide-react";
import {
  NotebookHighlight,
  NotebookSectionHeader,
} from "@/components/ui/notebook-elements";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const METRICS = [
  { value: "1.5+", unit: "YEARS", label: "Shipping Code", dot: "bg-[#c99a45]" },
  { value: "15+", unit: "PROJECTS", label: "Shipped & OSS", dot: "bg-[#cf5f4c]" },
  { value: "3x", unit: "AWARDS", label: "Hackathons", dot: "bg-[#5a9a4e]" },
  { value: "100%", unit: "CRAFT", label: "Performance", dot: "bg-[#6f7d86]" },
];

const WHAT_I_BRING = [
  {
    title: "Modern Frontend",
    desc: "Production development with React & Next.js",
    icon: Code2,
    chip: "bg-[#efdfbf]",
    dot: "bg-[#c99a45]",
  },
  {
    title: "Creative UI & Motion",
    desc: "Strong visual taste, interaction & dynamic UX",
    icon: Sparkles,
    chip: "bg-[#f0cfc6]",
    dot: "bg-[#cf5f4c]",
  },
  {
    title: "Smooth Motion",
    desc: "Fluid physics, GSAP & Framer Motion pipelines",
    icon: Zap,
    chip: "bg-[#d6dcdf]",
    dot: "bg-[#6f7d86]",
  },
  {
    title: "Product Thinking",
    desc: "User-centric architecture & product engineering",
    icon: Lightbulb,
    chip: "bg-[#efdfbf]",
    dot: "bg-[#c99a45]",
  },
  {
    title: "Performance",
    desc: "Sub-second loads, 60fps & clean architecture",
    icon: Cpu,
    chip: "bg-[#f0cfc6]",
    dot: "bg-[#cf5f4c]",
  },
  {
    title: "Execution",
    desc: "Rapid delivery, agile iteration & ownership",
    icon: Flame,
    chip: "bg-[#d6dcdf]",
    dot: "bg-[#6f7d86]",
  },
];

const EXPERIENCE_LOG = [
  {
    year: "MAY 2026 — PRESENT",
    duration: "8 mos",
    role: "Contributor",
    company: "GirlScript Summer of Code",
    desc: "Contributing to open-source codebases through feature pull requests, bug fixes, and collaborative engineering reviews.",
    chip: "bg-[#efdfbf]",
    dot: "bg-[#c99a45]",
  },
  {
    year: "MAY — AUG 2026",
    duration: "4 mos · Internship · Nagpur (Hybrid)",
    role: "Full-Stack Developer Intern",
    company: "Shaibya Solutions",
    desc: "Focused on Full-Stack Development and Generative AI Development across end-to-end web workflows.",
    chip: "bg-[#f0cfc6]",
    dot: "bg-[#cf5f4c]",
  },
  {
    year: "JAN — JUN 2023",
    duration: "6 mos · Freelance · India (Remote)",
    role: "Community Management Lead",
    company: "Teenvolve",
    desc: "Led remote community engagement, outreach workflows, and coordination across freelance initiatives.",
    chip: "bg-[#d6dcdf]",
    dot: "bg-[#6f7d86]",
  },
];

export default function AboutMe() {
  return (
    <section
      id="about"
      className="nb-page-gutter relative z-10 py-10 md:py-14"
    >
      <div className="nb-section-rule mb-8 md:mb-10" />

      <NotebookSectionHeader
        index="01"
        label="WHO AM I"
        title={
          <>
            Product <NotebookHighlight>Engineer</NotebookHighlight>{" "}
            &amp; UI Craftsman.
          </>
        }
        note="Based in India, working remotely worldwide. Turning ideas into fast, tactile, and memorable web products."
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
        {/* ── LEFT: PORTRAIT (UNBOXED ACTUAL IMAGE LAYOUT) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="lg:col-span-5 lg:sticky lg:top-24"
        >
          <div className="relative w-full">
            <img
              src="/About-arch.png"
              alt="Abhinay Nachankar"
              width={773}
              height={1241}
              className="mx-auto block h-auto w-full max-w-[380px] drop-shadow-[0_14px_26px_rgba(60,40,20,0.12)]"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#cbc1b2] pt-3">
              <div>
                <p className="text-base font-bold tracking-tight text-[#1f1b16]">
                  Abhinay Nachankar
                </p>
                <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.1em] text-[#4b433a]">
                  <MapPin className="h-3 w-3 text-[#a27b54]" />
                  Modern Web Developer • India / Remote
                </p>
              </div>
              <span className="nb-chip bg-[#efdfbf]">
                <span className="h-2 w-2 rounded-full bg-[#5a9a4e]" />
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  Open to Roles
                </span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* ── RIGHT: BIO, METRICS, CAPABILITIES & LOG ── */}
        <div className="flex flex-col gap-12 lg:col-span-7">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="space-y-5 text-base leading-[1.95] text-[#4b433a] sm:text-lg"
          >
            <p>
              I’m a developer who enjoys{" "}
              <strong className="text-[#1f1b16] underline decoration-[#ffae21] decoration-2 underline-offset-4">
                modern product engineering
              </strong>
              —building products that feel fresh, interactive, and visually memorable while staying clean under the hood.
            </p>
            <p>
              My focus is creating websites and apps that combine strong UI design, smooth animations, responsive performance, and real usability. I like experiences that look{" "}
              <strong className="text-[#1f1b16]">intentional</strong>, feel fast, and keep people engaged.
            </p>
            <p>
              Beyond visuals, I care about solid engineering, scalable structure, and turning ideas into products people actually use. I’m especially drawn to the space where{" "}
              <span className="bg-[#ffae21]/45 px-1.5 py-0.5 font-bold text-[#1f1b16]">
                creativity meets code
              </span>
              .
            </p>
          </motion.div>

          {/* Key Metrics Ledger */}
          <div>
            <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[#a27b54]">
              <span>PROVEN TRACK RECORD</span>
              <span className="text-[#4b433a]">KEY METRICS</span>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {METRICS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: EASE_OUT }}
                  className="nb-card flex flex-col justify-between p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-[0.08em] text-[#4b433a]">
                      {item.label}
                    </span>
                    <span className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`} />
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold tracking-tight text-[#1f1b16] sm:text-3xl">
                      {item.value}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#a27b54]">
                      {item.unit}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Core Capabilities */}
          <div>
            <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[#a27b54]">
              <span>CORE CAPABILITIES &amp; CRAFT</span>
              <span className="text-[#4b433a]">06 SPECIALTIES</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WHAT_I_BRING.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: i * 0.05, ease: EASE_OUT }}
                    className="nb-card flex flex-col justify-between p-5"
                  >
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                        <h3 className="text-base font-bold text-[#1f1b16]">
                          {item.title}
                        </h3>
                      </div>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#1f1b16]/12 ${item.chip}`}
                      >
                        <Icon className="h-4 w-4 text-[#1f1b16]" strokeWidth={1.8} />
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#4b433a]">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Experience Ledger */}
          <div>
            <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[#a27b54]">
              <span>EXPERIENCE LOG</span>
              <span className="text-[#4b433a]">2023 — PRESENT</span>
            </div>
            <div className="nb-card divide-y divide-[#cbc1b2]">
              {EXPERIENCE_LOG.map((entry) => (
                <div
                  key={entry.year + entry.role}
                  className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:gap-6"
                >
                  <div className="flex shrink-0 flex-col gap-1 sm:w-48">
                    <div className="flex items-center gap-2.5">
                      <span className={`h-2 w-2 shrink-0 rounded-full ${entry.dot}`} />
                      <span className="text-xs font-bold uppercase tracking-wider text-[#a27b54]">
                        {entry.year}
                      </span>
                    </div>
                    <span className="pl-4.5 text-[11px] text-[#7c6e5d]">
                      {entry.duration}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-bold text-[#1f1b16]">
                        {entry.role}
                      </h4>
                      <span className={`nb-chip ${entry.chip}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${entry.dot}`} />
                        {entry.company}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4b433a]">
                      {entry.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
