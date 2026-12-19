import type { IconDefinition } from "../../types";
import { createIcon } from "../iconFactory";

const definitions: IconDefinition[] = [
  {"id":"dashboard","label":"dashboard","category":"Layout and windows","grid":24,"paths":[["currentColor","M1 1h10v2h-10ZM13 1h10v2h-10ZM1 3h2v11h-2ZM9 3h2v11h-2ZM13 3h2v7h-2ZM21 3h2v7h-2ZM15 8h6v2h-6ZM3 12h6v2h-6ZM13 12h10v2h-10ZM13 14h2v9h-2ZM21 14h2v9h-2ZM1 16h10v2h-10ZM1 18h2v5h-2ZM9 18h2v5h-2ZM3 21h6v2h-6ZM15 21h6v2h-6Z"]],"solid":[["currentColor","M1 1h10v13h-10ZM13 1h10v9h-10ZM13 12h10v11h-10ZM1 16h10v7h-10Z"]]},
  {"id":"sidebar-left","label":"sidebar-left","category":"Layout and windows","grid":24,"paths":[["currentColor","M1 3h22v2h-22ZM1 5h2v16h-2ZM7 5h2v16h-2ZM21 5h2v16h-2ZM3 19h4v2h-4ZM9 19h12v2h-12Z"]]},
  {"id":"sidebar-right","label":"sidebar-right","category":"Layout and windows","grid":24,"paths":[["currentColor","M1 3h22v2h-22ZM1 5h2v16h-2ZM15 5h2v16h-2ZM21 5h2v16h-2ZM3 19h12v2h-12ZM17 19h4v2h-4Z"]]},
  {"id":"panel-bottom","label":"panel-bottom","category":"Layout and windows","grid":24,"paths":[["currentColor","M1 3h22v2h-22ZM1 5h2v16h-2ZM21 5h2v16h-2ZM3 13h18v2h-18ZM3 19h18v2h-18Z"]]},
  {"id":"columns","label":"columns","category":"Layout and windows","grid":24,"paths":[["currentColor","M1 3h22v2h-22ZM1 5h2v16h-2ZM8 5h2v16h-2ZM14 5h2v16h-2ZM21 5h2v16h-2ZM3 19h5v2h-5ZM10 19h4v2h-4ZM16 19h5v2h-5Z"]]},
  {"id":"rows","label":"rows","category":"Layout and windows","grid":24,"paths":[["currentColor","M1 3h22v2h-22ZM1 5h2v16h-2ZM21 5h2v16h-2ZM3 8h18v2h-18ZM3 14h18v2h-18ZM3 19h18v2h-18Z"]]},
  {"id":"split-screen","label":"split-screen","category":"Layout and windows","grid":24,"paths":[["currentColor","M1 3h10v2h-10ZM13 3h10v2h-10ZM1 5h2v16h-2ZM9 5h2v16h-2ZM13 5h2v16h-2ZM21 5h2v16h-2ZM3 19h6v2h-6ZM15 19h6v2h-6Z"]]},
  {"id":"fullscreen","label":"fullscreen","category":"Layout and windows","grid":24,"paths":[["currentColor","M2 2h7v2h-7ZM15 2h7v2h-7ZM2 4h2v5h-2ZM20 4h2v5h-2ZM2 15h2v7h-2ZM20 15h2v7h-2ZM4 20h5v2h-5ZM15 20h5v2h-5Z"]]},
  {"id":"exit-fullscreen","label":"exit-fullscreen","category":"Layout and windows","grid":24,"paths":[["currentColor","M7 2h2v7h-2ZM15 2h2v7h-2ZM4 4h2v2h-2ZM18 4h2v2h-2ZM6 5h1v4h-1ZM17 5h1v4h-1ZM5 6h1v3h-1ZM18 6h1v3h-1ZM2 7h3v2h-3ZM19 7h3v2h-3ZM2 15h7v2h-7ZM15 15h7v2h-7ZM5 17h4v2h-4ZM15 17h4v2h-4ZM4 18h1v2h-1ZM19 18h1v2h-1ZM5 19h1v1h-1ZM7 19h2v3h-2ZM15 19h2v3h-2ZM18 19h1v1h-1Z"]]},
  {"id":"window","label":"window","category":"Layout and windows","grid":24,"paths":[["currentColor","M1 3h22v2h-22ZM1 5h2v16h-2ZM5 5h3v2h-3ZM21 5h2v16h-2ZM3 8h18v2h-18ZM3 19h18v2h-18Z"]],"solid":[["currentColor","M1 3h22v2h-22ZM1 5h4v3h-4ZM8 5h15v3h-15ZM5 7h3v1h-3ZM1 8h1v13h-1ZM22 8h1v13h-1ZM2 10h20v11h-20Z"]]}
];

export const layoutAndWindowsIcons = definitions.map(createIcon);
