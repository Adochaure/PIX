import { filledAliases, type IconGifGridItem } from "pix-icons-lib";

export function normalize(text: string) {
  return text.toLowerCase().replace(/[-_]+/g, " ").trim();
}

export const aliases = new Map([...filledAliases].map(([alias, name]) => [name, normalize(alias)]));

export function hasAnimation(item: IconGifGridItem) {
  return Boolean(item.motionSvg || item.motionSolidSvg || item.motionColorSvg);
}

// Distribute the registry's general-purpose Core icons across UI tasks.
const tasks: Record<string, string[]> = {
  "Navigation and menus": ["home", "menu", "more", "arrow-left", "arrow-right", "arrow-up", "arrow-down", "external-link", "map-pin"],
  "Form controls and filters": ["search", "settings", "check", "plus", "minus"],
  "Layout and windows": ["grid", "list", "close"],
  "Everyday actions": ["edit", "copy", "trash", "download", "upload", "share"],
  "Accounts and security": ["user", "avatar", "lock", "eye"],
  "Messaging": ["mail", "chat"],
  "Status and feedback": ["bell", "info", "help", "bolt"],
  "Reactions and community": ["heart", "star", "bookmark"],
  "Files and media": ["folder", "file", "image", "camera", "play", "pause"],
  "App shortcuts": ["calendar", "clock", "cart", "wallet", "sun", "moon", "code", "terminal"],
};
const coreTasks = new Map(Object.entries(tasks).flatMap(([task, ids]) => ids.map(id => [id, task] as const)));

export function interfaceSection(item: IconGifGridItem) {
  if (item.category === "Navigation") return "Navigation and menus";
  if (item.category === "Forms and filters") return "Form controls and filters";
  return coreTasks.get(item.id) ?? item.category ?? "Other";
}

const brandKeywords: Record<string, string> = {
  cpp: "cplusplus c plus plus",
  csharp: "c sharp",
  express: "expressjs",
};

export function matchesWords(item: IconGifGridItem, words: string[]) {
  const keywords = normalize([item.id, item.label, item.category, item.group,
    item.group === "Interface" ? interfaceSection(item) : "",
    aliases.get(item.id), brandKeywords[item.id], item.category === "Pets" ? "animals" : ""].join(" "));
  const compactName = normalize(item.id).replaceAll(" ", "");
  return words.every(word => keywords.includes(word) || compactName.includes(word));
}
