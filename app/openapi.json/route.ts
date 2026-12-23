import { z } from "zod";
import { searchInput, searchOutput, searchTool } from "../catalog";
import { origin } from "../site";

export const dynamic = "force-static";

export function GET() {
  const input = z.toJSONSchema(searchInput, { io: "input" });
  return Response.json({
    openapi: "3.1.0",
    info: { title: "PIX Icon Search", version: "1.0.0" },
    servers: [{ url: origin }],
    paths: {
      "/api/icons": {
        get: {
          operationId: searchTool.name, summary: "Search the PIX icon library",
          description: searchTool.description,
          parameters: Object.entries(input.properties!).map(([name, schema]) => ({
            in: "query", name, required: false, schema,
          })),
          responses: {
            "200": {
              description: "Matching icons with the total before pagination.",
              content: { "application/json": { schema: z.toJSONSchema(searchOutput) } },
            },
            "400": {
              description: "Invalid search parameters.",
              content: { "application/json": { schema: z.toJSONSchema(z.object({ error: z.string() })) } },
            },
          },
        },
      },
    },
  });
}
