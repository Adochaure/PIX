"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Icon, type IconGifGridItem } from "pix-icons";

type IconGifGridProps = {
  items: IconGifGridItem[];
  className?: string;
};

function getSvgMarkup(container: HTMLDivElement | null) {
  const svg = container?.querySelector("svg");

  if (!svg) {
    return null;
  }

  const clone = svg.cloneNode(true) as SVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  return new XMLSerializer().serializeToString(clone);
}

function downloadFile(content: BlobPart, fileName: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

function downloadPng(markup: string, fileName: string) {
  const svgBlob = new Blob([markup], { type: "image/svg+xml" });
  const url = URL.createObjectURL(svgBlob);
  const image = new Image();

  image.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth || 512;
    canvas.height = image.naturalHeight || 512;
    const context = canvas.getContext("2d");

    if (!context) {
      URL.revokeObjectURL(url);
      return;
    }

    context.drawImage(image, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) {
        downloadFile(blob, fileName, "image/png");
      }
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  image.src = url;
}

function IconActions({
  item,
  container,
}: {
  item: IconGifGridItem;
  container: { current: HTMLDivElement | null };
}) {
  const [copied, setCopied] = useState(false);

  function getMarkup() {
    return getSvgMarkup(container.current);
  }

  async function copySvg() {
    const markup = getMarkup();

    if (!markup) {
      return;
    }

    await navigator.clipboard.writeText(markup);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  function saveSvg() {
    const markup = getMarkup();

    if (markup) {
      downloadFile(markup, `${item.id.trim()}.svg`, "image/svg+xml");
    }
  }

  function savePng() {
    const markup = getMarkup();

    if (markup) {
      downloadPng(markup, `${item.id.trim()}.png`);
    }
  }

  const buttonClassName =
    "w-24 shrink-0 border border-[color:var(--app-border)] bg-[var(--app-bg)] px-2 py-2 text-xs text-black hover:bg-[#2d2d2d] hover:text-white";

  return (
    <div className="flex w-full flex-row gap-2 sm:flex-col" aria-label={`${item.label ?? item.id} actions`}>
      <button type="button" className={buttonClassName} onClick={copySvg} title="Copy SVG">
        {copied ? "Copied" : "Copy SVG"}
      </button>
      <button type="button" className={buttonClassName} onClick={saveSvg} title="Download SVG">
        SVG
      </button>
      <button type="button" className={buttonClassName} onClick={savePng} title="Download PNG">
        PNG
      </button>
    </div>
  );
}

function IconCard({
  item,
  onSelect,
}: {
  item: IconGifGridItem;
  onSelect: (item: IconGifGridItem) => void;
}) {
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(item);
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(item)}
      onKeyDown={handleKeyDown}
      className="group relative flex aspect-square flex-col items-center justify-center gap-2 border-r border-b border-[color:var(--app-border)] bg-transparent p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black"
      aria-label={`Open ${item.label ?? item.id} options`}
    >
      <div className="flex h-18 w-18 items-center justify-center sm:h-24 sm:w-24">
        {item.svg}
      </div>
      <span className="pointer-events-none absolute inset-x-1 bottom-1 translate-y-1 truncate bg-[#2d2d2d] px-2 py-1 text-center text-xs text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        {item.label ?? item.id}
      </span>
    </div>
  );
}

function IconModal({
  item,
  onClose,
}: {
  item: IconGifGridItem;
  onClose: () => void;
}) {
  const iconContainer = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const iconName = item.id.trim();
  const usageCode = `<Icon name="${iconName}" className="size-6" />`;

  async function copyUsageCode() {
    await navigator.clipboard.writeText(usageCode);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="relative w-fit max-w-full border border-[color:var(--app-border)] bg-[var(--app-bg)] p-4 text-black shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-label={`${item.label ?? item.id} icon options`}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[color:var(--app-border)] bg-[var(--app-bg)] p-0 text-sm leading-none hover:bg-[#aee16c] hover:text-white [&>span]:flex [&>span]:items-center [&>span]:justify-center [&>span>svg]:block [&>span>svg]:h-4 [&>span>svg]:w-4"
          aria-label="Close icon options"
        >
          <Icon name="close" className="h-4 w-4 shrink-0" />
        </button>
        <p className="mb-4 pr-8 text-sm font-medium">{item.label ?? item.id}</p>
        <div className="grid justify-start gap-3 sm:grid-cols-[auto_auto] sm:items-center">
          <div
            ref={iconContainer}
            className="flex h-36 items-center justify-center border border-[color:var(--app-border)] bg-[#aee16c] [&>svg]:h-28 [&>svg]:w-28"
          >
            {item.svg}
          </div>
          <div className="flex min-w-0 items-center">
            <IconActions item={item} container={iconContainer} />
          </div>
        </div>
        <div className="mt-3 flex w-full items-center border border-[color:var(--app-border)] bg-[#2d2d2d] sm:min-w-[12rem]">
          <code className="min-w-0 flex-1 overflow-x-auto px-3 py-3 text-xs text-white">
            {usageCode}
          </code>
          <button
            type="button"
            onClick={copyUsageCode}
            className="mr-2 flex h-8 w-8 shrink-0 items-center justify-center border border-white/40 bg-white p-0 text-black leading-none hover:bg-[#aee16c] hover:text-black [&>span]:flex [&>span]:items-center [&>span]:justify-center [&>span>svg]:block [&>span>svg]:h-4 [&>span>svg]:w-4"
            title="Copy usage code"
            aria-label="Copy usage code"
          >
            {copied ? <Icon name="done" className="h-4 w-4 shrink-0"/>  : <Icon name="copy" className="h-4 w-4 shrink-0" />}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Grid_icon({ items, className = "" }: IconGifGridProps) {
  const [selectedItem, setSelectedItem] = useState<IconGifGridItem | null>(null);

  return (
    <>
      <div
        className={`grid grid-cols-4 border-t border-l border-[color:var(--app-border)] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 ${className}`}
      >
        {items.map((item, index) => (
          <IconCard
            key={`${item.id}-${index}`}
            item={item}
            onSelect={setSelectedItem}
          />
        ))}
      </div>
      {selectedItem && (
        <IconModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </>
  );
}
