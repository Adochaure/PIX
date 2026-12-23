import { searchTool } from "../../catalog";
import { docs, markdownPath, origin } from "../../site";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: "pix-icons", version: "1.0.0",
    description: searchTool.description,
    transport: "streamable-http", url: `${origin}/mcp`,
    documentation: `${origin}${markdownPath(docs)}`,
    tools: [searchTool],
  });
}
