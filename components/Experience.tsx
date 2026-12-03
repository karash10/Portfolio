"use client";

import { motion } from "framer-motion";
import {
  experience,
  education,
  achievements,
  certifications,
} from "@/data/portfolio";
import { SectionReveal, Reveal, fadeUp, stagger, slideLeft, slideRight } from "./Motion";
import FloatingPlanets from "./FloatingPlanets";
import SectionEyebrow from "./SectionEyebrow";
import SpotlightCard from "./SpotlightCard";

export default function Experience() {
  return (
    <SectionReveal id="experience" className="relative py-20 sm:py-24">
      <FloatingPlanets section="experience" />
      <div className="site-container">
        <motion.div variants={slideLeft}>
          <SectionEyebrow>Flight Path</SectionEyebrow>
          <Reveal as="h2" className="mt-3 section-title text-3xl sm:text-4xl text-[var(--text-strong)] mb-8">
            Experience
          </Reveal>

          {/* Timeline: a glowing flight line with a checkpoint per role */}
          <motion.ol
            className="relative max-w-4xl list-none space-y-6 pl-8 sm:pl-10"
            variants={stagger(0.1)}
          >
            <span
              aria-hidden="true"
              className="absolute left-3 top-3 bottom-3 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--accent-2)] to-transparent opacity-50"
            />
            {experience.map((exp) => (
              <motion.li key={exp.title} variants={fadeUp} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[26px] sm:-left-[34px] h-3 w-3 rounded-full bg-[var(--accent)] shadow-[0_0_0_4px_var(--bg-0),0_0_14px_var(--accent)]"
                />
                <SpotlightCard
                  lift={3}
                  className="glass rounded-[var(--radius-xl)] p-6 hover:border-[var(--stroke-2)] transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-[var(--text-strong)]">{exp.title}</h3>
                      <p className="text-[var(--muted-2)]">{exp.org}</p>
                    </div>
                    <span className="pill kbd px-3 py-1 text-[0.72rem] shrink-0 self-start">
                      {exp.period}
                    </span>
                  </div>

                  {exp.paperLink && (
                    <a
                      href={exp.paperLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent)] hover:text-[var(--text-strong)] transition-colors"
                    >
                      View Paper
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                  )}

                  <ul className="mt-4 space-y-2.5">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--muted)] leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-60 shrink-0" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.li>
            ))}
          </motion.ol>
        </motion.div>

        <motion.div variants={slideRight} className="mt-10">
          <Reveal as="h2" className="section-title text-3xl sm:text-4xl text-[var(--text-strong)] mb-8">
            Education
          </Reveal>

          <motion.div className="grid grid-cols-1 gap-6" variants={stagger(0.1)}>
            {education.map((edu) => (
              <motion.div
                key={edu.degree}
                variants={fadeUp}
                className="glass rounded-[var(--radius-xl)] p-6 hover:border-[var(--stroke-2)] transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--text-strong)]">{edu.degree}</h3>
                    <p className="text-[var(--muted-2)]">{edu.institution}, {edu.location}</p>
                  </div>
                  <span className="pill kbd px-3 py-1 text-[0.72rem] shrink-0 self-start">
                    {edu.period}
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-[var(--text-strong)]">{edu.cgpa}</span>
                    <span className="kbd text-[0.72rem] text-[var(--muted-3)]">CGPA</span>
                  </div>
                  <div className="h-8 w-px bg-[var(--divider)]" />
                  <div className="tag-emerald px-3 py-1 rounded-full text-xs font-semibold">
                    On track
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div variants={slideLeft}>
            <Reveal as="h2" className="section-title text-3xl sm:text-4xl text-[var(--text-strong)] mb-8">
              Achievements
            </Reveal>
            <motion.div className="space-y-4" variants={stagger(0.1)}>
              {achievements.map((a) => (
                <motion.div
                  key={a.title}
                  variants={fadeUp}
                  className="glass rounded-[var(--radius-xl)] p-6 hover:border-[var(--stroke-2)] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 shrink-0" />
                    <h3 className="text-lg font-semibold text-[var(--text-strong)]">{a.title}</h3>
                  </div>
                  <p className="mt-2 text-[var(--muted-2)] text-sm">{a.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div variants={slideRight}>
            <Reveal as="h2" className="section-title text-3xl sm:text-4xl text-[var(--text-strong)] mb-8">
              Certifications
            </Reveal>
            <motion.div className="space-y-4" variants={stagger(0.1)}>
              {certifications.map((cert) => (
                <motion.div
                  key={cert.title}
                  variants={fadeUp}
                  className="glass rounded-[var(--radius-xl)] p-6 hover:border-[var(--stroke-2)] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 shrink-0" />
                    <h3 className="text-lg font-semibold text-[var(--text-strong)]">{cert.title}</h3>
                  </div>
                  <p className="mt-2 text-[var(--muted-2)] text-sm">{cert.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </SectionReveal>
  );
}
