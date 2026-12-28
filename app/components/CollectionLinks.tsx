import Link from "next/link";
import { animatedGallery, collections } from "../site";

export default function CollectionLinks({ current }: { current?: string }) {
  return (
    <nav aria-label="Pixel icon collections" className="border-t border-[var(--app-border)] px-4 py-7 md:px-7">
      <h2 className="mb-4 text-2xl">{current ? "More icon collections" : "Pixel icons by collection"}</h2>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {collections.filter(item => item.group !== current).map(item => (
          <li key={item.path}>
            <Link href={item.path} prefetch={false}
              className="flex h-full items-center justify-between gap-1 border border-[var(--app-border)] p-3 hover:bg-[var(--accent)]">
              {item.group} <span className="font-mono text-sm">{item.count}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm underline underline-offset-4">
        <Link href="/docs#start">React quick start</Link>
        <Link href="/docs#gallery">Export SVG, PNG or GIF</Link>
        {current !== animatedGallery.label && current !== "Interface" &&
          <Link href={animatedGallery.path} prefetch={false}>{animatedGallery.name}</Link>}
      </div>
    </nav>
  );
}
