"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  NotebookHighlight,
  NotebookSectionHeader,
  PenUnderline,
} from "@/components/ui/notebook-elements";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const CustomIcons = {
  Github: (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  ),
  Linkedin: (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  Instagram: (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
};

const SOCIALS = [
  {
    label: "Email",
    href: "mailto:abhinaycoding@gmail.com",
    display: "abhinaycoding@gmail.com",
    icon: Mail,
    chip: "bg-[#efdfbf]",
    dot: "bg-[#c99a45]",
  },
  {
    label: "GitHub",
    href: "https://github.com/abhinaycoding",
    display: "github.com/abhinaycoding",
    icon: CustomIcons.Github,
    chip: "bg-[#d6dcdf]",
    dot: "bg-[#6f7d86]",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/abhinay-nachankar-36b3a7223/",
    display: "in/abhinay-nachankar",
    icon: CustomIcons.Linkedin,
    chip: "bg-[#f0cfc6]",
    dot: "bg-[#cf5f4c]",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/abhi.nft",
    display: "@abhi.nft",
    icon: CustomIcons.Instagram,
    chip: "bg-[#efdfbf]",
    dot: "bg-[#c99a45]",
  },
];

export default function Contact() {
  const currentYear = new Date().getFullYear();

  return (
    <section
      id="contact"
      className="nb-page-gutter relative z-10 pt-10 pb-10 md:pt-14 md:pb-12"
    >
      <div className="nb-section-rule mb-8 md:mb-10" />

      <NotebookSectionHeader
        index="05"
        label="GET IN TOUCH"
        title={
          <>
            Let’s build <NotebookHighlight>the future</NotebookHighlight>.
          </>
        }
        note="Currently available for product engineering roles and high-impact collaborations."
      />

      {/* Primary Contact Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: EASE_OUT }}
        className="nb-card mb-8 flex flex-col items-start justify-between gap-8 p-8 sm:p-10 md:flex-row md:items-center"
      >
        <div className="max-w-xl space-y-3">
          <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.12em] text-[#a27b54]">
            <span className="h-2 w-2 rounded-full bg-[#5a9a4e]" />
            <span>SIGNAL: OPEN FOR COLLABORATION</span>
          </div>
          <h3 className="text-2xl font-bold leading-snug text-[#1f1b16] sm:text-3xl">
            Have a product idea or an engineering role in mind?
          </h3>
          <p className="text-sm leading-relaxed text-[#4b433a] sm:text-base">
            Drop a note directly — I reply quickly to product teams, founders, and fellow builders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 shrink-0">
          <a href="mailto:abhinaycoding@gmail.com" className="nb-ink-btn">
            Contact Me
            <span aria-hidden className="nb-ink-btn-arrow">
              ↗
            </span>
          </a>
          <a
            href="/resume.pdf"
            download
            className="nb-pen-link text-sm"
          >
            Download Resume
            <PenUnderline className="nb-pen-underline" />
          </a>
        </div>
      </motion.div>

      {/* Social Links Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SOCIALS.map((s, i) => {
          const Icon = s.icon;
          const isExternal = s.href.startsWith("http");
          return (
            <motion.a
              key={s.label}
              href={s.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE_OUT }}
              className="nb-card group flex flex-col justify-between p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#1f1b16]/15 ${s.chip}`}
                >
                  <Icon className="h-5 w-5 text-[#1f1b16]" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#a27b54] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1f1b16]"
                  strokeWidth={1.8}
                />
              </div>

              <div>
                <p className="mb-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#a27b54]">
                  <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
                  {s.label}
                </p>
                <p className="truncate text-sm font-bold text-[#1f1b16]">
                  {s.display}
                </p>
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* Ruled Notebook Footer */}
      <footer className="mt-12 border-t border-[#cbc1b2] pt-6">
        <div className="flex flex-col items-start justify-between gap-4 text-xs text-[#4b433a] sm:flex-row sm:items-center">
          <p className="uppercase tracking-[0.12em]">
            © {currentYear} Abhinay Nachankar — Notebook Edition.
          </p>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline text-[#a27b54]">
              Shortcuts: [A] About • [S] Skills • [W] Work • [H] Honors • [C] Contact
            </span>
            <a href="#me" className="nb-pen-link py-1 text-xs uppercase tracking-wider">
              Back to top ↑
              <PenUnderline className="nb-pen-underline" />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
