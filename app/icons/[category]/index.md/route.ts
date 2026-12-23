import { collectionText, documentResponse } from "../../../markdown";
import { collections } from "../../../site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ category: slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const page = collections.find(item => item.slug === category);
  if (!page) return new Response(null, { status: 404 });
  return documentResponse(collectionText(page));
}
