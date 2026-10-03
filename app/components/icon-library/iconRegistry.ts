import type { IconGifGridItem } from "../Grid_icon";
import { actionIcons } from "../icons_asset/actions";
import { brandIcons } from "../icons_asset/brands";
import { communicationIcons } from "../icons_asset/communication";
import { mediaIcons } from "../icons_asset/media";
import { navigationIcons } from "../icons_asset/navigation";

const categorize = (items: IconGifGridItem[], category: string) =>
  items.map((item) => ({ ...item, category }));

const categorizedBrands = brandIcons.map((item) => ({
  ...item,
  category: item.id.startsWith("char") ? "Characters" : "Brands",
}));

export const iconRegistry: IconGifGridItem[] = [
  ...categorize(communicationIcons, "Communication"),
  ...categorize(mediaIcons.slice(0, 1), "Media"),
  ...categorize(mediaIcons.slice(1, 3), "Characters"),
  ...categorize(mediaIcons.slice(3, 5), "Media"),
  ...categorizedBrands.slice(0, 17),
  ...categorize(navigationIcons, "Navigation"),
  ...categorize(actionIcons, "Actions"),
  ...categorize(mediaIcons.slice(5), "Media"),
  ...categorizedBrands.slice(17),
];
