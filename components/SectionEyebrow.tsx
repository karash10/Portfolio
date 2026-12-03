"use client";

import type { ReactNode } from "react";
import { Reveal } from "./Motion";

/* Small mono label above a section title, e.g. "Mission Log" */
export default function SectionEyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      as="p"
      className={`kbd text-[0.72rem] uppercase tracking-[0.2em] text-[var(--accent)] ${className}`}
    >
      <>
        <span aria-hidden="true">◆ </span>
        {children}
      </>
    </Reveal>
  );
}
