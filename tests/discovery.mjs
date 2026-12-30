import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

// Run against a production build with PIX_TEST_URL set to the local server.
const base = process.env.PIX_TEST_URL ?? "http://127.0.0.1:3000";
async function read(path, type) {
  const res = await fetch(new URL(path, base));
  assert.equal(res.status, 200, path);
  assert.ok(res.headers.get("content-type").startsWith(type), path);
  return type === "application/json" ? res.json() : res.text();
}

const index = await read("/llms.txt", "text/plain");
const full = await read("/llms-full.txt", "text/plain");
const home = await read("/", "text/html");
assert.match(home, /<title>Free Pixel Art Icons for React, SVG, PNG &amp; GIF \| PIX<\/title>/);
assert.ok(Buffer.byteLength(home) < 250000, "Check the server-rendered gallery size");
const sitemap = await read("/sitemap.xml", "application/xml");
const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert.ok(pages.includes("/") && pages.includes("/docs"));
assert.equal(new Set(pages).size, 15);
const motionPath = "/collections/animated-pixel-icons";
assert.ok(pages.includes(motionPath));
const motionPage = await read(motionPath, "text/html");
const motionDoc = await read(motionPath + "/index.md", "text/markdown");
const animated = await read("/api/icons?animated=true&limit=1", "application/json");
assert.equal(new Set([...motionDoc.matchAll(/`([\w-]+)`/g)].map(m => m[1])).size, animated.total);
assert.ok(motionPage.includes("Search animated icons") && !motionPage.includes("Animated only"));
assert.ok(motionPage.includes('href="/icons/interface"'));
const uiPage = await read("/icons/interface", "text/html");
const uiDoc = await read("/icons/interface/index.md", "text/markdown");
assert.ok(uiPage.includes('href="' + motionPath + '"'));
for (const heading of ["Navigation and menus", "Form controls and filters", "Status and feedback"]) {
  assert.ok(uiPage.includes(">" + heading) && uiDoc.includes("### " + heading), heading);
}
assert.ok(uiDoc.split("### Navigation and menus")[1].split("###")[0].includes("`arrow-left`"));
assert.ok(!pages.includes("/icons/heart"));
assert.doesNotMatch(home + index + full, /\/icons\/heart|avatar editor/i);
const avatarPage = await read("/icons/avatars", "text/html");
assert.doesNotMatch(avatarPage, /Export avatar|Customize a portrait/);
for (const [slug, count] of [["pixel-arrows", 9], ["pixel-skulls", 12], ["pixel-planets", 17], ["pixel-animals", 19]]) {
  const path = "/collections/" + slug;
  assert.ok(pages.includes(path));
  const html = await read(path, "text/html");
  assert.equal((html.match(/data-set-item=/g) ?? []).length, count);
  assert.doesNotMatch(html, /Chat preview|Choose a planet|Preview rotation/);
  if (slug === "pixel-animals") assert.doesNotMatch(html, /Waving calico cat|Stunned penguin/);
  if (slug === "pixel-skulls") assert.doesNotMatch(html, /skeleton king with a diamond tattoo/);
  if (slug === "pixel-planets" || slug === "pixel-animals") {
    assert.ok(avatarPage.includes(path));
    const markdown = await read(path + "/index.md", "text/markdown");
    for (const [, id] of html.matchAll(/data-set-item="([^"]+)"/g)) {
      assert.ok(markdown.includes(path + "#" + id), id);
      const asset = await fetch(base + "/examples/" + id + ".png");
      assert.equal(asset.status, 200, id);
      assert.equal(asset.headers.get("content-type"), "image/png");
    }
  }
  assert.ok(html.includes('rel="canonical" href="https://www.pixicons.xyz' + path + '"'));
}
const emojiPage = await read("/icons/emojis", "text/html");
assert.match(emojiPage, /Smileys/);
assert.match(emojiPage, /Hand signs/);
assert.match(emojiPage, /128 × 128/);
for (const [file, bytes] of [["emoji-joy.gif", 23634], ["hand-peace.png", 848]]) {
  const response = await fetch(base + "/examples/" + file);
  const data = Buffer.from(await response.arrayBuffer());
  assert.equal(response.status, 200);
  assert.equal(data.length, bytes);
  assert.ok(emojiPage.includes(bytes.toLocaleString("en-US") + "<!-- --> bytes") || emojiPage.includes(bytes.toLocaleString("en-US") + " bytes"));
  const size = file.endsWith("gif") ? [data.readUInt16LE(6), data.readUInt16LE(8)] : [data.readUInt32BE(16), data.readUInt32BE(20)];
  assert.deepEqual(size, [128, 128]);
}
for (const path of pages) {
  assert.ok(home.includes('href="' + path + '"'), "Missing homepage link " + path);
  const html = await read(path, "text/html");
  assert.doesNotMatch(html, /Search API|\bMCP\b|\/docs#search|<a\b[^>]*href="\/llms\.txt"/i, path);
  const head = html.split("</head>")[0];
  for (const [tag] of head.matchAll(/<script [^>]*src=[^>]*>/g)) {
    assert.match(tag, / (?:async|defer|nomodule)\b/i);
  }
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])["@graph"];
  if (path === "/") {
    const faq = graph.find(n => n["@type"] === "FAQPage");
    assert.ok(faq.mainEntity.length);
    for (const question of faq.mainEntity) assert.ok(html.includes(">" + question.name + "</h3>"));
  }
  const alt = head.match(/<link rel="alternate" type="text\/markdown" href="([^"]+)"/)[1];
  assert.ok(index.includes(alt));
  const markdown = await read(new URL(alt).pathname, "text/markdown");
  assert.ok(markdown.startsWith("# ") && full.includes(markdown.trim()), path);
}
console.log(pages.length, "HTML and Markdown pages verified,", Buffer.byteLength(home), "homepage bytes");

