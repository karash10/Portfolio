"use client";

import { ViewTransition, type ReactNode } from "react";

/*
  Wrap each page's <main> in this. The animation depends on the transition
  type that TransitionLink attached to the navigation:

    nav-forward  new page slides in from the right, old one out to the left
    nav-back     the reverse
    nav-lateral  simple cross-fade (sibling pages have no spatial depth)

  Anything without a type (browser back button, hash links, first load)
  resolves to "none", so nothing animates by surprise. The CSS classes live
  in app/globals.css under "View transitions".

  Keep this in page components, not in the layout: layouts persist across
  navigations, so enter/exit would never fire there.
*/
const enter = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  "nav-lateral": "vt-fade-in",
  default: "none",
};

const exit = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  "nav-lateral": "vt-fade-out",
  default: "none",
};

export default function DirectionalTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={enter} exit={exit} default="none">
      {children}
    </ViewTransition>
  );
}
