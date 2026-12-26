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
assert.match(home, /<title>Pixel Icon Library \| PIX<\/title>/);
assert.ok(Buffer.byteLength(home) < 250000, "Check the server-rendered gallery size");
const sitemap = await read("/sitemap.xml", "application/xml");
const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert.ok(pages.includes("/") && pages.includes("/docs"));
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
