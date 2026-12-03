"use client";

import type { PointerEvent, ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/*
  Interactive card for the space theme:
  - a soft glow that follows the cursor inside the card
  - a bright rim that lights up the border nearest the cursor
  - an optional subtle 3D tilt toward the cursor (`tilt`)
  - a small lift on hover

  Everything is disabled on touch devices and for reduced-motion users, and
  only transform/opacity are animated (the glow layers just change opacity).
*/

const MAX_TILT_DEG = 5;
const TILT_SPRING = { stiffness: 220, damping: 22, mass: 0.4 };

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Parent-driven entrance variants (e.g. scaleIn) so staggers keep working */
  variants?: Variants;
  /** Tilt toward the cursor. Keep for a few hero-level cards only. */
  tilt?: boolean;
  /** Hover lift in px */
  lift?: number;
}

export default function SpotlightCard({
  children,
  className = "",
  variants,
  tilt = false,
  lift = 6,
}: SpotlightCardProps) {
  const reduceMotion = useReducedMotion();
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)", false);
  const interactive = canHover && !reduceMotion;

  // Cursor position inside the card, in px (starts off-card so nothing shows)
  const px = useMotionValue(-1000);
  const py = useMotionValue(-1000);

  // Tilt target, smoothed with a spring
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, TILT_SPRING);
  const rotateY = useSpring(tiltY, TILT_SPRING);

  const glow = useMotionTemplate`radial-gradient(420px circle at ${px}px ${py}px, var(--spot-glow), transparent 70%)`;
  const rim = useMotionTemplate`radial-gradient(220px circle at ${px}px ${py}px, var(--spot-rim), transparent 70%)`;

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!interactive || e.pointerType !== "mouse") return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    px.set(x);
    py.set(y);

    if (tilt) {
      tiltY.set((x / rect.width - 0.5) * 2 * MAX_TILT_DEG);
      tiltX.set(-(y / rect.height - 0.5) * 2 * MAX_TILT_DEG);
    }
  }

  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
  }

  // Snap flat right away on click so a view transition snapshots an untilted card
  function flatten() {
    tiltX.set(0);
    tiltY.set(0);
    rotateX.jump(0);
    rotateY.jump(0);
  }

  return (
    <motion.div
      variants={variants}
      className={`group/spot relative ${className}`}
      style={tilt && interactive ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      whileHover={interactive ? { y: -lift, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } } : undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onClickCapture={flatten}
    >
      {/* Cursor-follow glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background: glow }}
      />
      {/* Cursor-follow rim light (1px border highlight) */}
      <motion.div
        aria-hidden="true"
        className="spot-rim pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background: rim }}
      />
      {children}
    </motion.div>
  );
}
