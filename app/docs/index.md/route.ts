import { documentResponse, guideText } from "../../markdown";

export const dynamic = "force-static";

export function GET() {
  return documentResponse(guideText());
}
