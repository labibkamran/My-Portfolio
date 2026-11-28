/*
  /llms.txt: a plain-text map of the site for AI assistants (llmstxt.org).
  Google ignores it; other assistants may read it. Content lives in
  src/lib/llms.ts.
*/
import { llmsSummary } from "@/lib/llms";

export const dynamic = "force-static";

export async function GET() {
  return new Response(await llmsSummary(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
