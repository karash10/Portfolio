import type { Metadata } from "next";
import DirectionalTransition from "@/components/DirectionalTransition";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "Skills",
  description: "Technical skills across backend engineering, AI security, systems programming, and tooling.",
};

export default function SkillsPage() {
  return (
    <DirectionalTransition>
      <main id="main-content" className="relative z-10 pt-16 sm:pt-20">
        <About />
      </main>
    </DirectionalTransition>
  );
}
