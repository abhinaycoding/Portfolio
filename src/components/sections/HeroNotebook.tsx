"use client";

import Henry, {
  ExperienceBadge,
  MarkerHighlight,
  NoWrap,
  SoftBreak,
} from "@/components/ui/henry";
import type { HenryExperience, HenryNavItem } from "@/components/ui/henry";

const EXPERIENCE: Record<string, HenryExperience> = {
  gsoc: {
    label: "GirlScript Summer of Code",
    role: "Contributor — Open Source",
    period: "May 2026 – Present",
    chip: "bg-nb-tag-freelance",
    dot: "bg-nb-dot-freelance",
  },
  shaibya: {
    label: "Shaibya Solutions",
    role: "Full-Stack Developer Intern — Full-Stack & GenAI",
    period: "May – Aug 2026",
    chip: "bg-nb-tag-startup",
    dot: "bg-nb-dot-startup",
  },
  teenvolve: {
    label: "Teenvolve",
    role: "Community Management Lead — Freelance",
    period: "Jan – Jun 2023",
    chip: "bg-nb-tag-studio",
    dot: "bg-nb-dot-studio",
  },
};

const NAV: HenryNavItem[] = [
  { label: "About", key: "a", href: "#about", current: true },
  { label: "Skills", key: "s", href: "#skills" },
  { label: "Work", key: "w", href: "#projects" },
  { label: "Honors", key: "h", href: "#achievements" },
  { label: "Contact", key: "c", href: "#contact" },
];

const SIGNATURE_SRC = "/signature-abhinay.png";

export default function HeroNotebook({ modelSrc }: { modelSrc?: string }) {
  return (
    <Henry
      greeting="Hi, I’m Abhinay."
      rollingNames={["Abhinay", "Xeno", "Abhi", "Rasgulla"]}
      rollingIntervalMs={2000}
      label="PRODUCT ENGINEER • INDIA / REMOTE"
      headline={
        <>
          I design and <MarkerHighlight>build</MarkerHighlight>
          <br />
          digital products.
        </>
      }
      description={
        <>
          Crafting fast, tactile web experiences across{" "}
          <ExperienceBadge item={EXPERIENCE.gsoc} />,{" "}
          <SoftBreak />
          <ExperienceBadge item={EXPERIENCE.shaibya} />, and{" "}
          <ExperienceBadge item={EXPERIENCE.teenvolve} /> — where{" "}
          <NoWrap>creativity meets code.</NoWrap>
        </>
      }
      primaryAction={{ label: "Selected Work", href: "#projects" }}
      secondaryAction={{ label: "Get Resume", href: "/resume.pdf" }}
      status="Open to high-impact roles"
      nav={NAV}
      sketch={{
        modelSrc,
        outline: "/sketch-outline.png",
        poster: "/sketch-portrait.png",
        pixelated: Boolean(modelSrc),
        pixelSize: 4,
        width: 896,
        height: 1200,
      }}
      timing={{
        sketch: 0.75,
        sketchFade: 1.4,
      }}
      placement={{ x: 78, y: 100, subjectX: 78 }}
      stamp={{
        src: SIGNATURE_SRC,
        width: 676,
        height: 291,
        x: 86,
        y: 84,
        size: 13,
        rotate: -5,
        animatedSignature: true,
      }}
    />
  );
}
