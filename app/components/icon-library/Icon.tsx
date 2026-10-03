import { Children, cloneElement, isValidElement } from "react";
import type { ReactElement } from "react";
import type { IconName } from "./iconTypes";
import { iconRegistry } from "./iconRegistry";

type SvgChildProps = {
  fill?: string;
  color?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

function applyColor(node: React.ReactNode, color: string): React.ReactNode {
  if (!isValidElement<SvgChildProps>(node)) return node;

  const children = Children.map(node.props.children, (child) =>
    applyColor(child, color),
  );

  return cloneElement(node, {
    fill: color,
    color,
    style: { ...node.props.style, fill: color, color },
    children,
  });
}

type IconProps = {
  name: IconName;
  occurrence?: number;
  className?: string;
  color?: string;
};

export default function Icon({
  name,
  occurrence = 0,
  className = "size-6",
  color,
}: IconProps) {
  const matchingIcons = iconRegistry.filter((icon) => icon.id === name);
  const icon = matchingIcons[occurrence];

  if (!icon) {
    return null;
  }

  const svg = color ? applyColor(icon.svg, color) : icon.svg;

  return (
    <span
      className={`inline-flex shrink-0 ${className}`}
      style={color ? { color } : undefined}
      aria-label={icon.label}
      role="img"
    >
      {svg}
    </span>
  );
}
