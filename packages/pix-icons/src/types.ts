import type { ReactNode } from "react";

export type IconVariant = "mono" | "outline" | "solid" | "color";
type Layers = readonly (readonly [fill: string, path: string])[];

export type IconDefinition = {
  id: string;
  label: string;
  category: string;
  grid: number;
  paths: Layers;
  solid?: Layers;
  color?: Layers;
  frames?: Layers[];
  solidFrames?: Layers[];
  colorFrames?: Layers[];
  ms?: number;
};

export type IconGifGridItem = {
  id: string;
  label?: string;
  category?: string;
  group?: string;
  svg: ReactNode;
  solidSvg?: ReactNode;
  colorSvg?: ReactNode;
  motionSvg?: ReactNode;
  motionSolidSvg?: ReactNode;
  motionColorSvg?: ReactNode;
};
