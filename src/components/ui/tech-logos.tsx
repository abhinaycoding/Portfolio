"use client";

import {
  siCss,
  siCursor,
  siDocker,
  siEthereum,
  siExpress,
  siFigma,
  siFirebase,
  siFramer,
  siGit,
  siGithub,
  siGithubpages,
  siGooglecloud,
  siGsap,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siReact,
  siShadcnui,
  siSolidity,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siWeb3dotjs,
} from "simple-icons";

type BrandIcon = {
  path: string;
  color: string;
};

const BRAND_MAP: Record<string, BrandIcon> = {
  HTML5: { path: siHtml5.path, color: "#E34F26" },
  CSS3: { path: siCss.path, color: "#264DE4" },
  JavaScript: { path: siJavascript.path, color: "#D49B00" },
  TypeScript: { path: siTypescript.path, color: "#3178C6" },
  "React.js": { path: siReact.path, color: "#0284C7" },
  Vite: { path: siVite.path, color: "#7C3AED" },
  "Tailwind CSS": { path: siTailwindcss.path, color: "#0891B2" },
  "Framer Motion": { path: siFramer.path, color: "#0055FF" },
  GSAP: { path: siGsap.path, color: "#15803D" },
  "shadcn/ui": { path: siShadcnui.path, color: "#1f1b16" },
  "Node.js": { path: siNodedotjs.path, color: "#4D8B3D" },
  "Express.js": { path: siExpress.path, color: "#1f1b16" },
  Supabase: { path: siSupabase.path, color: "#16A34A" },
  PostgreSQL: { path: siPostgresql.path, color: "#336791" },
  Firebase: { path: siFirebase.path, color: "#D97706" },
  Vercel: { path: siVercel.path, color: "#1f1b16" },
  "Google Cloud Platform": { path: siGooglecloud.path, color: "#2563EB" },
  "GitHub Pages": { path: siGithubpages.path, color: "#1f1b16" },
  Git: { path: siGit.path, color: "#E44D26" },
  GitHub: { path: siGithub.path, color: "#1f1b16" },
  Figma: { path: siFigma.path, color: "#E11D48" },
  Postman: { path: siPostman.path, color: "#EA580C" },
  Docker: { path: siDocker.path, color: "#2496ED" },
  Cursor: { path: siCursor.path, color: "#1f1b16" },
  Solidity: { path: siSolidity.path, color: "#363636" },
  Ethereum: { path: siEthereum.path, color: "#3C3C3D" },
  "Web3.js": { path: siWeb3dotjs.path, color: "#E05A17" },
};

export function TechLogo({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  const brand = BRAND_MAP[name];
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        style={{ color: brand.color }}
        aria-hidden
        className={className}
      >
        <path d={brand.path} />
      </svg>
    );
  }

  switch (name) {
    case "VS Code":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <path
            d="M17.5 2.5L21 4.2v15.6l-3.5 1.7-9.6-7.4-4 3.1-1.9-1V7.8l1.9-1 4 3.1 9.6-7.4zM17.5 7.4L11.6 12l5.9 4.6V7.4z"
            fill="#007ACC"
          />
        </svg>
      );

    case "Firebase Authentication":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <path
            d="M6.5 10.5V8a5.5 5.5 0 0 1 11 0v2.5"
            stroke="#D97706"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect
            x="4.5"
            y="10.5"
            width="15"
            height="10.5"
            rx="2.5"
            fill="#F59E0B"
            fillOpacity="0.2"
            stroke="#D97706"
            strokeWidth="1.8"
          />
          <circle cx="12" cy="15.5" r="1.5" fill="#1f1b16" />
        </svg>
      );

    case "Firestore":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <path
            d="M12 3l8 3.6v3.2L12 13.4 4 9.8V6.6L12 3z"
            fill="#F59E0B"
          />
          <path
            d="M4 12.6l8 3.6 8-3.6v3.2L12 19.4l-8-3.6v-3.2z"
            fill="#D97706"
          />
          <path
            d="M12 19.4l5.2-2.3v2.1L12 21.5l-5.2-2.3v-2.1L12 19.4z"
            fill="#B45309"
          />
        </svg>
      );

    case "REST APIs":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <path
            d="M8 5C6.3 5 5.5 6 5.5 7.5v2.3c0 1-.6 1.7-1.5 2.2.9.5 1.5 1.2 1.5 2.2v2.3C5.5 18 6.3 19 8 19"
            stroke="#2563EB"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M16 5c1.7 0 2.5 1 2.5 2.5v2.3c0 1 .6 1.7 1.5 2.2-.9.5-1.5 1.2-1.5 2.2v2.3c0 1.5-.8 2.5-2.5 2.5"
            stroke="#2563EB"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="9.5" cy="12" r="1.2" fill="#1f1b16" />
          <circle cx="12" cy="12" r="1.2" fill="#1f1b16" />
          <circle cx="14.5" cy="12" r="1.2" fill="#1f1b16" />
        </svg>
      );

    case "Google Antigravity":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <path
            d="M12 3.5L4.5 19.5h3.2l1.6-3.6h5.4l1.6 3.6h3.2L12 3.5zm0 5.1l1.8 4.2h-3.6L12 8.6z"
            fill="#1f1b16"
          />
          <ellipse
            cx="12"
            cy="13.5"
            rx="9.5"
            ry="3.2"
            transform="rotate(-18 12 13.5)"
            stroke="#7C3AED"
            strokeWidth="1.6"
          />
          <circle cx="19.5" cy="10.2" r="1.6" fill="#ffae21" />
        </svg>
      );

    case "Remix IDE":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <path
            d="M5 17.5c3.5-5.5 7.5-9.5 13-11.5-2.2 3.4-4 6.2-5 11.5M8.5 19c2.5-3.8 5.8-6.4 10.5-7.6"
            stroke="#2563EB"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="6.5" r="1.5" fill="#1f1b16" />
        </svg>
      );

    case "Smart Contracts":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <rect
            x="4.5"
            y="3"
            width="13"
            height="17"
            rx="2"
            fill="#faf6ee"
            stroke="#1f1b16"
            strokeWidth="1.8"
          />
          <path
            d="M8 8h6M8 11.5h6M8 15h3.5"
            stroke="#4b433a"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M17 13l3 2.2-3 4.8-3-4.8L17 13z"
            fill="#7C3AED"
          />
        </svg>
      );

    case "SpacetimeDB":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <circle cx="12" cy="12" r="5.5" fill="#0D9488" />
          <ellipse
            cx="12"
            cy="12"
            rx="10.5"
            ry="3.6"
            transform="rotate(-24 12 12)"
            stroke="#1f1b16"
            strokeWidth="1.8"
          />
          <circle cx="12" cy="12" r="2" fill="#faf6ee" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <circle cx="12" cy="12" r="8" stroke="#1f1b16" strokeWidth="1.8" />
        </svg>
      );
  }
}

export default TechLogo;
