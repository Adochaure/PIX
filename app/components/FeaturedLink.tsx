"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { iconRegistry } from "pix-icons-lib";

export default function FeaturedLink({ path, preview, label, count }: {
  path: string; preview: string; label: string; count: number;
}) {
  const [playing, setPlaying] = useState(false);
  const icon = playing && iconRegistry.find(item => item.id === preview);
  function play() {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  return (
    <Link href={path} prefetch={false} onFocus={play} onBlur={() => setPlaying(false)}
      onMouseEnter={play} onMouseLeave={() => setPlaying(false)}
      className="flex flex-col items-center justify-center gap-1 bg-[var(--app-bg)] py-2 text-xs font-medium hover:bg-[#e8f8d2] sm:text-sm md:flex-row md:gap-2 md:py-3 lg:text-base">
      <span className="flex size-9 [&>svg]:size-full" aria-hidden="true">
        {icon ? icon.motionColorSvg ?? icon.motionSvg : (
          <Image unoptimized alt="" src={`/examples/${preview}.png`} width={36} height={36} className="[image-rendering:pixelated]" />
        )}
      </span>
      {label} <span className="hidden font-mono text-xs text-black/60 md:inline">{count}</span>
    </Link>
  );
}
