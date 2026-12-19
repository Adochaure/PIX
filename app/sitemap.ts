import type { MetadataRoute } from "next";
import { collections, docs, home, origin } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [home, docs, ...collections].map(({ path }) => ({
    url: new URL(path, origin).href,
  }));
}
