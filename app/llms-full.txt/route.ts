import { collectionText, documentResponse, guideText, homeText } from "../markdown";
import { collections } from "../site";

export const dynamic = "force-static";

export function GET() {
  const pages = [homeText, guideText(), ...collections.map(collectionText)];
  return documentResponse(pages.join("\n\n---\n\n"), "text/plain");
}
