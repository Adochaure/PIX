import { iconRegistry } from "pix-icons-lib";
import { z } from "zod";
import { matchesWords, normalize } from "./search";
import { collections, origin } from "./site";

export const searchInput = z.strictObject({
  q: z.string().max(120).optional().describe("Words in the icon name, label, group or category."),
  group: z.enum(collections.map(page => page.slug)).optional().describe("Collection slug."),
  animated: z.boolean().optional().describe("Filter by availability of motion in any style."),
  limit: z.int().min(1).max(100).default(20),
  offset: z.int().min(0).max(iconRegistry.length).default(0),
});

export const searchOutput = z.object({
  total: z.int(),
  offset: z.int(),
  limit: z.int(),
  icons: z.array(z.object({
    id: z.string(), label: z.string(), group: z.string(), category: z.string(),
    animated: z.boolean(), styles: z.array(z.enum(["mono", "outline", "solid", "color"])),
    collectionUrl: z.url(),
  })),
});

export const searchTool = {
  name: "search_icons",
  description: "Search PIX icons and return React icon IDs, supported styles, motion availability and collection links.",
};

export function searchIcons({ q = "", group, animated, limit, offset }: z.output<typeof searchInput>): z.output<typeof searchOutput> {
  const term = normalize(q);
  const words = term.split(/ +/).filter(Boolean);
  const hits = iconRegistry.filter(item => {
    if (group && group !== item.group?.toLowerCase()) return false;
    if (animated !== undefined && animated !== Boolean(item.motionSvg || item.motionSolidSvg || item.motionColorSvg)) return false;
    if (term === "c" && (!group || group === "brands")) return item.id === "c";
    return !words.length || matchesWords(item, words);
  });

  return {
    total: hits.length, offset, limit,
    icons: hits.slice(offset, offset + limit).map(item => ({
      id: item.id, label: item.label ?? item.id, category: item.category ?? "",
      group: item.group!.toLowerCase(),
      collectionUrl: `${origin}/icons/${item.group!.toLowerCase()}`,
      animated: Boolean(item.motionSvg || item.motionSolidSvg || item.motionColorSvg),
      styles: ["mono", ...item.solidSvg ? ["outline", "solid"] as const : [], ...item.colorSvg ? ["color"] as const : []],
    })),
  };
}
