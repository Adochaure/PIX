import { collectionText, documentResponse, guideText, homeText, setText } from "../markdown";
import { collections, sets } from "../site";

export const dynamic = "force-static";

export function GET() {
  const pages = [homeText, guideText(), ...collections.map(collectionText), ...sets.map(setText)];
  return documentResponse(pages.join("\n\n---\n\n"), "text/plain");
}
