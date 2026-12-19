import type { IconDefinition } from "../../types";
import { createIcon } from "../iconFactory";

const definitions: IconDefinition[] = [
  {"id":"bold","label":"bold","category":"Text editing","grid":24,"paths":[["currentColor","M5 2h10v2h-10ZM15 3h2v2h-2ZM5 4h2v18h-2ZM17 4h1v7h-1ZM16 5h1v9h-1ZM18 7h1v1h-1ZM15 10h1v3h-1ZM7 11h8v2h-8ZM17 12h1v9h-1ZM18 13h1v7h-1ZM19 16h1v1h-1ZM16 19h1v2h-1ZM7 20h9v2h-9Z"]]},
  {"id":"italic","label":"italic","category":"Text editing","grid":24,"paths":[["currentColor","M9 3h11v2h-11ZM13 5h3v1h-3ZM13 6h2v2h-2ZM12 8h2v3h-2ZM11 10h1v6h-1ZM12 11h1v3h-1ZM10 13h1v8h-1ZM9 16h1v5h-1ZM8 18h1v3h-1ZM4 19h4v2h-4ZM11 19h4v2h-4Z"]]},
  {"id":"underline","label":"underline","category":"Text editing","grid":24,"paths":[["currentColor","M4 2h2v12h-2ZM18 2h2v12h-2ZM6 13h1v4h-1ZM17 13h1v4h-1ZM5 14h1v2h-1ZM18 14h1v2h-1ZM7 15h1v3h-1ZM16 15h1v3h-1ZM8 16h2v2h-2ZM14 16h2v2h-2ZM10 17h4v2h-4ZM9 18h1v1h-1ZM14 18h1v1h-1ZM3 21h18v2h-18Z"]]},
  {"id":"strikethrough","label":"strikethrough","category":"Text editing","grid":24,"paths":[["currentColor","M10 2h4v2h-4ZM7 3h3v2h-3ZM14 3h3v2h-3ZM6 4h1v6h-1ZM17 4h1v4h-1ZM5 5h1v4h-1ZM7 5h1v1h-1ZM16 5h1v1h-1ZM18 5h1v3h-1ZM7 8h1v5h-1ZM8 9h2v4h-2ZM2 11h5v2h-5ZM10 11h12v2h-12ZM14 13h3v2h-3ZM17 14h1v6h-1ZM16 15h1v1h-1ZM18 15h1v4h-1ZM5 16h2v3h-2ZM7 18h1v3h-1ZM16 18h1v3h-1ZM6 19h1v1h-1ZM8 19h2v2h-2ZM14 19h2v2h-2ZM10 20h4v2h-4Z"]]},
  {"id":"heading","label":"heading","category":"Text editing","grid":24,"paths":[["currentColor","M4 3h2v18h-2ZM18 3h2v18h-2ZM6 11h12v2h-12Z"]]},
  {"id":"quote","label":"quote","category":"Text editing","grid":24,"paths":[["currentColor","M3 5h7v8h-7ZM14 5h7v8h-7ZM6 13h4v1h-4ZM17 13h4v1h-4ZM5 14h4v1h-4ZM16 14h4v1h-4ZM5 15h3v2h-3ZM16 15h3v2h-3ZM4 16h1v3h-1ZM15 16h1v3h-1ZM5 17h2v1h-2ZM16 17h2v1h-2ZM3 18h1v1h-1ZM5 18h1v1h-1ZM14 18h1v1h-1ZM16 18h1v1h-1Z"]]},
  {"id":"list-ordered","label":"list-ordered","category":"Text editing","grid":24,"paths":[["currentColor","M2 3h4v2h-4ZM4 5h2v5h-2ZM9 5h14v2h-14ZM9 11h14v2h-14ZM2 13h5v2h-5ZM5 15h2v2h-2ZM4 16h1v5h-1ZM5 17h1v1h-1ZM9 17h14v2h-14ZM3 18h1v3h-1ZM2 19h1v2h-1ZM5 19h2v2h-2Z"]]},
  {"id":"list-checks","label":"list-checks","category":"Text editing","grid":24,"paths":[["currentColor","M6 3h2v2h-2ZM5 4h1v4h-1ZM1 5h2v2h-2ZM6 5h1v1h-1ZM10 5h13v2h-13ZM3 6h2v3h-2ZM2 7h1v1h-1ZM6 13h2v2h-2ZM5 14h1v4h-1ZM1 15h2v2h-2ZM6 15h1v1h-1ZM10 15h13v2h-13ZM3 16h2v3h-2ZM2 17h1v1h-1Z"]]},
  {"id":"align-left","label":"align-left","category":"Text editing","grid":24,"paths":[["currentColor","M2 3h20v2h-20ZM2 8h13v2h-13ZM2 13h20v2h-20ZM2 18h12v2h-12Z"]]},
  {"id":"align-center","label":"align-center","category":"Text editing","grid":24,"paths":[["currentColor","M2 3h20v2h-20ZM6 8h12v2h-12ZM2 13h20v2h-20ZM6 18h12v2h-12Z"]]}
];

export const textEditingIcons = definitions.map(createIcon);
