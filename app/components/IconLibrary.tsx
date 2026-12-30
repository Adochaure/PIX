"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon, iconRegistry, selectArtwork, type IconGifGridItem, type IconName, type IconVariant } from "pix-icons-lib";
import { aliases, hasAnimation, interfaceSection, normalize, searchItems } from "../search";
import Grid_icon, { type GalleryItem } from "./Grid_icon";
import IconSearch from "./IconSearch";
import { haptic } from "./haptics";

const groups = [...new Set(iconRegistry.map((item) => item.group ?? "Other"))];
const animatedGroups = new Set(iconRegistry.filter(hasAnimation).map(item => item.group));
const styles = ["All styles", "Mono", "Outline", "Solid", "Color"] as const;
const categoryIcons: Record<string, IconName> = {
  All: "grid", Interface: "monitor", Media: "play", Work: "briefcase",
  Technology: "cpu", Lifestyle: "leaf", Brands: "globe", Emojis: "smile", Avatars: "user",
};
const featured: Record<string, IconName> = {
  Interface: "heart",
  Media: "volume",
  Work: "folder-open",
  Technology: "bot",
  Lifestyle: "sun",
  Brands: "buy-me-a-coffee",
  Emojis: "emoji-joy",
  Avatars: "avatar-ember",
};

type Style = typeof styles[number];
const styleIcons: Record<Style, IconName> = {
  "All styles": "layers", Mono: "contrast", Outline: "heart", Solid: "heart", Color: "palette",
};

