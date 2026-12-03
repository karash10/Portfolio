"use client";

import { MotionConfig } from "framer-motion";

/*
  Honor the OS "reduce motion" setting for every framer-motion animation in
  the app. With reducedMotion="user", transform and layout animations (slides,
  scales, the floating planets' drift) are disabled; opacity fades still play.
*/
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
