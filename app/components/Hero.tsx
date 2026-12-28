import FeaturedLink from "./FeaturedLink";
import { collections, featuredSets, iconCount, tagline } from "../site";
import CopyButton from "./CopyButton";

export default function Hero() {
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
      <CopyButton iconFeedback text="npm install pix-icons-lib" label="Copy install command"
        className="mt-6 flex min-h-12 w-fit items-center justify-center gap-2 bg-[var(--ink)] px-2 font-mono text-[13px] text-white shadow-[4px_4px_0_var(--accent)] sm:px-5 sm:text-base">
        <span className="text-[var(--accent)]">$</span> npm i pix-icons-lib
      </CopyButton>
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
    <nav aria-label="Featured collections" className="grid grid-cols-5 bg-[var(--app-border)] gap-px border-b border-[var(--app-border)]">
      {links.map(({ path, preview, label, count }) => (
        <FeaturedLink key={path} path={path} preview={preview} label={label} count={count} />
      ))}
    </nav>
  );
}
