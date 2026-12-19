"use client";

import type { MouseEvent, ReactNode } from "react";

function animatePress(event: MouseEvent<HTMLElement>) {
  if (!(event.target instanceof Element)) return;
  const control = event.target.closest(
    "button:enabled:not(.pix-copy), summary.pix-action, a.pix-action, nav a, footer a",
  );
  if (!control || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Quick taps can end before the browser paints the active state.
  control.animate([
    { scale: "1", easing: "ease-out" },
    { scale: "0.94", offset: 0.2, easing: "ease-in-out" },
    { scale: "1.035", offset: 0.62, easing: "ease-in-out" },
    { scale: "1" },
  ], { duration: 300 });
}

export default function InteractiveMain({ children }: { children: ReactNode }) {
  return (
    <main onClickCapture={animatePress}
      className="mx-auto flex min-h-screen max-w-6xl flex-col bg-[var(--app-bg)] text-[var(--ink)] md:border-x border-[color:var(--app-border)]">
      {children}
    </main>
  );
}
