"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import CopyButton from "./CopyButton";
import { haptic } from "./haptics";
import { track } from "@vercel/analytics";
import { Icon, selectArtwork, type IconGifGridItem, type IconVariant } from "pix-icons-lib";

export type GalleryItem = IconGifGridItem & {
  source: IconGifGridItem;
  variant: IconVariant;
  hasMotion: boolean;
  animated: boolean;
  stillSvg: IconGifGridItem["svg"];
  example?: string;
  ink?: string;
  faceColor?: string;
};

type IconGifGridProps = {
  previewOnly: boolean;
  items: GalleryItem[][];
  examples: GalleryItem[];
  previewVariant: (source: IconGifGridItem, sample: GalleryItem, playAll: boolean) => GalleryItem;
  playAll: boolean;
  className?: string;
};

function previewStyle({ ink, faceColor }: Pick<GalleryItem, "ink" | "faceColor">): CSSProperties | undefined {
  if (!ink && !faceColor) return;
  return {
    color: ink,
    "--pix-ink": ink,
    "--avatar-ink": ink,
    "--avatar-face": faceColor,
  } as CSSProperties;
}

function getSvgMarkup(container: HTMLDivElement | null) {
  const svg = container?.querySelector("svg");

  if (!svg) {
    return null;
  }

  const clone = svg.cloneNode(true) as SVGElement;
  // Carry inherited colors into exports without the preview background.
  if (container?.style.cssText) clone.style.cssText = container.style.cssText;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const size = svg.viewBox.baseVal.width;
  clone.setAttribute("width", String(size));
  clone.setAttribute("height", String(size));

  return new XMLSerializer().serializeToString(clone);
}

function downloadFile(content: BlobPart, fileName: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  // Give the browser time to start reading the blob before releasing it.
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

function downloadPng(markup: string, fileName: string, fail: () => void, ready: (bytes: number) => void, size?: number) {
  const svgBlob = new Blob([markup], { type: "image/svg+xml" });
  const url = URL.createObjectURL(svgBlob);
  const image = new Image();

  image.onerror = () => { URL.revokeObjectURL(url); fail(); };
  image.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = size ?? (image.naturalWidth || 512);
    canvas.height = size ?? (image.naturalHeight || 512);
    const context = canvas.getContext("2d");

    if (!context) {
      fail();
      URL.revokeObjectURL(url);
      return;
    }

    context.imageSmoothingEnabled = false;
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) fail();
      else {
        downloadFile(blob, fileName, "image/png");
        ready(blob.size);
      }
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  image.src = url;
}

// Share one viewport observer across the gallery, even with every category open.
const visibilityHandlers = new Map<Element, (visible: boolean) => void>();
let viewport: IntersectionObserver | undefined;

function watchTile(node: Element, onChange: (visible: boolean) => void) {
  viewport ??= new IntersectionObserver(entries => {
    for (const entry of entries) visibilityHandlers.get(entry.target)?.(entry.isIntersecting);
  });
  visibilityHandlers.set(node, onChange);
  viewport.observe(node);
  return () => {
    viewport?.unobserve(node);
    visibilityHandlers.delete(node);
    if (!visibilityHandlers.size) {
      viewport?.disconnect();
      viewport = undefined;
    }
  };
}

