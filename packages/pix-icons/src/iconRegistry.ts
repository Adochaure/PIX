import type { IconGifGridItem } from "./types";
import { accessibilityIcons } from "./icons_asset/categories/accessibility";
import { accountsAndSecurityIcons } from "./icons_asset/categories/accounts-and-security";
import { aiIcons } from "./icons_asset/categories/ai";
import { aiInterfacesIcons } from "./icons_asset/categories/ai-interfaces";
import { aiPlatformsIcons } from "./icons_asset/categories/ai-platforms";
import { analyticsIcons } from "./icons_asset/categories/analytics";
import { animalReactionIcons } from "./icons_asset/categories/animal-reactions";
import { animeOriginalsIcons } from "./icons_asset/categories/anime-originals";
import { audioAndVideoIcons } from "./icons_asset/categories/audio-and-video";
import { birdsAndPigsIcons } from "./icons_asset/categories/birds-and-pigs";
import { christmasIcons } from "./icons_asset/categories/christmas";
import { cloudAndDatabasesIcons } from "./icons_asset/categories/cloud-and-databases";
import { comicHeroesIcons } from "./icons_asset/categories/comic-heroes";
import { connectivityIcons } from "./icons_asset/categories/connectivity";
import { coreIcons } from "./icons_asset/categories/core";
import { coreBrandsAndServicesIcons } from "./icons_asset/categories/core-brands-and-services";
import { designAndProductivityIcons } from "./icons_asset/categories/design-and-productivity";
import { designToolsIcons } from "./icons_asset/categories/design-tools";
import { developerPlatformsIcons } from "./icons_asset/categories/developer-platforms";
import { developerToolsIcons } from "./icons_asset/categories/developer-tools";
import { devicesIcons } from "./icons_asset/categories/devices";
import { everydayActionsIcons } from "./icons_asset/categories/everyday-actions";
import { filesAndStorageIcons } from "./icons_asset/categories/files-and-storage";
import { formsAndFiltersIcons } from "./icons_asset/categories/forms-and-filters";
import { handSignsIcons } from "./icons_asset/categories/hand-signs";
import { languagesAndFrameworksIcons } from "./icons_asset/categories/languages-and-frameworks";
import { layoutAndWindowsIcons } from "./icons_asset/categories/layout-and-windows";
import { locationAndTravelIcons } from "./icons_asset/categories/location-and-travel";
import { messagingIcons } from "./icons_asset/categories/messaging";
import { navigationIcons } from "./icons_asset/categories/navigation";
import { numberIcons } from "./icons_asset/categories/numbers";
import { petIcons } from "./icons_asset/categories/pets";
import { pixelPortraitsIcons } from "./icons_asset/categories/pixel-portraits";
import { planetIcons } from "./icons_asset/categories/planets";
import { operatingSystemsIcons } from "./icons_asset/categories/operating-systems";
import { playbackIcons } from "./icons_asset/categories/playback";
import { reactionsAndCommunityIcons } from "./icons_asset/categories/reactions-and-community";
import { shoppingAndBillingIcons } from "./icons_asset/categories/shopping-and-billing";
import { skullCrewIcons } from "./icons_asset/categories/skull-crew";
import { smileysIcons } from "./icons_asset/categories/smileys";
import { socialIcons } from "./icons_asset/categories/social";
import { socialAndCommunitiesIcons } from "./icons_asset/categories/social-and-communities";
import { statusAndFeedbackIcons } from "./icons_asset/categories/status-and-feedback";
import { textEditingIcons } from "./icons_asset/categories/text-editing";
import { timeAndTasksIcons } from "./icons_asset/categories/time-and-tasks";
import { toolsIcons } from "./icons_asset/categories/tools";
import { weatherAndNatureIcons } from "./icons_asset/categories/weather-and-nature";
import { workAndLearningIcons } from "./icons_asset/categories/work-and-learning";

export const filledAliases = new Map([
  ["heart-filled", "heart"],
  ["star-filled", "star"],
  ["bookmark-filled", "bookmark"],
]);

// The order here controls both the gallery sections and the icons within them.
const groups = {
  Interface: [
    coreIcons, navigationIcons, everydayActionsIcons, formsAndFiltersIcons,
    layoutAndWindowsIcons, statusAndFeedbackIcons, accountsAndSecurityIcons,
    messagingIcons, reactionsAndCommunityIcons, accessibilityIcons, numberIcons,
  ],
  Media: [audioAndVideoIcons, playbackIcons, designToolsIcons],
  Work: [
    filesAndStorageIcons, textEditingIcons, timeAndTasksIcons,
    analyticsIcons, workAndLearningIcons,
  ],
  Technology: [devicesIcons, connectivityIcons, developerToolsIcons, aiInterfacesIcons],
  Lifestyle: [shoppingAndBillingIcons, locationAndTravelIcons, weatherAndNatureIcons],
  Brands: [
    coreBrandsAndServicesIcons, socialIcons, socialAndCommunitiesIcons,
    aiIcons, aiPlatformsIcons, developerPlatformsIcons, languagesAndFrameworksIcons,
    cloudAndDatabasesIcons, designAndProductivityIcons, toolsIcons, operatingSystemsIcons,
  ],
  Emojis: [smileysIcons, handSignsIcons],
  Avatars: [
    pixelPortraitsIcons, comicHeroesIcons, animeOriginalsIcons, birdsAndPigsIcons,
    christmasIcons, skullCrewIcons, animalReactionIcons, planetIcons, petIcons,
  ],
};

export const iconRegistry: IconGifGridItem[] = Object.entries(groups).flatMap(
  ([group, categories]) => categories.flat().map((item) => ({ ...item, group })),
);
