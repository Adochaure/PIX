import { documentResponse, indexText } from "../markdown";

export const dynamic = "force-static";

export function GET() {
  return documentResponse(indexText, "text/plain");
}
