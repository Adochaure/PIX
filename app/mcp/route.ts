import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { searchIcons, searchInput, searchOutput, searchTool } from "../catalog";
import { origin } from "../site";

function allowedOrigin(request: Request) {
  const source = request.headers.get("origin");
  if (source === null || source === origin) return true;
  const url = new URL(request.url);
  return ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) && source === url.origin;
}

export function GET(request: Request) {
  if (!allowedOrigin(request)) return new Response(null, { status: 403 });
  // There is no standalone event stream for this stateless search tool.
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}

export async function POST(request: Request) {
  if (!allowedOrigin(request)) return new Response(null, { status: 403 });
  const server = new McpServer({ name: "pix-icons", version: "1.0.0" });
  server.registerTool(searchTool.name, {
    description: searchTool.description,
    inputSchema: searchInput, outputSchema: searchOutput,
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, args => {
    const result = searchIcons(args);
    return { structuredContent: result, content: [{ type: "text", text: JSON.stringify(result) }] };
  });
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined, enableJsonResponse: true,
  });
  await server.connect(transport);
  try {
    return await transport.handleRequest(request);
  } finally {
    await server.close();
  }
}
