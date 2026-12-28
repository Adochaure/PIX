"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon, iconRegistry } from "pix-icons-lib";
import { IconModal, type GalleryItem } from "../../components/Grid_icon";
import { galleryItem } from "../../components/IconLibrary";
import { matchesWords, normalize } from "../../search";

const slides = [
  { name: "sun", label: "Morning", color: "#b46900" },
  { name: "cloud-sun", label: "Afternoon", color: "#366dae" },
  { name: "moon", label: "Evening", color: "#6948af" },
] as const;

function ArrowDemo() {
  const [page, setPage] = useState(0);
  const [chevrons, setChevrons] = useState(false);
  const slide = slides[page];
  return (
    <section className="mt-7 grid items-center gap-5 border border-[var(--app-border)] bg-[#eef4e5] p-5 sm:grid-cols-2">
      <div>
        <h2>Arrow or chevron?</h2>
        <p className="mt-2 text-sm">Use a full arrow to show direction or a compact chevron to step through a list. Try both on this three-slide preview.</p>
        <div className="mt-3 flex gap-2">
          {["Arrows", "Chevrons"].map((label, index) => (
            <button key={label} className="pix-tab border border-[var(--app-border)]"
              aria-pressed={chevrons === Boolean(index)} onClick={() => setChevrons(Boolean(index))}>{label}</button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-1 border border-[var(--app-border)] bg-white p-3">
        <button className="pix-action" aria-label="Previous slide" onClick={() => setPage((page + slides.length - 1) % slides.length)}>
          <Icon name={chevrons ? "chevron-left" : "arrow-left"} animated={false} />
        </button>
        <div className="flex flex-col items-center gap-2 py-3 text-sm" aria-live="polite">
          <Icon name={slide.name} color={slide.color} animated={false} className="size-12" />
          {slide.label}
        </div>
        <button className="pix-action" aria-label="Next slide" onClick={() => setPage((page + 1) % slides.length)}>
          <Icon name={chevrons ? "chevron-right" : "arrow-right"} animated={false} />
        </button>
      </div>
    </section>
  );
}

const solarSystem = new Set(["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"]);

export default function SetGallery({ ids, slug, preview }: { ids: string[]; slug: string; preview: string }) {
  const skulls = slug === "pixel-skulls";
  const animals = slug === "pixel-animals";
  const planets = slug === "pixel-planets";
  const avatars = slug !== "pixel-arrows";
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [motion, setMotion] = useState(false);
  const [tinted, setTinted] = useState(false);
  const [query, setQuery] = useState("");
  const items = iconRegistry.filter(icon => ids.includes(icon.id));
  const words = normalize(query).split(/ +/).filter(Boolean).map(word => word.length > 3 ? word.replace(/s$/, "") : word);
  const matches = words.length ? items.filter(icon => matchesWords(icon, words)) : items;
  const groups = animals ? [
    { id: "pets", title: "Pets", icons: matches.filter(icon => icon.category === "Pets") },
    { id: "reactions", title: "Animal reactions", icons: matches.filter(icon => icon.category === "Animal Reactions") },
  ] : planets ? [
    { id: "solar-system", title: "Solar System", icons: items.filter(icon => solarSystem.has(icon.id.slice(7))) },
    { id: "fantasy", title: "Imaginary worlds", icons: items.filter(icon => !solarSystem.has(icon.id.slice(7))) },
  ] : [{ id: "icons", title: "", icons: items }];
  const colors = tinted ? { ink: "#47288c", faceColor: "#ffcd82" } : {};
  return (
    <section id="gallery" className="px-4 pb-8 md:px-7">
      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        {animals ? <input type="search" aria-label="Search animals" placeholder="Search cats, frogs, rabbits…"
          className="min-h-11 w-full border border-[var(--ink)] bg-white px-3 sm:w-80"
          value={query} onChange={event => setQuery(event.target.value)} />
          : <h2>{skulls ? "Skull Crew" : planets ? "Solar System" : "Choose a direction"}</h2>}
        <div className="flex flex-wrap gap-2">
          {skulls && <button className={`pix-action ${tinted ? "primary" : ""}`} aria-pressed={tinted}
            onClick={() => setTinted(!tinted)}>
            <span aria-hidden className="size-4 border-4 border-[#47288c] bg-[#ffcd82]" />
            Violet &amp; peach
          </button>}
          <button className="pix-action primary" aria-pressed={motion} disabled={!matches.length} onClick={() => setMotion(!motion)}>
            <Icon name={motion ? "pause" : "play"} animated={false} className="size-4" />
            {motion ? "Show stills" : "Animate all"}
          </button>
        </div>
      </div>
      {animals && <p className="sr-only" role="status">{matches.length} animals</p>}
      {!matches.length && <p className="border border-dashed p-6 text-center">No animals found. <button className="underline" onClick={() => setQuery("")}>Clear search</button></p>}
      {groups.filter(group => group.icons.length).map(group => (
        <div key={group.id} id={group.id} className="scroll-mt-20">
          {group.title && group.id !== "solar-system" && <h2 className="mb-3 mt-4">{group.title} · {group.icons.length}</h2>}
          <ul className={`grid border-t border-l border-[var(--app-border)] ${
            group.id === "solar-system" ? "grid-cols-3 lg:grid-cols-9" :
            group.id === "fantasy" ? "grid-cols-2 sm:grid-cols-4 lg:grid-cols-8" :
            group.id === "reactions" ? "grid-cols-2 sm:grid-cols-4 lg:grid-cols-7" :
            avatars ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-3"
          }`}>
            {group.icons.map(source => {
              const item = { ...galleryItem(source, avatars && !tinted ? "color" : "mono", true), ...colors };
              const name = animals
                ? item.id.replace(/^avatar-(pet|animal)-/, "").replaceAll("-", " ")
                : avatars ? (item.label ?? item.id).split(",")[0] : item.id.replaceAll("-", " ");
              return (
                <li key={item.id} data-set-item={item.id} id={item.id}
                  className="flex scroll-mt-20 flex-col border-r border-b border-[var(--app-border)] bg-white target:outline-2 target:-outline-offset-2 target:outline-[#579020]">
                  <button className={`flex flex-1 flex-col items-center gap-2 px-2 py-4 hover:bg-[#eef8df] focus-visible:bg-[#eef8df] sm:py-5 ${planets ? "" : "sm:px-4"}`}
                    aria-label={`Customize ${name}`} onClick={() => setSelected(item)}>
                    <span style={{ color: colors.ink, "--avatar-ink": colors.ink, "--avatar-face": colors.faceColor } as React.CSSProperties}
                      className={`flex items-center justify-center [&>svg]:size-full ${planets ? "size-16 sm:size-20" : avatars ? "size-20 sm:size-24" : "size-12"}`}>
                      {motion && !selected ? item.svg : !tinted && (animals || planets || item.id === preview) ? (
                        <Image unoptimized alt={skulls ? "Rift, a hooded pixel skull in round sunglasses" : avatars ? `${name} pixel art` : "Right-pointing pixel arrow"}
                          src={`/examples/${item.id}.png`} width={128} height={128} className="size-full [image-rendering:pixelated]" />
                      ) : item.stillSvg}
                    </span>
                    <span className="text-balance text-sm font-semibold capitalize sm:text-base">{name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <p className="mt-4 text-sm">Select {skulls ? "a portrait" : "an icon"} to change {avatars ? "colors in Mono" : "the ink color"}, set animation speed or copy the React code. PNG saves a still. SVG and GIF support motion.</p>
      {!avatars && <ArrowDemo />}
      {selected && <IconModal item={selected} onClose={() => setSelected(null)}
        shareUrl={`${window.location.origin}${window.location.pathname}#${selected.id}`} />}
    </section>
  );
}
