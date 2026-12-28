import { GIFEncoder, applyPalette, quantize } from "gifenc";

// Index 0 is reserved for transparent pixels, even when the icon uses pure black.
// Keep the original palette unless a shaded or blended frame exceeds GIF's limit.
function indexPixels(rgba: Uint8ClampedArray) {
  let indices = new Uint8Array(rgba.length / 4);
  const palette = [[0, 0, 0]];
  const colors = new Map<number, number>();
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] < 128) continue;
    const key = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];
    let index = colors.get(key);
    if (index === undefined) {
      if (palette.length === 256) {
        const reduced = quantize(rgba, 255);
        indices = applyPalette(rgba, reduced).map((v, j) => rgba[j * 4 + 3] < 128 ? 0 : v + 1);
        return { indices, palette: [[0, 0, 0], ...reduced] };
      }
      index = palette.length;
      colors.set(key, index);
      palette.push([rgba[i], rgba[i + 1], rgba[i + 2]]);
    }
    indices[i / 4] = index;
  }
  return { indices, palette };
}

// Planet surfaces use discrete SVG path sequences. Sample every longitude
// directly, without serializing the full rotation into every rasterized frame.
function planetFrames(svg: SVGSVGElement) {
  const tracks = Array.from(svg.querySelectorAll('animate[attributeName="d"]'), node => {
    const values = node.getAttribute("values")!.split(";");
    const duration = parseFloat(node.getAttribute("dur")!) * 1000;
    const path = node.parentElement!;
    node.remove();
    return { path, values, duration };
  });
  svg.querySelector(".pix-planet-still")?.remove();
  svg.querySelector("style")?.remove();
  return {
    svg, count: tracks[0].values.length, duration: tracks[0].duration,
    seek(frame: number) {
      for (const { path, values } of tracks) path.setAttribute("d", values[frame]);
    },
  };
}

function cssFrames(source: SVGSVGElement, host: HTMLElement) {
  // Isolate the export from gallery styles. An explicit animated download can
  // still be made while the on-screen preview respects reduced motion.
  for (const style of source.querySelectorAll("style")) {
    style.textContent = style.textContent
      .replace(/\(prefers-reduced-motion:\s*reduce\)/g, "not all")
      .replace(/\(prefers-reduced-motion:\s*no-preference\)/g, "all");
  }
  host.attachShadow({ mode: "closed" }).append(source);
  const svg = source.cloneNode(true) as SVGSVGElement;
  svg.querySelectorAll("style").forEach(style => style.remove());
  const original = Array.from(source.querySelectorAll("g"));
  const copies = svg.querySelectorAll("g");
  const tracks = source.getAnimations({ subtree: true }).map(animation => {
    const effect = animation.effect as KeyframeEffect;
    const target = effect.target as SVGGElement;
    const output = copies[original.indexOf(target)];
    animation.pause();
    output.style.removeProperty("animation");
    const style = getComputedStyle(target);
    output.style.transformOrigin = style.transformOrigin;
    output.style.transformBox = style.transformBox;
    return { animation, output, style, duration: effect.getComputedTiming().duration as number };
  });
  const duration = Math.max(0, ...tracks.map(track => track.duration));
  const steps = source.querySelector<SVGGElement>(".pix-pet-strip")?.style.animationTimingFunction.match(/steps\((\d+)/);
  const count = steps ? Number(steps[1]) : Math.max(1, Math.round(duration / 40));
  return {
    svg, count, duration,
    seek(frame: number) {
      // Seek the detached preview clock instead of recording in real time.
      const time = (frame + 0.5) * duration / count;
      for (const { animation } of tracks) animation.currentTime = time;
      for (const { output, style } of tracks) {
        output.style.transform = style.transform;
        output.style.opacity = style.opacity;
      }
    },
  };
}

async function rasterize(svg: SVGSVGElement, ctx: CanvasRenderingContext2D, size: number) {
  const xml = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" }));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(image, 0, 0, size, size);
    return ctx.getImageData(0, 0, size, size).data;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function transparentGif(markup: string, signal: AbortSignal, progress: (percent: number) => void, sizeOverride?: number) {
  const source = new DOMParser().parseFromString(markup, "image/svg+xml").documentElement;
  if (!(source instanceof SVGSVGElement)) throw new Error("Invalid SVG");
  // Scale by an integer so pixel edges stay sharp across the different grids.
  const grid = source.viewBox.baseVal.width;
  const size = sizeOverride ?? grid * Math.max(1, Math.round(192 / grid));
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Canvas unavailable");

  const host = document.createElement("div");
  host.style.cssText = "position:fixed;left:-10000px;top:0;pointer-events:none";
  host.setAttribute("aria-hidden", "true");
  document.body.append(host);
  try {
    const { svg, count, duration, seek } = source.querySelector("animate") ?
      planetFrames(source) : cssFrames(source, host);
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    const gif = GIFEncoder();
    // GIF stores centiseconds. Round frame boundaries to avoid accumulated drift.
    const tick = (frame: number) => Math.round(frame * duration / count / 10);
    for (let frame = 0; frame < count; frame++) {
      signal.throwIfAborted();
      seek(frame);
      const { indices, palette } = indexPixels(await rasterize(svg, ctx, size));
      gif.writeFrame(indices, size, size, {
        palette, transparent: true, transparentIndex: 0, dispose: 2,
        delay: (tick(frame + 1) - tick(frame)) * 10, repeat: count > 1 ? 0 : -1,
      });
      progress(Math.round(100 * (frame + 1) / count));
    }
    gif.finish();
    return gif.bytes();
  } finally {
    host.remove();
  }
}
