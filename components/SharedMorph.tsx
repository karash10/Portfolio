"use client";

import { ViewTransition, type ReactNode } from "react";

/*
  Marks an element as one half of a shared-element morph. Render it with the
  same `name` on a list card and on the detail page's header panel, and the
  browser animates the card growing into the panel (and back).

  `default="none"` keeps it from cross-fading on unrelated transitions.
  Names must be unique on screen, so always include the item id.
*/
export default function SharedMorph({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="vt-morph" default="none">
      {children}
    </ViewTransition>
  );
}