function StyleMenu({ style, onChange, animatedOnly, onAnimatedOnly }: {
  style: Style;
  onChange: (style: Style) => void;
  animatedOnly: boolean;
  onAnimatedOnly?: (value: boolean) => void;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  function dismiss() {
    if (menu.current) menu.current.open = false;
    trigger.current?.focus();
  }

  useEffect(() => {
    function closeOutside(event: Event) {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) {
        menu.current.open = false;
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  return (
    <details ref={menu} className="group relative" onKeyDown={event => {
      if (event.key === "Escape") dismiss();
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const panel = event.currentTarget;
      panel.open = true;
      const options = Array.from(panel.querySelectorAll<HTMLElement>("button, input"));
      const index = options.indexOf(document.activeElement as HTMLElement);
      const next = index < 0 ? styles.indexOf(style) : index + (event.key === "ArrowDown" ? 1 : -1);
      options[(next + options.length) % options.length]?.focus();
    }}>
      <summary ref={trigger} className="pix-action cursor-pointer list-none whitespace-nowrap group-open:border-black [&::-webkit-details-marker]:hidden">
        <Icon name={styleIcons[style]} variant={style === "Solid" ? "solid" : "mono"} animated={false} className="size-4" />
        {style}
        {animatedOnly && <span className="size-2 bg-[#518e1a]"><span className="sr-only">Animated only</span></span>}
        <Icon name="chevron-down" animated={false} className="size-4 group-open:rotate-180" />
      </summary>
      <div className="absolute left-0 top-full z-30 mt-2 w-48 border-2 border-[var(--ink)] bg-[var(--app-bg)] p-1 shadow-[4px_4px_0_var(--ink)]">
        <div role="group" aria-label="Icon style">
          {styles.map(option => (
            <button type="button" key={option} aria-pressed={style === option}
              className="flex min-h-11 w-full items-center gap-3 px-3 text-control font-medium hover:bg-black/5 aria-pressed:bg-[var(--accent)]"
              onClick={() => {
                if (style !== option) haptic("select");
                onChange(option);
                dismiss();
              }}>
              <Icon name={styleIcons[option]} variant={option === "Solid" ? "solid" : "mono"} animated={false} className="size-5" />
              {option}
              {style === option && <Icon name="check" animated={false} className="ml-auto size-4" />}
            </button>
          ))}
        </div>
        {onAnimatedOnly && <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-3 border-t border-[var(--app-border)] px-3 text-caption font-medium hover:bg-black/5">
          <input type="checkbox" className="size-4 shrink-0 accent-[var(--ink)]" checked={animatedOnly}
            onChange={event => {
              onAnimatedOnly(event.target.checked);
              haptic("select");
            }} />
          Animated only
        </label>}
      </div>
    </details>
  );
}

export function galleryItem(item: IconGifGridItem, variant: IconVariant, motion: boolean): GalleryItem {
  const stillSvg = selectArtwork(item, variant, false);
  const moving = selectArtwork(item, variant, true);
  const suffix = variant === "solid" || variant === "outline" ? ` (${variant})` : "";
  return {
    ...item,
    source: item,
    variant,
    label: (item.label ?? item.id) + suffix,
    hasMotion: moving !== stillSvg,
    animated: motion && moving !== stillSvg,
    stillSvg,
    svg: motion ? moving : stillSvg,
  };
}

function previewVariant(source: IconGifGridItem, sample: GalleryItem, playAll: boolean) {
  let variant = sample.variant;
  if (variant === "solid" && !source.solidSvg) variant = "mono";
  if (variant === "color" && !source.colorSvg) variant = "mono";
  if (variant === "outline" && !source.solidSvg) variant = "mono";
  return {
    ...galleryItem(source, variant, sample.animated || playAll),
    ink: sample.ink,
    faceColor: sample.faceColor,
  };
}

function variantExamples(item: IconGifGridItem) {
  const examples: GalleryItem[] = [];
  function add(variant: IconVariant, title: string, animated = false) {
    const card = galleryItem(item, variant, animated);
    if (animated && !card.hasMotion) return;
    examples.push({ ...card, example: title, label: `${item.label ?? item.id} · ${title}` });
  }

  // Paired icons use the same base drawing for mono and outline.
  const base = item.solidSvg ? "outline" : "mono";
  add(base, item.solidSvg ? "Outline" : "Mono");
  if (item.solidSvg) add("solid", "Solid");
  if (item.id === "heart") {
    examples.push({
      ...galleryItem(item, "solid", true),
      example: "Red heart",
      label: "Animated red heart",
      ink: "#dc263f",
    });
  }
  if (item.colorSvg) add("color", "Color");

  const avatar = item.group === "Avatars";
  const title = avatar ? "Violet & peach" : "Violet";
  examples.push({
    ...galleryItem(item, "mono", false),
    example: title,
    label: `${item.label ?? item.id} · ${title}`,
    ink: "#6241c8",
    faceColor: avatar ? "#ffca78" : undefined,
  });

  add(base, item.solidSvg ? "Outline motion" : "Mono motion", true);
  if (item.solidSvg) add("solid", "Solid motion", true);
  if (item.colorSvg) add("color", "Color motion", true);
  const palette = [
    ["Coral", "#c65144"], ["Teal", "#087f79"], ["Cobalt", "#365cc5"],
    ["Amber", "#ac6a08"], ["Rose", "#bc4574"], ["Jade", "#287b53"],
    ["Plum", "#84468e"], ["Sky", "#247da5"], ["Copper", "#aa5934"],
  ] as const;
  for (const [example, ink] of palette.slice(0, 11 - examples.length)) {
    examples.push({ ...galleryItem(item, base, false), example, ink, label: `${item.label ?? item.id} · ${example}` });
  }
  return examples;
}

const subscribe = () => () => {};

export default function IconLibrary({ collection, motionOnly = false }: {
  collection?: string;
  motionOnly?: boolean;
}) {
  // Render the same preview on the server and during hydration. The full registry
  // is already available to the interactive gallery, including offscreen artwork.
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const [query, setQuery] = useState("");
  const [selectedCategory, setCategory] = useState("All");
  const category = collection ?? selectedCategory;
  const categories = motionOnly ? groups.filter(group => animatedGroups.has(group)) : groups;
  const byTask = collection === "Interface";
  const [style, setStyle] = useState<typeof styles[number]>("All styles");
  const [playAll, setPlayAll] = useState(false);
  const [animatedOnly, setAnimatedOnly] = useState(false);
  const categoryBar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = categoryBar.current;
    if (!bar) return;
    const strip = bar.firstElementChild!;
    const updateEdges = () => {
      const remaining = bar.scrollWidth - bar.clientWidth - bar.scrollLeft;
      bar.parentElement?.toggleAttribute("data-more-left", bar.scrollLeft > 1);
      bar.parentElement?.toggleAttribute("data-more-right", remaining > 1);
    };
    const resize = new ResizeObserver(updateEdges);
    resize.observe(bar);
    resize.observe(strip);
    bar.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();
    return () => {
      resize.disconnect();
      bar.removeEventListener("scroll", updateEdges);
    };
  }, []);
  const term = normalize(query);
  const matches: { source: IconGifGridItem; cards: GalleryItem[] }[] = [];

  for (const item of searchItems(iconRegistry, term)) {
    if (category !== "All" && category !== item.group) continue;
    if ((style === "Outline" || style === "Solid") && !item.solidSvg) continue;
    if (style === "Color" && !item.colorSvg) continue;
    const alias = aliases.get(item.id);
    const aliasMatch = !!term && alias?.includes(term) && !normalize(item.id).includes(term);

    let variants: IconVariant[];
    if (style === "All styles") {
      if (aliasMatch) variants = ["solid"];
      else if (item.solidSvg) variants = motionOnly || byTask ? ["outline"] : ["outline", "solid"];
      else variants = [item.colorSvg ? "color" : "mono"];
    } else {
      variants = [style.toLowerCase() as IconVariant];
    }

    const cards = variants
      .map(variant => galleryItem(item, variant, true))
      .filter(card => !(motionOnly || animatedOnly) || card.hasMotion);
    if (cards.length) matches.push({ source: item, cards });
  }

  // A single C also occurs inside many unrelated icon names.
  if (term === "c" && (category === "All" || category === "Brands")) {
    const exact = matches.find(({ source }) => source.id === term);
    if (exact) matches.splice(0, matches.length, exact);
  }

  const sections: { group: string; heading?: string; items: GalleryItem[][]; examples: GalleryItem[] }[] = [];
  if (term && matches.length) {
    // Keep relevance order across collections and avoid re-packing pairs of variants.
    sections.push({ group: "Search", items: matches.flatMap(({ cards }) => cards.map(card => [card])), examples: [] });
  }
  for (const group of term ? [] : categories) {
    const results = matches.filter(({ source }) => (source.group ?? "Other") === group);
    if (!results.length) continue;
    const items = results.map(({ cards }) => cards);
    if (motionOnly) {
      sections.push({ group, heading: group, items, examples: [] });
      continue;
    }
    if (byTask) {
      const tasks = new Map<string, GalleryItem[][]>();
      for (const { source, cards } of results) {
        const task = interfaceSection(source);
        if (!tasks.has(task)) tasks.set(task, []);
        tasks.get(task)!.push(cards);
      }
      for (const [heading, icons] of tasks) {
        sections.push({ group, heading, items: icons, examples: [] });
      }
      continue;
    }
    if (sections.length && !["Brands", "Emojis", "Avatars"].includes(group)) {
      sections[sections.length - 1].items.push(...items);
      continue;
    }
    const sample = results.find(({ source }) => source.id === featured[group])
      ?? results.find(({ source }) => source.solidSvg || source.motionColorSvg)
      ?? results[0];
    if (collection === "Emojis") {
      for (const name of new Set(results.map(({ source }) => source.category))) {
        const subset = items.filter(([icon]) => icon.category === name);
        sections.push({ group, heading: name, items: subset,
          examples: sections.length ? [] : variantExamples(sample.source) });
      }
      continue;
    }
    sections.push({
      group,
      items,
      examples: sample ? variantExamples(sample.source) : [],
    });
  }

  const filtered = Boolean(query || selectedCategory !== "All" || style !== "All styles" || animatedOnly);

  function reset() {
    categoryBar.current?.scrollTo({ left: 0 });
    setQuery("");
    setCategory("All");
    setStyle("All styles");
    setAnimatedOnly(false);
  }

  return (
      <section id="gallery" tabIndex={-1} className="px-4 pb-14 md:px-7" aria-label="Browse icons">
        <h2 className="sr-only">{collection ? `Browse ${collection} icons` : "Search and preview pixel icons"}</h2>
        {!collection && <div className="category-edges relative border-b border-[var(--app-border)]">
          <div ref={categoryBar} className="overflow-x-auto overscroll-x-contain scroll-px-8 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Icon categories">
            <div className="flex w-max min-w-full gap-1">
              {["All", ...categories].map(group => (
                <button key={group} type="button" aria-pressed={category === group}
                  onClick={event => {
                    if (category !== group) haptic("select");
                    setCategory(group);
                    event.currentTarget.scrollIntoView({ inline: "nearest", block: "nearest" });
                  }}
                  className="pix-tab grow">
                  <Icon name={categoryIcons[group]} animated={false} className={category === group ? "size-4 text-[var(--accent)]" : "size-4"} />
                  {group}
                </button>
              ))}
            </div>
          </div>
        </div>}
        <div className="sticky top-16 z-30 bg-[var(--app-bg)] py-4">
          <span className="sr-only" role="status">
            {matches.length} {matches.length === 1 ? "icon" : "icons"}
          </span>
          <div className="grid grid-cols-2 items-center gap-3 sm:grid-cols-[1fr_minmax(0,2fr)_1fr] [&>details]:justify-self-start">
            <StyleMenu style={style} onChange={setStyle} animatedOnly={animatedOnly} onAnimatedOnly={motionOnly ? undefined : setAnimatedOnly} />
            <IconSearch query={query} onQueryChange={setQuery}
              placeholder={motionOnly ? "Search animated icons" : byTask ? "Search UI icons or tasks" : undefined} />
            <button type="button" aria-pressed={playAll}
              className="pix-action primary min-w-32 justify-self-end whitespace-nowrap disabled:cursor-default disabled:opacity-50"
              disabled={!playAll && !matches.some(({ cards }) => cards.some(card => card.hasMotion))}
              onClick={() => { setPlayAll(!playAll); haptic("select"); }}>
              <Icon name={playAll ? "pause" : "play"} animated={false} className="size-4" />
              {playAll ? "Stop all" : "Animate all"}
            </button>
          </div>
          {filtered && <button className="px-1 py-1 text-caption font-medium text-black/65 underline underline-offset-4 hover:text-black" onClick={reset}>Reset</button>}
        </div>
        {(interactive || sections[0]?.heading ? sections : sections.slice(0, 1)).map(({ group, heading, items, examples }) => (
          <div key={`${category}-${group}-${style}-${animatedOnly}-${heading ?? ""}-${examples[0]?.id}`}>
            {heading && <h2 className="mb-3 mt-5">{heading} · {items.length}</h2>}
            <Grid_icon items={items} previewOnly={!interactive && (!heading || motionOnly)} examples={examples}
              className={heading && !examples.length ? "border-t" : ""} playAll={playAll} previewVariant={previewVariant} />
          </div>
        ))}
        {!matches.length && (
          <div className="flex flex-col items-center gap-3 border border-dashed border-black/30 px-4 py-12 text-center">
            <Icon name="search" animated={false} className="size-9" />
            <h2>No matching icons</h2>
            <p className="text-black/70">Try a shorter name or a different style.</p>
            <button className="pix-action primary" onClick={reset}>Clear search and filters</button>
          </div>
        )}
      </section>
  );
}
