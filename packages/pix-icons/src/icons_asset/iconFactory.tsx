import { cloneElement, isValidElement } from "react";
import type { IconDefinition, IconGifGridItem, IconVariant } from "../types";
import { hasUiMotion, uiMotion } from "./uiMotion";

type Layers = IconDefinition["paths"];

function paths(layers: Layers) {
  return layers.map(([fill, d], index) => <path key={index} fill={fill} d={d} />);
}

function Artwork({ grid, layers, frames, motionId, ms = 800, speed = 1 }: {
  grid: number;
  layers: Layers;
  frames?: Layers[];
  motionId?: string;
  ms?: number;
  speed?: number;
}) {
  const count = frames?.length ?? 0;
  const duration = ms / speed;
  const animation = `pixFrame${count}x${ms}`;
  const step = count ? 100 / count : 0;
  // Blend adjacent poses for at most 85ms, including the wrap back to frame zero.
  const blend = Math.min(step, 8500 / ms);
  const motion = motionId && uiMotion(motionId, layers);
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"
      viewBox={`0 0 ${grid} ${grid}`} shapeRendering={motion ? "geometricPrecision" : "crispEdges"}>
      {motion ? (
        <>
          <style>{motion.css}</style>
          {motion.parts.map((part, index) => (
            <g key={index} className={part.className}
              style={part.duration && speed !== 1 ? { animationDuration: `${part.duration / speed}ms` } : undefined}>
              {paths(part.paths)}
            </g>
          ))}
        </>
      ) : frames && count > 1 ? (
        <g style={{ isolation: "isolate" }}>
          <style>{`
            @keyframes ${animation} {
              0%, ${step - blend}% {opacity:1}
              ${step}%, ${100 - blend}% {opacity:0}
              100% {opacity:1}
            }
            @media (prefers-reduced-motion: reduce) {
              .pix-frame { animation:none !important }
            }
          `}</style>
          {frames.map((frame, index) => (
            <g key={index} className="pix-frame" opacity={index === 0 ? 1 : 0}
              style={{
                // Shared pixels stay opaque as the two frame weights add up to one.
                mixBlendMode: "plus-lighter",
                animation: `${animation} ${duration}ms linear ${(index-count)*duration/count}ms infinite`,
              }}>
              {paths(frame)}
            </g>
          ))}
        </g>
      ) : paths(layers)}
    </svg>
  );
}

export function createIcon(icon: IconDefinition): IconGifGridItem {
  function draw(layers?: Layers) {
    return layers && <Artwork grid={icon.grid} layers={layers} />;
  }

  function animate(layers?: Layers, frames?: Layers[]) {
    if (!layers || (!frames && !hasUiMotion(icon.id))) return;
    return <Artwork grid={icon.grid} layers={layers} frames={frames}
      motionId={frames ? undefined : icon.id} ms={icon.ms} />;
  }

  return {
    id: icon.id,
    label: icon.label,
    category: icon.category,
    svg: draw(icon.paths),
    solidSvg: draw(icon.solid),
    colorSvg: draw(icon.color),
    motionSvg: animate(icon.paths, icon.frames),
    motionSolidSvg: animate(icon.solid, icon.solidFrames),
    motionColorSvg: animate(icon.color, icon.colorFrames),
  };
}

export function selectArtwork(item: IconGifGridItem, variant: IconVariant, animated: boolean, speed = 1) {
  let still = item.svg, motion = item.motionSvg;
  if (variant === "solid" && item.solidSvg) {
    still = item.solidSvg;
    motion = item.motionSolidSvg;
  } else if (variant === "color" && item.colorSvg) {
    still = item.colorSvg;
    motion = item.motionColorSvg;
  }
  if (!animated || !motion) return still;
  // Keep the registry immutable and preserve gallery identity checks at normal speed.
  if (speed === 1 || !Number.isFinite(speed) || speed <= 0) return motion;
  return isValidElement<{ speed?: number }>(motion) && typeof motion.type !== "string"
    ? cloneElement(motion, { speed }) : motion;
}
