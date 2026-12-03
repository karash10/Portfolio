"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { addTransitionType, startTransition, type ComponentProps } from "react";

/*
  A next/link that tags its navigation with a view-transition type, so the
  destination page can animate according to where the user came from:

    nav-forward  going deeper   (home -> projects, project card -> detail)
    nav-back     coming back    (detail -> projects)
    nav-lateral  sibling page   (header links)  -> simple cross-fade

  Next 16.0 doesn't have the `transitionTypes` prop on <Link> (added in
  16.2), so we intercept the navigation and run router.push() inside
  startTransition + addTransitionType instead. Modified clicks (Ctrl/Cmd,
  middle-click) never reach onNavigate, so those keep working normally.
*/

export type NavTransitionType = "nav-forward" | "nav-back" | "nav-lateral";

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  transitionType?: NavTransitionType;
};

export default function TransitionLink({
  href,
  transitionType = "nav-lateral",
  onNavigate,
  ...props
}: TransitionLinkProps) {
  const router = useRouter();

  return (
    <Link
      href={href}
      {...props}
      onNavigate={(e) => {
        onNavigate?.(e);
        e.preventDefault();
        startTransition(() => {
          addTransitionType(transitionType);
          router.push(href);
        });
      }}
    />
  );
}
