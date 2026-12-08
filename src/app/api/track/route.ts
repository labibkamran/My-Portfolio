/*
  POST /api/track: click and lead events from /websites (sent with
  navigator.sendBeacon by src/lib/track.ts). Each event is written to the
  server log as one JSON line with type "websites_event", so counts per
  button and per ?ref= source can be read from Cloud Run logs.
*/
const ALLOWED = new Set(["whatsapp_click", "quote_whatsapp", "quote_email", "visit_site"]);

export async function POST(req: Request) {
  try {
    const b = (await req.json()) as Record<string, unknown>;
    const s = (v: unknown) => (typeof v === "string" ? v.slice(0, 60) : "");
    if (!ALLOWED.has(s(b.event))) return new Response(null, { status: 204 });
    console.log(
      JSON.stringify({ type: "websites_event", at: new Date().toISOString(), event: s(b.event), placement: s(b.placement), ref: s(b.ref), need: s(b.need), site: s(b.site) })
    );
  } catch {}
  return new Response(null, { status: 204 });
}
