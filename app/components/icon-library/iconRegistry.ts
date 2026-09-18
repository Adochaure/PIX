import type { IconGifGridItem } from "../Grid_icon";
import { actionIcons } from "../icons_asset/actions";
import { brandIcons } from "../icons_asset/brands";
import { communicationIcons } from "../icons_asset/communication";
import { mediaIcons } from "../icons_asset/media";
import { navigationIcons } from "../icons_asset/navigation";

export const iconRegistry: IconGifGridItem[] = [
  ...communicationIcons,
  ...mediaIcons.slice(0, 5),
  ...brandIcons.slice(0, 17),
  ...navigationIcons,
  ...actionIcons,
  ...mediaIcons.slice(5),
  ...brandIcons.slice(17),
];
