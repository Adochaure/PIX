import type { IconName } from "../iconTypes";
import { createIcon } from "./iconFactory";

export type Sprite = (x: number, y: number, rows: string[]) => void;
export type DrawSprite = (stamp: Sprite, frame: number) => void;

type SpriteOptions = {
  id: IconName;
  label: string;
  category: string;
  grid: number;
  count: number;
  ms: number;
  palette: Record<string, string>;
  ink: string;
};

export function createSpriteIcon({ id, label, category, grid, count, ms, palette, ink }: SpriteOptions,
  draw: DrawSprite) {
  function twoTone(pixel: string) {
    return ink.includes(pixel) ? "var(--avatar-ink,#0a1920)" : "var(--avatar-face,#eeffd9)";
  }

  const poses = Array.from({ length: count }, (_, frame) => {
    const pixels = Array.from({ length: grid }, () => Array<string>(grid).fill("."));
    draw((x, y, rows) => {
      rows.forEach((row, dy) => {
        for (let dx = 0; dx < row.length; dx++) {
          if (row[dx] !== ".") pixels[y + dy][x + dx] = row[dx];
        }
      });
    }, frame);

    // Merge adjacent pixels after recoloring, so both variants share the same poses.
    function layers(fill: (pixel: string) => string) {
      const paths = new Map<string, string>();
      pixels.forEach((row, y) => {
        const colors = row.map(pixel => pixel === "." ? "" : fill(pixel));
        for (let x = 0; x < grid;) {
          const color = colors[x];
          let end = x + 1;
          while (end < grid && colors[end] === color) end++;
          if (color) paths.set(color, (paths.get(color) ?? "") + `M${x} ${y}h${end - x}v1H${x}Z`);
          x = end;
        }
      });
      return Array.from(paths.entries());
    }
    return { mono: layers(twoTone), color: layers(pixel => palette[pixel]) };
  });
  const frames = poses.map(pose => pose.mono);
  const colorFrames = poses.map(pose => pose.color);
  return createIcon({
    id, label, category, grid, ms,
    paths: frames[0], color: colorFrames[0], frames, colorFrames,
  });
}
