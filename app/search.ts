import { filledAliases, type IconGifGridItem } from "pix-icons-lib";

export function normalize(text: string) {
  return text.toLowerCase().replace(/[-_]+/g, " ").trim();
}

export const aliases = new Map([...filledAliases].map(([alias, name]) => [name, normalize(alias)]));
const brandKeywords: Record<string, string> = {
  cpp: "cplusplus c plus plus",
  csharp: "c sharp",
  express: "expressjs",
};

export function matchesWords(item: IconGifGridItem, words: string[]) {
  const keywords = normalize([item.id, item.label, item.category, item.group,
    aliases.get(item.id), brandKeywords[item.id], item.category === "Pets" ? "animals" : ""].join(" "));
  const compactName = normalize(item.id).replaceAll(" ", "");
  return words.every(word => keywords.includes(word) || compactName.includes(word));
}
