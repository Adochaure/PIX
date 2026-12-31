import type { MetadataRoute } from "next";
import { collections, docs, home, origin, sets } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [home, docs, ...collections, ...sets,
    { path: "/about" },
    { path: "/contact" },
    { path: "/privacy-policy" },
    { path: "/terms" },
  ].map(({ path }) => ({
    url: new URL(path, origin).href,
  }));
}