function IconCard({
  playAll,
  item,
  onSelect,
  compact = false,
  pressed,
}: {
  item: GalleryItem;
  playAll: boolean;
  onSelect: (item: GalleryItem) => void;
  compact?: boolean;
  pressed?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const preview = useRef<HTMLSpanElement>(null);

  const [visible, setVisible] = useState(false);
  const autoPlay = playAll && item.animated;
  const resetOnLeave = item.id === "avatar-grinch-santa-hat" ||
    ["Skull Crew", "Animal Reactions", "Planets", "Pets"].includes(item.category ?? "");
  useEffect(() => {
    const node = preview.current;
    if (!autoPlay || !node) return;
    return watchTile(node, setVisible);
  }, [autoPlay]);

  function previewMotion() {
    if (!item.animated || autoPlay) return;
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      onPointerEnter={event => { if (event.pointerType !== "touch") previewMotion(); }}
      onPointerLeave={resetOnLeave ? event => {
        if (!event.currentTarget.matches(":focus-visible")) setPlaying(false);
      } : undefined}
      onFocus={event => { if (event.currentTarget.matches(":focus-visible")) previewMotion(); }}
      onBlur={resetOnLeave ? event => {
        if (!event.currentTarget.matches(":hover")) setPlaying(false);
      } : undefined}
      onAnimationIteration={autoPlay || resetOnLeave ? undefined : event => {
        // The first frame marks the loop boundary. Other frames have staggered starts.
        if ((event.target as Element).matches(".pix-frame:not(:first-of-type)")) return;
        if (!event.currentTarget.matches(":hover, :focus-visible")) setPlaying(false);
      }}
      className={`group relative flex w-full min-w-0 cursor-pointer flex-col items-center justify-center motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black hover:bg-[#e9f8d8] focus-visible:bg-[#e9f8d8] ${compact ? "h-16 gap-1 px-1" : "aspect-square border-r border-b border-[color:var(--app-border)] bg-white/60 p-2"}`}
      aria-pressed={pressed}
      aria-label={compact ? `Preview ${item.example} on icons below` : `Open ${item.label ?? item.id} options`}
    >
      <span aria-hidden="true" ref={preview} style={previewStyle(item)}
        className={`max-w-full transition-opacity duration-100 ease-out group-active:opacity-70 [&>svg]:size-full ${compact ? "size-7" : "size-10 sm:size-12"}`}>
        {(autoPlay ? visible : playing && item.animated) ? item.svg : item.stillSvg}
      </span>
      <span className={compact ? "w-full truncate text-center text-[0.65rem] leading-tight font-medium" : "pointer-events-none absolute inset-x-1 bottom-1 flex justify-center gap-1 bg-[#2d2d2d] px-1 py-0.5 text-center text-caption font-medium text-white opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"}>
        <span className={compact ? "truncate" : "truncate"}>{item.example ?? item.id}</span>
        {!item.example && item.variant === "solid" && <span className="shrink-0 text-[#aee16c]">solid</span>}
      </span>
    </button>
  );
}

export function IconModal({
  item,
  onClose,
  shareUrl,
}: {
  item: GalleryItem;
  onClose: () => void;
  shareUrl?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="icon-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-xl overflow-y-auto border-2 border-[var(--ink)] bg-[var(--app-bg)] p-0 text-[var(--ink)] shadow-[6px_6px_0_var(--ink)]">
      <div className="p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-caption text-black/65">{item.group} / {item.category}</p>
            <h2 id="icon-title" className="wrap-anywhere">{item.id}</h2>
          </div>
          {shareUrl && (
            <CopyButton text={shareUrl} icon="link" label="Copy link to this icon"
              className="ml-auto flex size-11 shrink-0 items-center justify-center gap-2 border border-[var(--app-border)] text-sm font-medium hover:bg-black/5 sm:w-auto sm:px-3">
              <span className="hidden sm:inline">Copy link</span>
            </CopyButton>
          )}
          <button className="grid size-11 shrink-0 place-items-center border border-[var(--app-border)] hover:bg-black/5" onClick={onClose} aria-label="Close preview">
            <Icon name="close" animated={false} className="size-5" />
          </button>
        </div>
        <IconEditor item={item} profile={!!shareUrl} />
      </div>
    </dialog>
  );
}

function IconEditor({ item, profile = false }: {
  item: GalleryItem;
  profile?: boolean;
}) {
  const iconContainer = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<IconVariant>(item.variant === "mono" && item.solidSvg ? "outline" : item.variant);
  const [animate, setAnimate] = useState(item.animated);
  const [speed, setSpeed] = useState(1);
  const [ink, setInk] = useState(item.ink);
  const [face, setFace] = useState(item.faceColor);
  const [dark, setDark] = useState(false);
  const [error, setError] = useState("");
  const [gifProgress, setGifProgress] = useState<number | null>(null);
  const gifJob = useRef<AbortController | null>(null);
  const { source } = item;
  const avatar = item.group === "Avatars";
  const emoji = item.group === "Emojis";
  const [discord, setDiscord] = useState(false);
  const [lastFile, setLastFile] = useState("");
  const previewTracked = useRef(false);
  const exportSize = discord ? 128 : undefined;
  const styles: IconVariant[] = [source.solidSvg ? "outline" : "mono"];
  if (source.solidSvg) styles.push("solid");
  if (source.colorSvg) styles.push("color");

  useLayoutEffect(() => {
    if (!previewTracked.current) {
      track("icon_preview", { icon: source.id, collection: source.group ?? "" });
      previewTracked.current = true;
    }
    return () => gifJob.current?.abort();
  }, [source]);

  const still = selectArtwork(source, variant, false);
  const moving = selectArtwork(source, variant, true, speed);
  const hasMotion = still !== moving;
  const animated = animate && hasMotion;
  const colored = variant === "color";
  const color = colored ? undefined : ink ?? (dark && !avatar ? "#ffffff" : undefined);
  const faceColor = colored ? undefined : face;
  const usageCode = [
    `<Icon name="${source.id}"`,
    `variant="${variant}"`,
    color && `color="${color}"`,
    faceColor && `faceColor="${faceColor}"`,
    `animated={${animated}}`,
    animated && speed !== 1 && `speed={${speed}}`,
    'className="size-6" />',
  ].filter(Boolean).join(" ");

  function markup() {
    return getSvgMarkup(iconContainer.current);
  }

  function record(format: string) {
    return { icon: source.id, collection: source.group ?? "", format, animated: animated && format !== "png" };
  }

  async function download(format: "svg" | "png" | "gif") {
    const content = markup();
    if (!content) return;
    setError("");
    const filename = `${source.id}-${variant}${animated && format === "svg" ? "-animated" : ""}.${format}`;
    function ready(bytes: number) {
      track("download_click", record(format));
      if (emoji) setLastFile(`${format.toUpperCase()} · ${exportSize && format !== "svg" ? "128 × 128 px · " : ""}${bytes.toLocaleString()} bytes`);
    }
    if (format === "svg") {
      downloadFile(content, filename, "image/svg+xml");
      return ready(new Blob([content]).size);
    }
    if (format === "png") return downloadPng(content, filename, () => setError("PNG export failed. Try downloading the SVG."), ready, exportSize);
    if (gifJob.current) return;
    const job = new AbortController();
    gifJob.current = job;
    setGifProgress(0);
    try {
      const { transparentGif } = await import("./transparentGif");
      const data = await transparentGif(content, job.signal, setGifProgress, exportSize);
      if (!job.signal.aborted) {
        downloadFile(data, filename, "image/gif");
        ready(data.byteLength);
      }
    } catch {
      if (!job.signal.aborted) setError("GIF export failed. Try again or download the SVG.");
    } finally {
      gifJob.current = null;
      setGifProgress(null);
    }
  }

  return (
    <>
      <div className={`relative grid place-items-center border border-[var(--app-border)] ${dark ? "bg-[#222922]" : "pix-preview"}`}>
        <div ref={iconContainer} style={previewStyle({ ink: color, faceColor })}
          className="flex h-40 items-center justify-center text-black [&>svg]:size-28">
          {animated ? moving : still}
        </div>
        {profile && avatar && (
          <span aria-label="Profile preview at 32 pixels" role="img" style={previewStyle({ ink: color, faceColor })}
            className="absolute bottom-2 left-2 flex size-8 [&>svg]:size-full">{still}</span>
        )}
        <button type="button" aria-pressed={dark} aria-label="Dark preview background"
          className="absolute right-2 bottom-2 grid size-9 place-items-center border border-black/25 bg-white text-black"
          onClick={() => { setDark(!dark); haptic("select"); }}>
          <Icon name={dark ? "sun" : "moon"} animated={false} className="size-5" />
        </button>
      </div>
      <div className="min-w-0">
        <div className="my-4 grid grid-cols-[auto_1fr] items-center gap-2 sm:grid-cols-[1fr_auto_1fr]">
          <div className="contents">
            <fieldset disabled={colored} className="col-start-1 row-start-2 flex items-center gap-1 justify-self-start text-xs font-medium disabled:opacity-40 disabled:[&_*]:cursor-default sm:row-start-1">
              <label className="flex min-w-9 cursor-pointer flex-col items-center">
                <input type="color" className="h-7 w-9 cursor-pointer" value={color ?? (avatar ? "#0a1920" : "#000000")}
                  onChange={e => setInk(e.target.value)} />
                Ink
              </label>
              {avatar && (
                <label className="flex min-w-9 cursor-pointer flex-col items-center">
                  <input type="color" className="h-7 w-9 cursor-pointer" value={face ?? "#eeffd9"} onChange={e => setFace(e.target.value)} />
                  Face
                </label>
              )}
              <button type="button" aria-label="Reset colors" title="Reset colors"
                disabled={!ink && !face}
                className="grid h-11 w-8 place-items-center hover:bg-black/5 disabled:opacity-30"
                onClick={() => { setInk(undefined); setFace(undefined); }}>
                <Icon name="undo" animated={false} className="size-4" />
              </button>
            </fieldset>
            <div role="group" aria-label="Icon style" className="col-span-full row-start-1 flex justify-self-center border border-[var(--app-border)] sm:col-span-1 sm:col-start-2">
              {styles.map(option => (
                <button key={option} className="pix-tab px-2! capitalize" aria-pressed={variant === option}
                  onClick={() => {
                    if (variant !== option) haptic("select");
                    setVariant(option);
                  }}>{option}</button>
              ))}
            </div>
          </div>
          {hasMotion ? (
            <div role="group" aria-label="Animation" className="col-start-2 row-start-2 flex justify-self-end border border-[var(--ink)] sm:col-start-3 sm:row-start-1">
              {[false, true].map(enabled => (
                <button type="button" key={String(enabled)} aria-pressed={enabled === animated}
                  className="flex min-h-11 items-center gap-1 px-1.5 text-caption font-medium hover:bg-black/5 aria-pressed:bg-[var(--accent)]"
                  onClick={() => {
                    if (enabled !== animated) haptic("select");
                    setAnimate(enabled);
                  }}>
                  {styles.length < 3 && <Icon name={enabled ? "play" : "image"} animated={false} className="size-4 max-sm:hidden!" />}
                  {enabled ? "Animated" : "Static"}
                </button>
              ))}
            </div>
          ) : (
            <span className="col-start-2 row-start-2 justify-self-end whitespace-nowrap text-caption text-black/65 sm:col-start-3 sm:row-start-1">Static only</span>
          )}
        </div>
        {animated && (
          <div role="group" aria-label="Animation speed"
            className="mb-4 flex flex-wrap items-center justify-between gap-2 text-caption">
            <span>Speed</span>
            <div className="flex border border-[var(--ink)]">
              {[0.5, 0.75, 1, 1.5, 2].map(rate => (
                <button key={rate} type="button" aria-pressed={speed === rate}
                  className="min-h-10 min-w-10 px-1.5 font-medium tabular-nums hover:bg-black/5 aria-pressed:bg-[var(--accent)] sm:min-w-14"
                  onClick={() => { setSpeed(rate); haptic("select"); }}>
                  {rate}×
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="flex items-center gap-2 bg-[var(--ink)] p-3 text-white">
          <code className="min-w-0 flex-1 wrap-anywhere">{usageCode}</code>
          <CopyButton key={usageCode} text={usageCode} onCopied={() => track("copy_jsx", record("jsx"))} label={animated ? "Copy animated React code" : "Copy static React code"} className="flex min-h-10 min-w-10 items-center justify-center gap-1 bg-white/10 px-2 text-caption hover:bg-white/20" />
        </div>
        {emoji && <label className="mt-3 flex items-center gap-2 text-sm">
          <input type="checkbox" checked={discord} onChange={event => setDiscord(event.target.checked)} className="size-4 accent-black" />
          128 × 128 px for Discord (PNG and GIF)
        </label>}
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-[1.9fr_1fr_1fr_1fr]">
          <CopyButton key={usageCode} text={markup} onCopied={() => track("copy_svg", record("svg"))} label={animated ? "Copy animated SVG" : "Copy static SVG"}
            className="pix-action primary col-span-3 sm:col-span-1">
            {animated ? "Copy animated SVG" : "Copy static SVG"}
          </CopyButton>
          {(["svg", "png", "gif"] as const).map(format => (
            <button key={format} type="button" className="pix-action px-1! uppercase disabled:cursor-wait"
              aria-label={format === "gif" ? "Download transparent GIF" : `Download ${format.toUpperCase()}`}
              disabled={format === "gif" && gifProgress !== null} onClick={() => download(format)}>
              {format === "gif" && gifProgress !== null ? `${gifProgress}%` : (
                <><Icon name="download" animated={false} className="size-5" />{format}</>
              )}
            </button>
          ))}
        </div>
        <p className="mt-2 text-caption text-black/65" role="status">
          {gifProgress !== null ? "Preparing transparent GIF…" : animated
            ? "GIF loops on a transparent background at the selected speed. PNG is a still image."
            : "GIF and PNG download as still images with transparent backgrounds."}
        </p>
        {lastFile && <p role="status" className="mt-1 text-sm">Last export · {lastFile}</p>}
        {error && <p role="alert" className="mt-2 text-caption text-red-800">{error}</p>}
      </div>
    </>
  );
}

// Every breakpoint has an even column count. Keep adjacent slots together
// so a two-tile variant pair never leaves a hole at the end of a row.
function packTiles(items: GalleryItem[][]) {
  const packed: GalleryItem[][] = [];
  let pending: GalleryItem[] | undefined;
  for (const cards of items) {
    if (cards.length === 2) {
      packed.push(cards);
    } else if (pending) {
      packed.push(pending, cards);
      pending = undefined;
    } else {
      pending = cards;
    }
  }
  if (pending) packed.push(pending);
  return packed;
}

export default function Grid_icon({ items, examples, playAll, previewVariant, previewOnly, className = "" }: IconGifGridProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeExample, setActiveExample] = useState<string>();
  const sample = examples.find(item => item.example === activeExample);
  const tiles = sample
    ? items.map(([item]) => [previewVariant(item.source, sample, playAll)])
    : packTiles(items);

  function toggleExample(item: GalleryItem) {
    haptic("select");
    setActiveExample(current => current === item.example ? undefined : item.example);
  }

  return (
    <>
      {examples.length > 0 && (
        <div className="grid grid-cols-4 border-l border-t border-[var(--app-border)] bg-[#eef4e5] max-sm:[&>button:nth-of-type(n+4)]:hidden sm:grid-cols-6 lg:grid-cols-12 [&>*]:border-r [&>*]:border-b [&>*]:border-[var(--app-border)]"
          role="group" aria-label={`${examples[0].id} variant examples`} data-variant-strip>
          <div className="flex items-center justify-center text-control font-semibold">
            {sample ? (
              <button type="button" className="size-full underline underline-offset-4"
                aria-label="Reset variant preview" onClick={() => toggleExample(sample)}>Reset</button>
            ) : "Variants"}
          </div>
          {examples.map(item => (
            <IconCard key={`${item.id}-${item.example}`} item={item} compact playAll
              pressed={sample === item} onSelect={toggleExample} />
          ))}
        </div>
      )}
      <div
        className={`grid grid-cols-4 border-l border-[color:var(--app-border)] sm:grid-cols-6 lg:grid-cols-12 ${className}`}
      >
        {(previewOnly ? tiles.slice(0, 24) : tiles).map(cards => (
          <div key={cards.map(item => item.example ?? item.variant).join("-") + cards[0].id} className={cards.length === 2 ? "col-span-2 grid grid-cols-2" : "min-w-0"}>
            {cards.map(item => (
              <IconCard key={item.variant} item={item} playAll={(playAll || !!sample?.animated) && !selectedItem} onSelect={setSelectedItem} />
            ))}
          </div>
        ))}
      </div>
      {selectedItem && (
        <IconModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </>
  );
}
