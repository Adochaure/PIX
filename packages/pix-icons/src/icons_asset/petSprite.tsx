import type { IconName } from "../iconTypes";
import type { IconGifGridItem } from "../types";

const size = 48;
const frames = 32;
const common: Record<string, string> = {
  k: "#322138", w: "#fff8e2", c: "#efcfac", p: "#ff9696", r: "#ed4860",
  y: "#ffcc38", o: "#ff822d", l: "#fff599", g: "#80d950", t: "#158b71",
  b: "#46c6f2", u: "#3961c6", v: "#9863db", i: "#ffffff",
};

// All coordinates are in sprite pixels. Stroke rounded limbs between joints so
// that the outline stays the same thickness as the endpoint moves.
export class PetPose {
  pixels = Array.from({ length: size }, () => Array<string>(size).fill("."));

  spot(x: number, y: number, rx: number, ry: number, fill: string) {
    if (rx <= 0 || ry <= 0) return;
    for (let j = Math.max(0, Math.ceil(y - ry)); j <= Math.min(size - 1, y + ry); j++) {
      const half = rx * Math.sqrt(Math.max(0, 1 - ((j - y) / ry) ** 2));
      const start = Math.max(0, Math.ceil(x - half));
      const end = Math.min(size, Math.floor(x + half) + 1);
      if (start < end) this.pixels[j].fill(fill, start, end);
    }
  }

  oval(x: number, y: number, rx: number, ry: number, fill: string, shade = fill) {
    this.spot(x, y, rx + 1.6, ry + 1.6, "k");
    this.spot(x, y, rx, ry, shade);
    if (shade !== fill) this.spot(x - 0.5, y - 1, rx - 0.5, ry - 1, fill);
  }

  line(points: number[], radius: number, fill = "k") {
    for (let i = 2; i < points.length; i += 2) {
      const x = points[i - 2], y = points[i - 1];
      const dx = points[i] - x, dy = points[i + 1] - y;
      const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) * 2));
      for (let j = 0; j <= steps; j++) {
        this.spot(x + dx * j / steps, y + dy * j / steps, radius, radius, fill);
      }
    }
  }

  limb(points: number[], radius: number, fill: string) {
    this.line(points, radius + 1.5);
    this.line(points, radius, fill);
  }

  // Scan-convert ears, beaks, markings and props into the same raster as the body.
  patch(points: number[], fill: string, outline = false) {
    const loop = [...points, points[0], points[1]];
    if (outline) this.line(loop, 1.5);
    for (let y = 0; y < size; y++) {
      const cuts: number[] = [];
      for (let i = 2; i < loop.length; i += 2) {
        const x1 = loop[i - 2], y1 = loop[i - 1], x2 = loop[i], y2 = loop[i + 1];
        if ((y1 > y) !== (y2 > y)) cuts.push(x1 + (y - y1) * (x2 - x1) / (y2 - y1));
      }
      cuts.sort((a, b) => a - b);
      for (let i = 0; i < cuts.length; i += 2) {
        this.pixels[y].fill(fill, Math.max(0, Math.ceil(cuts[i])), Math.max(0, Math.ceil(cuts[i + 1])));
      }
    }
  }

  eye(x: number, y: number, closed = false) {
    if (closed) {
      this.line([x - 2, y, x, y - 1, x + 2, y], 0.9);
    } else {
      this.spot(x, y, 1.8, 2.4, "k");
      this.spot(x, y - 1, 0.6, 0.6, "i");
    }
  }

  eyes(x: number, y: number, gap: number, closed = false) {
    for (const side of [-1, 1]) {
      this.spot(x + side * (gap + 2), y + 3, 2.2, 1.2, "p");
      this.eye(x + side * gap, y, closed);
    }
  }

  smile(x: number, y: number) {
    this.line([x - 2, y, x - 1, y + 1, x + 1, y + 1, x + 2, y], 0.8);
  }

  sparkle(x: number, y: number, fill = "y") {
    this.line([x, y - 2, x, y + 2], 0.8, fill);
    this.line([x - 2, y, x + 2, y], 0.8, fill);
    this.spot(x, y, 0.5, 0.5, "i");
  }
}

const motion = `
  @keyframes pixPetTurn { to { transform: translateY(-${frames * size}px) } }
  @media (prefers-reduced-motion: reduce) { .pix-pet-strip { animation: none !important } }
`;

type Pet = {
  id: Extract<IconName, `avatar-pet-${string}`>;
  label: string;
  ms: number;
  colors: Record<string, string>;
  ink: string;
};

// Draw only requested variants. A single stepped strip keeps all moving parts
// synchronized, including in a standalone SVG exported from the gallery.
export function createPet(pet: Pet, draw: (pose: PetPose, frame: number) => void): IconGifGridItem {
  const palette = { ...common, ...pet.colors };
  function artwork(mono: boolean, animated: boolean) {
    const colors = mono ? Object.fromEntries(Object.keys(palette).map(key => [
      key, key === "k" || pet.ink.includes(key) ? "var(--avatar-ink,#0a1920)" : "var(--avatar-face,#eeffd9)",
    ])) : palette;
    function renderStrip() {
      const paths = new Map<string, string>();
      for (let frame = 0; frame < (animated ? frames : 1); frame++) {
        const pose = new PetPose();
        draw(pose, frame);
        pose.pixels.forEach((row, y) => {
          for (let x = 0; x < size;) {
            const color = colors[row[x]];
            let end = x + 1;
            while (end < size && colors[row[end]] === color) end++;
            if (color) paths.set(color, (paths.get(color) ?? "") + `M${x} ${y + frame * size}h${end - x}v1H${x}Z`);
            x = end;
          }
        });
      }
      return Array.from(paths, ([fill, d]) => <path key={fill} fill={fill} d={d} />);
    }
    let paths: ReturnType<typeof renderStrip> | undefined;
    function PetArtwork({ speed = 1 }: { speed?: number }) {
      paths ??= renderStrip();
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"
          viewBox="0 0 48 48" overflow="hidden" shapeRendering="crispEdges">
          {animated ? (
            <>
              <style>{motion}</style>
              <g className="pix-pet-strip" style={{ animation: `pixPetTurn ${pet.ms / speed}ms steps(${frames}) infinite` }}>
                {paths}
              </g>
            </>
          ) : paths}
        </svg>
      );
    }
    return <PetArtwork />;
  }
  return {
    id: pet.id, label: pet.label, category: "Pets",
    svg: artwork(true, false), colorSvg: artwork(false, false),
    motionSvg: artwork(true, true), motionColorSvg: artwork(false, true),
  };
}
