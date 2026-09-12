import type { IconGifGridItem } from "./Grid_icon";
import { communicationIcons } from "./icons_asset/communication";
import { mediaIcons } from "./icons_asset/media";
import { brandIcons } from "./icons_asset/brands";
import { navigationIcons } from "./icons_asset/navigation";
import { actionIcons } from "./icons_asset/actions";

const iconItems: IconGifGridItem[] = [
  ...communicationIcons,
  ...mediaIcons.slice(0, 5),
  ...brandIcons.slice(0, 17),
  ...navigationIcons,
  ...actionIcons,
  ...mediaIcons.slice(5),
  ...brandIcons.slice(17),
];

export default iconItems;
