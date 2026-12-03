"use client";

import { motion } from "framer-motion";
import { SectionReveal, Reveal, stagger, scaleIn } from "./Motion";
import FloatingPlanets from "./FloatingPlanets";
import SectionEyebrow from "./SectionEyebrow";
import SpotlightCard from "./SpotlightCard";
import SharedMorph from "./SharedMorph";
import TransitionLink from "./TransitionLink";
import { Project } from "@/lib/types";

const tagColor: Record<string, string> = {
  cyan: "tag",
  violet: "tag-violet",
  emerald: "tag-emerald",
  neutral: "pill kbd",
};

function cleanProjectText(text: string) {
  return text.replace(/\[Image\s*\d+\]/gi, "").replace(/\s{2,}/g, " ").trim();
}

/*
  Projects are loaded on the server (app/projects/page.tsx) and passed in as
  props, so the content is in the initial HTML (good for SEO, no loading
  flash, no client-side fetch that can silently fail).
*/
export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <SectionReveal id="projects" className="relative py-20 sm:py-24">
      <FloatingPlanets section="projects" />
      <div className="site-container">
        <div className="flex flex-col items-center text-center">
          <SectionEyebrow>Selected Work</SectionEyebrow>
          <Reveal as="h1" className="mt-3 section-title text-4xl sm:text-5xl text-[var(--text-strong)]">
            Projects
          </Reveal>
          <Reveal as="p" className="mt-4 max-w-2xl text-[var(--muted-2)]">
            Research-driven builds across LLM security, AI steganography, systems programming,
            threat intelligence, and production-grade backend systems.
          </Reveal>
        </div>

        {projects.length === 0 ? (
          <p className="mt-10 text-center text-[var(--muted)]">
            No projects to show right now. Please check back soon.
          </p>
        ) : (
          <motion.div
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={stagger(0.08, 0.15)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {projects.map((project) => (
              // Same name as the header panel on /projects/[id]: card <-> panel morph
              <SharedMorph key={project.id} name={`project-${project.id}`}>
                <SpotlightCard
                  variants={scaleIn}
                  tilt
                  className="glass rounded-[var(--radius-xl)] overflow-hidden flex flex-col border border-[var(--stroke)] hover:border-[var(--stroke-2)] transition-colors"
                >
                  <div className="relative p-6 flex-grow">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="min-w-0 break-words text-xl font-semibold text-[var(--text-strong)]">
                        <TransitionLink
                          href={`/projects/${project.id}`}
                          transitionType="nav-forward"
                          className="hover:text-[var(--accent)] transition-colors"
                        >
                          {project.title}
                        </TransitionLink>
                      </h3>
                      <span className="pill kbd px-3 py-1 text-[0.72rem] shrink-0">{project.label}</span>
                    </div>

                    <p className="mt-3 text-[var(--muted)] text-sm leading-relaxed">
                      {cleanProjectText(project.description)}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {project.bullets.slice(0, 2).map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[var(--muted-2)] leading-relaxed">
                          <span className="mt-1.5 h-1 w-1 rounded-full bg-[var(--accent)] opacity-60 shrink-0" aria-hidden="true" />
                          {cleanProjectText(b)}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t.name}
                          className={`${tagColor[t.color]} px-2.5 py-0.5 rounded-full text-[0.68rem] font-semibold`}
                        >
                          {t.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative p-5 border-t border-[var(--stroke)] mt-auto">
                    <div className="flex items-center justify-between gap-3">
                      <TransitionLink
                        href={`/projects/${project.id}`}
                        transitionType="nav-forward"
                        aria-label={`Read documentation for ${project.title}`}
                        className="inline-flex items-center gap-2 text-[var(--text)] hover:text-[var(--text-strong)] font-semibold text-sm rounded-lg"
                      >
                        Read Documentation
                        <span aria-hidden="true">&rarr;</span>
                      </TransitionLink>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Source code for ${project.title}`}
                          className="text-xs kbd text-[var(--muted-2)] hover:text-[var(--text)] transition-colors"
                        >
                          Source
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </SharedMorph>
            ))}
          </motion.div>
        )}
      </div>
    </SectionReveal>
  );
}
