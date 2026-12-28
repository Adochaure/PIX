import { readFileSync } from "node:fs";
import { join } from "node:path";
import { iconRegistry } from "pix-icons-lib";
import { answers } from "./components/QuickAnswers";
import { interfaceSection } from "./search";
import { collections, docs, home, markdownPath, origin, sets } from "./site";

export function documentResponse(markdown: string, type = "text/markdown") {
  return new Response(markdown.trim() + "\n", {
    headers: { "Content-Type": `${type}; charset=utf-8` },
  });
}

function pageLink(page: typeof home) {
  return `- [${page.name}](${origin}${markdownPath(page)})`;
}

const collectionLinks = [...collections, ...sets].map(page => `${pageLink(page)} (${page.count} icons)`).join("\n");

export function setText(set: typeof sets[number]) {
  if (set.parent === null) {
    const groups = collections.map(({ group }) => {
      const ids = set.icons.filter(icon => icon.group === group).map(icon => `\`${icon.id}\``);
      return ids.length ? `## ${group}\n\n${ids.join(", ")}` : "";
    }).filter(Boolean);
    return `# ${set.name}

${set.description}

[Browse ${set.count} animated icons](${origin}${set.path}) · [Animation guide](${origin}/docs#motion)

${groups.join("\n\n")}`;
  }
  const links = set.icons.map(icon =>
    `- [${icon.label ?? icon.id}](${origin}${set.path}#${icon.id}) · ${icon.id}`);
  return `# ${set.name}

${set.description}

[Open collection](${origin}${set.path}) · [React guide](${origin}/docs)

${links.join("\n")}`;
}

const resources = `- [OpenAPI specification](${origin}/openapi.json)
- [MCP manifest](${origin}/.well-known/mcp.json)
- [React package](https://www.npmjs.com/package/pix-icons-lib)`;

export const indexText = `# PIX

> ${home.description}

## Pages

${pageLink(home)}
${pageLink(docs)}
- [Full documentation and icon catalog](${origin}/llms-full.txt)

## Collections

${collectionLinks}

## Developer resources

${resources}`;

export const homeText = `# ${home.title}

${home.description}

[Browse all icons](${origin}/#gallery) · [React icon guide](${origin}/docs)

## Pixel icons by collection

${collectionLinks}

## Frequently asked questions

${answers.map(({ question, answer, topic, link }) =>
  `### ${question}\n\n${answer} [${link}](${origin}/docs#${topic})`).join("\n\n")}`;

export function guideText() {
  const readme = readFileSync(join(process.cwd(), "packages/pix-icons/README.md"), "utf8");
  const guide = readme.substring(readme.indexOf("## Quick start"))
    .replaceAll("https://pixicons.xyz", origin)
    .replace("](LICENSE)", `](${origin}/docs#license)`)
    .replace("](THIRD_PARTY_NOTICES.txt)", `](${origin}/docs#rights)`);

  return `# ${docs.name}

${docs.description}

[Interactive guide](${origin}/docs)

## Find and export icons

Press / in the [gallery](${origin}/#gallery) to search. Choose a collection and style, then select a tile. Hover or focus to preview motion. Set the colors and choose Static or Animated when available. Copy JSX or SVG, download a vector SVG, or save a static PNG or transparent GIF. Animated GIFs loop at the selected speed.

## Search API and MCP

[Search for hearts](${origin}/api/icons?q=heart&limit=5) with GET /api/icons. Use q for keywords, group for the lowercase collection slug, and animated for motion availability. Use limit (1–100, default 20) and offset (default 0) to paginate. Results include the total match count, icon IDs, styles, motion availability and collection links.

Connect a Streamable HTTP client to ${origin}/mcp and call search_icons with the same filters. Both interfaces are read-only and require no API key.

${resources}

${guide.trim()}`;
}

export function collectionText(page: typeof collections[number]) {
  const categories = new Map<string, string[]>();
  for (const item of iconRegistry) {
    if (item.group !== page.group) continue;
    const category = page.group === "Interface" ? interfaceSection(item) : item.category ?? page.name;
    if (!categories.has(category)) categories.set(category, []);
    categories.get(category)!.push(`\`${item.id}\``);
  }
  const sections = [...categories].map(([name, ids]) =>
    `### ${name}\n\n${ids.join(", ")}`).join("\n\n");
  return `# ${page.name}

${page.intro}

[Browse ${page.count} icons](${origin}${page.path}) · [React icon guide](${origin}/docs)

## React icon names

Use these IDs with the Icon component or [search the collection](${origin}/api/icons?group=${page.slug}) for styles and animation support.

${sections}`;
}
