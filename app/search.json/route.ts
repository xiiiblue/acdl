import { getSearchIndex } from "@/lib/server-content";

export const dynamic = "force-static";

export function GET() {
  return Response.json(getSearchIndex());
}
