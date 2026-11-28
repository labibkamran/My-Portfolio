/*
  /llms-full.txt: the llms.txt summary followed by the full Markdown of every
  published post, so an assistant or agent can read the whole site in one
  request. Content lives in src/lib/llms.ts.
*/
import { llmsFull } from "@/lib/llms";

export const dynamic = "force-static";

export async function GET() {
  return new Response(await llmsFull(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
