import type { CSSProperties } from "react";
import type { IconName } from "./iconTypes";
import { iconRegistry, filledAliases } from "./iconRegistry";
import { selectArtwork } from "./icons_asset/iconFactory";
import type { IconVariant } from "./types";

const byName = new Map(iconRegistry.map(item => [item.id, item]));

type IconProps = {
  name: IconName;
  variant?: IconVariant;
  animated?: boolean;
  /** Playback multiplier. 0.5 is half speed, 2 is double speed. */
  speed?: number;
  occurrence?: number;
  className?: string;
  color?: string;
  faceColor?: string;
};

export default function Icon({
  name,
  variant,
  animated = true,
  speed = 1,
  occurrence = 0,
  className = "size-6",
  color,
  faceColor,
}: IconProps) {
  const base = filledAliases.get(name);
  const icon = byName.get(base ?? name);
  if (!icon || occurrence !== 0) return null;

  const style = { color, "--pix-ink": color, "--avatar-ink": color, "--avatar-face": faceColor } as CSSProperties;
  const selected = base ? "solid" : variant ?? (icon.colorSvg && !color && !faceColor ? "color" : "mono");
  return (
    <span className={`inline-flex shrink-0 ${className}`} style={style}
      aria-label={name} role="img">
      {selectArtwork(icon, selected, animated, speed)}
    </span>
  );
}
