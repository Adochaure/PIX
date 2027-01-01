import { Icon } from "pix-icons-lib";
import FeaturedLink from "./FeaturedLink";
import { collections, featuredSets, iconCount, tagline } from "../site";
import CopyButton from "./CopyButton";

async function fetchNpmDownloads(packageName: string): Promise<number | null> {
  const end = new Date();
  const start = new Date(end);
  start.setUTCMonth(start.getUTCMonth() - 18);
  const range = [start, end].map(date => date.toISOString().slice(0, 10)).join(":");
  try {
    const response = await fetch(`https://api.npmjs.org/downloads/point/${range}/${encodeURIComponent(packageName)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const { downloads } = await response.json();
    return Number.isSafeInteger(downloads) && downloads >= 0 ? downloads : null;
  } catch {
    return null;
  }
}

export default async function Hero() {
  const downloads = await fetchNpmDownloads("pix-icons-lib");
  return (
    <section className="pix-hero relative isolate flex flex-col items-center overflow-hidden px-4 text-center">
      <link rel="preload" as="image" href="/Stickman-faces-frame-city-and-nature.png" fetchPriority="high" />
      <h1 className="relative text-hero font-bold text-[var(--ink)] lg:text-[min(5vw,3.75rem)]">
        {tagline}
      </h1>
      <p className="relative mt-3 max-w-[42ch] text-balance text-lead text-black/70 max-[360px]:text-sm">
        {iconCount} icons and avatars for React.<br />
        Download SVGs, PNGs or animated GIFs.
      </p>
      <div className="mt-6 flex whitespace-nowrap shadow-[4px_4px_0_var(--accent)]">
        <CopyButton iconFeedback text="npm install pix-icons-lib" label="Copy install command"
          className="flex min-h-12 items-center justify-center gap-2 bg-[var(--ink)] px-2 font-mono text-[13px] text-white max-[360px]:gap-1 max-[360px]:text-xs sm:px-5 sm:text-base">
          <span className="text-[var(--accent)]">$</span> npm i pix-icons-lib
        </CopyButton>
        {downloads !== null && (
          <span className="flex items-center gap-1 border-2 border-l-0 border-[var(--ink)] bg-white px-2 font-mono text-sm font-bold text-[var(--ink)] sm:px-3">
            <Icon name="download" animated={false} aria-hidden="true" className="size-4" />
            {downloads >= 1000 ? `${Math.floor(downloads / 1000)}k+` : downloads}
            <span className="sr-only"> npm downloads</span>
          </span>
        )}
      </div>
    </section>
  );
}

export function FeaturedSets() {
  const emoji = collections.find(page => page.slug === "emojis")!;
  const links = [
    { ...emoji, preview: "emoji-joy", label: "Emojis" },
    ...featuredSets,
  ];
  return (
    <nav aria-label="Featured collections" className="grid grid-cols-5 bg-[var(--app-border)] gap-px border-t border-[var(--app-border)]">
      {links.map(({ path, preview, label, count }) => (
        <FeaturedLink key={path} path={path} preview={preview} label={label} count={count} />
      ))}
    </nav>
  );
}
