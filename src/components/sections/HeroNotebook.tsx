"use client";

import Henry, {
  ExperienceBadge,
  MarkerHighlight,
  NoWrap,
  SoftBreak,
} from "@/components/ui/henry";
import type { HenryExperience, HenryNavItem } from "@/components/ui/henry";

const EXPERIENCE: Record<string, HenryExperience> = {
  product: {
    label: "Product Systems",
    role: "Product Engineer — SaaS & AI Pipelines",
    period: "2024 – Present",
    chip: "bg-nb-tag-freelance",
    dot: "bg-nb-dot-freelance",
  },
  startup: {
    label: "Product-Led Startup",
    role: "Senior Frontend Engineer — Billing & Scale",
    period: "2023 – 2024",
    chip: "bg-nb-tag-startup",
    dot: "bg-nb-dot-startup",
  },
  studio: {
    label: "Digital Studio",
    role: "Frontend Developer — 15+ Shipped Engines",
    period: "2022 – 2023",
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
          <ExperienceBadge item={EXPERIENCE.product} />,{" "}
          <SoftBreak />
          <ExperienceBadge item={EXPERIENCE.startup} />, and{" "}
          <ExperienceBadge item={EXPERIENCE.studio} /> — where{" "}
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
