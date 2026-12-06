"use client";

import Henry, {
  ExperienceBadge,
  MarkerHighlight,
  NoWrap,
  SoftBreak,
} from "@/components/ui/henry";
import type { HenryExperience, HenryNavItem } from "@/components/ui/henry";

const FOCUS_AREAS: Record<string, HenryExperience> = {
  fullstack: {
    label: "Full-Stack Systems",
    role: "Next.js, React, TypeScript & Node.js",
    period: "End-to-End",
    chip: "bg-nb-tag-freelance",
    dot: "bg-nb-dot-freelance",
  },
  ai: {
    label: "Generative AI",
    role: "Applied LLM Workflows & Smart UX",
    period: "AI Systems",
    chip: "bg-nb-tag-startup",
    dot: "bg-nb-dot-startup",
  },
  web3: {
    label: "Web3 & Realtime",
    role: "Solidity, Stellar SDK & SpacetimeDB",
    period: "On-Chain",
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
          Engineering fast, tactile software across{" "}
          <ExperienceBadge item={FOCUS_AREAS.fullstack} />,{" "}
          <SoftBreak />
          <ExperienceBadge item={FOCUS_AREAS.ai} />, and{" "}
          <ExperienceBadge item={FOCUS_AREAS.web3} /> — built to{" "}
          <NoWrap>ship cleanly, not just demo.</NoWrap>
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