const spec = await read("/openapi.json", "application/json");
const manifest = await read("/.well-known/mcp.json", "application/json");
const toolName = spec.paths["/api/icons"].get.operationId;
const guide = await read(new URL(manifest.documentation).pathname, "text/markdown");
assert.ok(guide.includes(toolName) && guide.includes(manifest.url));
assert.equal(toolName, manifest.tools[0].name);
for (const query of ["limit=101", "group=missing", "animated=no", "offset=-1"]) {
  assert.equal((await fetch(base + "/api/icons?" + query)).status, 400);
}
const args = { q: "heart", limit: 5 };
const result = await read("/api/icons?" + new URLSearchParams(args), "application/json");
assert.ok(result.icons.some(icon => icon.id === "heart"));
const avatars = await read("/api/icons?group=avatars&animated=true&limit=2", "application/json");
assert.equal(avatars.icons.length, 2);
assert.ok(avatars.icons.every(icon => icon.group === "avatars" && icon.animated));
const second = await read("/api/icons?group=avatars&animated=true&limit=1&offset=1", "application/json");
assert.deepEqual(second.icons[0], avatars.icons[1]);
const planets = await read("/api/icons?q=planet&group=avatars&animated=true", "application/json");
assert.equal(planets.total, 17);
assert.ok(planets.icons.every(icon => icon.category === "Planets" && icon.styles.includes("color")));
const pets = await read("/api/icons?q=pets&group=avatars&animated=true", "application/json");
assert.equal(pets.total, 12);
assert.equal(new Set(pets.icons.map(icon => icon.id)).size, 12);
assert.equal(pets.icons.at(-1).id, "avatar-pet-startled-cat");
assert.ok(!pets.icons.some(icon => icon.id === "avatar-pet-duck"));
assert.ok(pets.icons.every(icon => icon.category === "Pets" && icon.styles.includes("color")));
const animals = await read("/api/icons?q=animals&group=avatars&limit=100", "application/json");
assert.ok(pets.icons.every(pet => animals.icons.some(icon => icon.id === pet.id)));

async function searchIds(query) {
  const result = await read("/api/icons?q=" + query, "application/json");
  return result.icons.map(icon => icon.id);
}
assert.equal((await searchIds("github"))[0], "github");
assert.equal((await searchIds("serach"))[0], "search");
assert.equal((await searchIds("setings"))[0], "settings");
assert.equal((await searchIds("left+arow"))[0], "arrow-left");
assert.equal((await searchIds("delete+icon"))[0], "trash");
assert.ok((await searchIds("love")).includes("heart"));
assert.deepEqual(await searchIds("puppies&group=avatars&limit=1&offset=1"), ["avatar-pet-corgi"]);
assert.deepEqual(await searchIds("puppies&group=brands"), []);
assert.ok(!(await searchIds("cat")).includes("map"));
assert.deepEqual(await searchIds("c"), ["c"]);
assert.deepEqual(await searchIds("zzzzzzzz"), []);

const endpoint = new URL(new URL(manifest.url).pathname, base);
assert.equal((await fetch(endpoint)).status, 405);
assert.equal((await fetch(endpoint, { method: "POST", headers: { Origin: "https://other.invalid" } })).status, 403);
const client = new Client({ name: "pix-smoke", version: "1.0.0" });
try {
  await client.connect(new StreamableHTTPClientTransport(endpoint));
  const { tools } = await client.listTools();
  assert.ok(tools.some(t => t.name === toolName && t.annotations.readOnlyHint));
  const response = await client.callTool({ name: toolName, arguments: args });
  assert.deepEqual(response.structuredContent, result);
  console.log("MCP discovery, connection, tool listing and search verified");
} finally {
  await client.close();
}
