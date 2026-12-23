import { searchIcons, searchInput } from "../../catalog";

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const input: Record<string, unknown> = Object.fromEntries(params);
  for (const key of ["limit", "offset"]) {
    const value = params.get(key);
    if (value && /^\d+$/.test(value)) input[key] = Number(value);
  }
  if (input.animated === "true" || input.animated === "false") input.animated = input.animated === "true";
  const parsed = searchInput.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return Response.json({ error: [issue.path.join("."), issue.message].filter(Boolean).join(" — ") }, { status: 400 });
  }
  return Response.json(searchIcons(parsed.data));
}
