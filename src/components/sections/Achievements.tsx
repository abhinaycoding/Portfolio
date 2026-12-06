"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, Trophy, Zap } from "lucide-react";
import {
  NotebookHighlight,
  NotebookSectionHeader,
} from "@/components/ui/notebook-elements";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const ACHIEVEMENTS = [
  {
    title: "Code League 1.0",
    category: "First Runner-Up",
    date: "2026",
    desc: "Secured 1st Runner-Up among 90+ teams at G H Raisoni College. Developed NyayMitra, an AI Legal platform, winning ₹25,000 scholarship, cash, and headphones.",
    image: "/images/codeleague.jpeg",
    icon: Trophy,
    chip: "bg-[#efdfbf]",
    dot: "bg-[#c99a45]",
    aspect: "aspect-[16/10]",
    span: "md:col-span-8",
  },
  {
    title: "Tech-Xion",
    category: "Winners",
    date: "2026",
    desc: "Team OverClocked brought home the gold at Tech-Xion, showcasing high-speed innovation and system optimization.",
    slides: ["/images/Tech-Xion.jpeg", "/images/Tech-Xion%20trophy.jpeg"],
    icon: Award,
    chip: "bg-[#f0cfc6]",
    dot: "bg-[#cf5f4c]",
    aspect: "aspect-square",
    span: "md:col-span-4",
  },
  {
    title: "Hackbyte 4.0",
    category: "SpacetimeDB Honoree",
    date: "2026",
    desc: "Honored for competing and excelling in the SpacetimeDB track among a selective group of 40 specialized developers.",
    image: "/images/hackbyte.jpeg",
    icon: Zap,
    chip: "bg-[#d6dcdf]",
    dot: "bg-[#6f7d86]",
    aspect: "aspect-square",
    span: "md:col-span-4",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="nb-page-gutter relative z-10 py-10 md:py-14"
    >
      <div className="nb-section-rule mb-8 md:mb-10" />

      <NotebookSectionHeader
        index="04"
        label="HALL OF FAME"
        title={
          <>
            Recent wins &amp; <NotebookHighlight>milestones</NotebookHighlight>.
          </>
        }
        note="Hackathons, podium finishes, and field-tested engineering sprints."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {ACHIEVEMENTS.map((item, i) => (
          <AchievementCard key={item.title} item={item} index={i} />
        ))}

        {/* Summary Stamp Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT }}
          className="nb-card relative flex flex-col justify-between p-6 sm:p-8 md:col-span-8"
        >
          {/* Top Ledger Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#cbc1b2] pb-4 text-xs uppercase tracking-[0.12em] text-[#a27b54]">
            <span>OVERALL TRACK RECORD</span>
            <span className="flex items-center gap-2">
              <Trophy className="h-3.5 w-3.5 text-[#c99a45]" strokeWidth={1.8} />
              <span>MTR.REF_092</span>
            </span>
          </div>

          {/* Balanced Two-Column Track Record */}
          <div className="my-6 grid flex-1 grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* Left: Primary Headline Stats */}
            <div className="flex flex-col justify-center space-y-5 lg:col-span-7">
              <div>
                <p className="text-3xl font-bold tracking-tight text-[#1f1b16] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
                  3x Hackathon <NotebookHighlight>Winner</NotebookHighlight>
                </p>
                <p className="mt-1.5 text-xs uppercase tracking-[0.08em] text-[#a27b54]">
                  Podium finishes across national &amp; inter-college builds
                </p>
              </div>

              <div className="nb-section-rule" />

              <div>
                <p className="text-2xl font-bold tracking-tight text-[#4b433a] sm:text-3xl">
                  6x Grand Finalist
                </p>
                <p className="mt-1.5 text-xs uppercase tracking-[0.08em] text-[#a27b54]">
                  24–36h high-intensity product &amp; systems sprints
                </p>
              </div>
            </div>

            {/* Right: Highlighted Finishes Ledger */}
            <div className="flex h-full flex-col justify-between rounded-[2px] border border-[#1f1b16]/15 bg-[#f1ebe1]/75 p-5 lg:col-span-5">
              <div>
                <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-[#a27b54]">
                  <span>PODIUM &amp; HONORS</span>
                  <span>2026</span>
                </div>

                <ul className="divide-y divide-[#cbc1b2]">
                  {ACHIEVEMENTS.map((entry) => (
                    <li
                      key={entry.title}
                      className="flex items-center justify-between gap-3 py-2.5 text-xs"
                    >
                      <span className="flex items-center gap-2 font-bold text-[#1f1b16]">
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${entry.dot}`} />
                        <span>{entry.title}</span>
                      </span>
                      <span className="text-right text-[11px] uppercase tracking-[0.06em] text-[#4b433a]">
                        {entry.category}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#cbc1b2] pt-3">
                {["AI Systems", "Realtime DB", "Full-Stack"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[2px] border border-[#1f1b16]/15 bg-[#faf6ee] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#4b433a]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Verification Line */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#cbc1b2] pt-4 text-xs uppercase tracking-[0.1em] text-[#4b433a]">
            <span className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#5a9a4e]" />
              <span>Verified competition history — 2024 to 2026</span>
            </span>
            <span className="text-[11px] font-bold text-[#a27b54]">
              3x Winner · 6x Finalist
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AchievementCard({
  item,
  index,
}: {
  item: (typeof ACHIEVEMENTS)[number];
  index: number;
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const Icon = item.icon;

  useEffect(() => {
    if (item.slides && item.slides.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % item.slides!.length);
      }, 3200);
      return () => clearInterval(timer);
    }
  }, [item.slides]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE_OUT }}
      className={`${item.span} nb-card group flex flex-col overflow-hidden p-4 sm:p-5`}
    >
      {/* Top Meta */}
      <div className="mb-3 flex items-center justify-between gap-2 text-xs">
        <span className={`nb-chip ${item.chip}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
          <span className="font-bold uppercase tracking-wider">{item.category}</span>
        </span>
        <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.1em] text-[#a27b54]">
          <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
          {item.date}
        </span>
      </div>

      {/* Framed Photo */}
      <div
        className={`relative ${item.aspect} w-full overflow-hidden rounded-[2px] border border-[#1f1b16]/15 bg-[#ece4d6]`}
      >
        {item.slides ? (
          <div className="absolute inset-0">
            {item.slides.map((slide, sIdx) => (
              <motion.img
                key={slide}
                src={slide}
                alt={`${item.title} photo ${sIdx + 1}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: sIdx === currentSlide ? 1 : 0 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            ))}
          </div>
        ) : (
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        )}
      </div>

      {/* Caption */}
      <div className="flex flex-1 flex-col justify-between pt-5">
        <div>
          <h3 className="mb-2 text-xl font-bold text-[#1f1b16]">
            {item.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#4b433a]">
            {item.desc}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
