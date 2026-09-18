import type { IconName } from "./iconTypes";
import { iconRegistry } from "./iconRegistry";

type IconProps = {
  name: IconName;
  occurrence?: number;
  className?: string;
};

export default function Icon({
  name,
  occurrence = 0,
  className = "",
}: IconProps) {
  const matchingIcons = iconRegistry.filter((icon) => icon.id === name);
  const icon = matchingIcons[occurrence];

  if (!icon) {
    return null;
  }

  return (
    <span className={className} aria-label={icon.label} role="img">
      {icon.svg}
    </span>
  );
}
