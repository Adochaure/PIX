import { documentResponse, setText } from "../../../markdown";
import { sets } from "../../../site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return sets.map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const set = sets.find(item => item.slug === slug);
  return set ? documentResponse(setText(set)) : new Response(null, { status: 404 });
}
