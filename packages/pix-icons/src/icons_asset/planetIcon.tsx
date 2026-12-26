import type { IconName } from "../iconTypes";
import type { IconGifGridItem } from "../types";

type Planet = {
  id: Extract<IconName, `planet-${string}`>;
  label: string;
  tilt: number;
  seconds: number;
  outline: string;
  palette: string[];
  ink: string;
  rows: string[];
};

const ink = "var(--avatar-ink,#0a1920)";
const face = "var(--avatar-face,#eeffd9)";
const radius = 17;
const center = 20;

// Combine runs on the same scan line. Pixel coordinates stay integral at every pose.
function scan(pixels: number[][], count: number) {
  const paths = Array<string>(count).fill("");
  for (const [y, row] of pixels.entries()) {
    for (let x = 0; x < row.length;) {
      const color = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === color) end++;
      if (color >= 0) paths[color] += `M${x} ${y}h${end - x}v1H${x}Z`;
      x = end;
    }
  }
  return paths;
}

function grid(sample: (x: number, y: number, distance: number) => number) {
  return Array.from({ length: center * 2 }, (_, row) =>
    Array.from({ length: center * 2 }, (_, col) => {
      const x = col + 0.5 - center, y = row + 0.5 - center;
      return sample(x, y, Math.hypot(x, y));
    }));
}

const [outline, disc] = scan(grid((_, __, r) => r < radius ? 1 : r < radius + 1 ? 0 : -1), 2);

// A fixed light from the upper left keeps the sphere still as its surface turns.
const lighting = scan(grid((x, y, r) => {
  if (r >= radius) return -1;
  const z = Math.sqrt(radius * radius - r * r);
  const light = (0.76 * z - 0.47 * x - 0.44 * y) / radius;
  if (r > 15.8 && light > 0.28) return 0;
  if (r > 16 && light < -0.2) return 4;
  if (light > 0.95) return 1;
  if (light > 0.56) return -1;
  if (light > 0.32) return 2;
  if (light > 0.08) return 3;
  return light > -0.19 ? 4 : 5;
}), 6).map((d, i) => (
  <path key={i} d={d} fill={i < 2 ? "#fffbee" : "#100934"}
    opacity={[0.49, 0.18, 0.13, 0.29, 0.48, 0.67][i]} />
));

function surface({ tilt, seconds, rows, palette, ink: marks }: Planet, mono: boolean, animate: boolean) {
  const width = rows[0].length;
  const angle = tilt * Math.PI / 180;
  const sin = Math.sin(angle), cos = Math.cos(angle);
  // Invert an orthographic projection once. Each subsequent frame advances one
  // column in the map, including across the seam on the back of the planet.
  const projection = grid((x, y, r) => {
    if (r >= radius) return -1;
    const z = Math.sqrt(radius * radius - r * r);
    const longitude = Math.atan2(x * cos + y * sin, z);
    const latitude = Math.asin((y * cos - x * sin) / radius);
    const u = Math.floor(width * (0.5 + longitude / (2 * Math.PI)));
    const v = Math.floor(rows.length * (0.5 + latitude / Math.PI));
    return v * width + u;
  });
  const colors = mono ? [face, ink] : palette;
  const texture = rows.map(row => Array.from(row, c => mono ? Number(marks.includes(c)) : Number(c)));
  const frames = Array.from({ length: animate ? width : 1 }, (_, frame) => {
    const offset = width - Math.sign(seconds) * frame;
    const pixels = projection.map(row => row.map(index => {
      if (index < 0) return -1;
      const pixel = texture[Math.floor(index / width)][(index + offset) % width];
      return pixel === 0 ? -1 : pixel;
    }));
    return scan(pixels, colors.length);
  });
  return colors.slice(1).map((fill, i) => ({
    fill, d: frames[0][i + 1] || "M0 0",
    values: animate ? frames.map(frame => frame[i + 1] || "M0 0").join(";") : undefined,
  }));
}

// The projection is independent of playback speed. Reuse the cached paths
// when changing the duration of the SVG animations.
function paths(layers: ReturnType<typeof surface>, seconds?: number) {
  return layers.map(({ fill, d, values }, i) => (
    <path key={i} fill={fill} d={d}>
      {values && <animate attributeName="d" calcMode="discrete" repeatCount="indefinite"
        dur={`${seconds}s`} values={values} />}
    </path>
  ));
}

const reducedMotion = `
  .pix-planet-still { display: none }
  @media (prefers-reduced-motion: reduce) {
    .pix-planet-spin { display: none }
    .pix-planet-still { display: inline }
  }`;

export function createPlanet(planet: Planet): IconGifGridItem {
  // Generate the full turn only when this specific motion variant is rendered.
  function artwork(mono: boolean, animated: boolean) {
    let still: ReturnType<typeof surface> | undefined;
    let spin: ReturnType<typeof surface> | undefined;
    function PlanetArtwork({ speed = 1 }: { speed?: number }) {
      still ??= surface(planet, mono, false);
      const base = paths(still);
      if (animated) spin ??= surface(planet, mono, true);
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"
          viewBox="0 0 40 40" shapeRendering="crispEdges">
          <path fill={mono ? ink : planet.outline} d={outline} />
          <path fill={mono ? face : planet.palette[0]} d={disc} />
          {spin ? (
            <>
              <style>{reducedMotion}</style>
              <g className="pix-planet-still">{base}</g>
              <g className="pix-planet-spin">{paths(spin, Math.abs(planet.seconds) / speed)}</g>
            </>
          ) : base}
          {!mono && lighting}
        </svg>
      );
    }
    return <PlanetArtwork />;
  }
  return {
    id: planet.id, label: planet.label, category: "Planets",
    svg: artwork(true, false), colorSvg: artwork(false, false),
    motionSvg: artwork(true, true), motionColorSvg: artwork(false, true),
  };
}
