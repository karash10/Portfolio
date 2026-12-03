import type { Metadata } from "next";
import DirectionalTransition from "@/components/DirectionalTransition";
import Projects from "@/components/Projects";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Detailed project portfolio across AI security, backend systems, and full-stack engineering.",
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <DirectionalTransition>
      <main id="main-content" className="relative z-10 pt-16 sm:pt-20">
        <Projects projects={projects} />
      </main>
    </DirectionalTransition>
  );
}
