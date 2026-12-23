import { documentResponse, homeText } from "../markdown";

export const dynamic = "force-static";

export function GET() {
  return documentResponse(homeText);
}
