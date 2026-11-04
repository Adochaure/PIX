import type { IconGifGridItem } from "./types";
import { actionIcons } from "./icons_asset/actions";
import { brandIcons } from "./icons_asset/brands";
import { communicationIcons } from "./icons_asset/communication";
import { newActionsIcons } from "./icons_asset/newActions";
import { newCommunicationIcons } from "./icons_asset/newCommunication";
import { newMediaIcons } from "./icons_asset/newMedia";
import { filesIcons } from "./icons_asset/files";
import { mediaIcons } from "./icons_asset/media";
import { navigationIcons } from "./icons_asset/navigation";
import { peopleIcons } from "./icons_asset/people";

const categorize = (items: IconGifGridItem[], category: string) =>
  items.map((item) => ({ ...item, category }));

const categorizedBrands = brandIcons.map((item) => ({
  ...item,
  category: item.id.startsWith("char") ? "Characters" : "Brands",
}));

export const iconRegistry: IconGifGridItem[] = [
  ...categorize(communicationIcons, "Communication"),
  ...categorize(newCommunicationIcons, "Communication"),
  ...categorize(peopleIcons, "People"),
  ...categorize(filesIcons, "Files"),
  ...mediaIcons.map((item) => ({
    ...item,
    category: item.id.startsWith("char") ? "Characters" : "Media",
  })),
  ...categorize(newMediaIcons, "Media"),
  ...categorizedBrands.slice(0, 18),
  ...categorize(navigationIcons, "Navigation"),
  ...categorize(actionIcons, "Actions"),
  ...categorize(newActionsIcons, "Actions"),
  ...categorizedBrands.slice(17),
];
