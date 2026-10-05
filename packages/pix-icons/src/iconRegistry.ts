import type { IconGifGridItem } from "./types";
import { actionIcons } from "./icons_asset/actions";
import { brandIcons } from "./icons_asset/brands";
import { communicationIcons } from "./icons_asset/communication";
import { mediaIcons } from "./icons_asset/media";
import { navigationIcons } from "./icons_asset/navigation";

const categorize = (items: IconGifGridItem[], category: string) =>
  items.map((item) => ({ ...item, category }));

const categorizedBrands = brandIcons.map((item) => ({
  ...item,
  category: item.id.startsWith("char") ? "Characters" : "Brands",
}));

export const iconRegistry: IconGifGridItem[] = [
  ...categorize(communicationIcons, "Communication"),
  ...mediaIcons.map((item) => ({
    ...item,
    category: item.id.startsWith("char") ? "Characters" : "Media",
  })),
  ...categorizedBrands.slice(0, 18),
  ...categorize(navigationIcons, "Navigation"),
  ...categorize(actionIcons, "Actions"),
  ...categorizedBrands.slice(17),
];
