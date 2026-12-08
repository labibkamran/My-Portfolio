/*
  Client-side click and lead tracking for /websites without a third-party
  script: events go to /api/track with navigator.sendBeacon and land in the
  server logs (Cloud Run → Logs, filter on "websites_event"). getRef reads
  the ?ref= tag a visitor arrived with (whatsapp, linkedin, email, ...).
*/
export function getRef() {
  if (typeof window === "undefined") return "";
  return (new URLSearchParams(window.location.search).get("ref") ?? "").slice(0, 40);
}

export function track(event: string, data: Record<string, string> = {}) {
  if (typeof navigator === "undefined" || !navigator.sendBeacon) return;
  const body = JSON.stringify({ event, ref: getRef(), ...data });
  navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
}
