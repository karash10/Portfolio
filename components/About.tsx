"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import { SectionReveal, Reveal, stagger, scaleIn, fadeUp } from "./Motion";
import FloatingPlanets from "./FloatingPlanets";
import SectionEyebrow from "./SectionEyebrow";
import SpotlightCard from "./SpotlightCard";

const tagColor: Record<string, string> = {
  cyan: "tag",
  violet: "tag-violet",
  emerald: "tag-emerald",
  neutral: "pill kbd",
};

export default function About() {
  return (
    <SectionReveal id="skills" className="relative py-20 sm:py-24">
      <FloatingPlanets section="skills" />
      <div className="site-container">
        <div className="flex flex-col items-center text-center">
          <SectionEyebrow>Star Map</SectionEyebrow>
          <Reveal as="h1" className="mt-3 section-title text-4xl sm:text-5xl text-[var(--text-strong)]">
            Technical Skills
          </Reveal>
          <Reveal as="p" className="mt-4 max-w-2xl text-[var(--muted-2)]">
            Organized by domain — from core languages to specialized security and ML tooling.
          </Reveal>
        </div>

        <motion.div
          className="mt-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={stagger(0.07, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {skills.map((cat, idx) => (
            <SpotlightCard
              key={cat.category}
              variants={scaleIn}
              lift={4}
              className="glass rounded-[var(--radius-xl)] p-6 hover:border-[var(--stroke-2)] transition-colors overflow-hidden"
            >
              <div className="relative">
                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-lg font-semibold text-[var(--text-strong)]">{cat.category}</h2>
                  <span className="kbd text-[0.65rem] text-[var(--muted-3)]">
                    <span aria-hidden="true">✦ </span>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                {cat.description && (
                  <p className="text-xs text-[var(--muted-2)] mb-4">{cat.description}</p>
                )}
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <motion.span
                      key={item.name}
                      variants={fadeUp}
                      className={`${tagColor[item.color]} px-3 py-1 rounded-full text-xs font-semibold`}
                    >
                      {item.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </SectionReveal>
  );
}
