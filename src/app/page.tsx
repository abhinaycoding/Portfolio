import fs from "node:fs";
import path from "node:path";
import { StickyNotebookBar } from "@/components/ui/notebook-elements";
import HeroNotebook from "@/components/sections/HeroNotebook";
import AboutMe from "@/components/sections/AboutMe";
import TechnicalSkills from "@/components/sections/TechnicalSkills";
import GithubHeatmap from "@/components/sections/GithubHeatmap";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";

function detectModelSrc(): string | undefined {
  const candidates = ["model.glb", "avatar.glb", "model.gltf", "avatar.gltf"];
  for (const file of candidates) {
    if (fs.existsSync(path.join(process.cwd(), "public", file))) {
      return `/${file}`;
    }
  }
  return undefined;
}

export default function Home() {
  const modelSrc = detectModelSrc();

  return (
    <main className="nb-paper-surface relative min-h-dvh bg-[#f1ebe1] text-[#1f1b16]">
      <StickyNotebookBar />
      <HeroNotebook modelSrc={modelSrc} />
      <AboutMe />
      <TechnicalSkills />
      <GithubHeatmap />
      <FeaturedProjects />
      <Achievements />
      <Contact />
    </main>
  );
}
