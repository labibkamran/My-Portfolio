"use client";

/*
  Quote brief for /websites. Works with no server: the visitor fills in
  name, business and current site (optional), what they need and a message,
  then either "Send on WhatsApp" (opens a chat with the brief already typed,
  noting the ?ref= source if any) or "Email it instead" (opens their email
  app with the brief addressed to site.email). Nothing is stored on the
  site. Both paths check the required fields first and are tracked; the
  form then confirms where the brief went.
*/
import { useRef, useState } from "react";
import { ChevronDown, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/data";
import { needOptions, whatsappNumber } from "@/lib/websites";
import { getRef, track } from "@/lib/track";
import { WhatsAppGlyph } from "@/components/websites/whatsapp-button";

const field =
  "w-full rounded-[10px] border border-input bg-background px-4 py-3 text-[15px] text-foreground placeholder:text-subtle outline-none transition-[border-color,box-shadow] focus:border-primary/60 focus:ring-2 focus:ring-primary/20";

function Label({ htmlFor, children, optional }: { htmlFor: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-foreground">
      {children}
      {optional && <span className="font-normal text-subtle"> (optional)</span>}
    </label>
  );
}

export function QuoteForm() {
  const form = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState<"" | "whatsapp" | "email">("");

  function brief() {
    const el = form.current;
    if (!el || !el.reportValidity()) return null;
    const d = Object.fromEntries(new FormData(el)) as Record<string, string>;
    const ref = getRef();
    return {
      need: d.need,
      text: [
        `Hi Labib, I'm ${d.name}.`,
        d.business && `Business: ${d.business}.`,
        `I need: ${d.need}.`,
        d.message,
        ref && `(found you via ${ref})`,
      ]
        .filter(Boolean)
        .join("\n"),
    };
  }

  function viaWhatsApp() {
    const b = brief();
    if (!b) return;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(b.text)}`, "_blank", "noopener");
    track("quote_whatsapp", { need: b.need });
    setSent("whatsapp");
  }

  function viaEmail() {
    const b = brief();
    if (!b) return;
    const subject = `Website quote: ${b.need}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(b.text)}`;
    track("quote_email", { need: b.need });
    setSent("email");
  }

  if (sent) {
    return (
      <div role="status" className="flex h-full flex-col items-start justify-center gap-5 rounded-[20px] border border-border bg-card p-8">
        <p className="font-heading text-2xl leading-tight font-medium text-foreground">
          {sent === "whatsapp" ? "Your brief is ready in WhatsApp. Press send." : "Your brief is ready in your email app. Press send."}
        </p>
        <p className="text-muted-foreground">I&apos;ll reply within one business day with a plan and a quote.</p>
        <button type="button" onClick={() => setSent("")} className="text-sm font-medium text-primary hover:text-primary/80">
          Edit the brief
        </button>
      </div>
    );
  }

  return (
    <form
      ref={form}
      onSubmit={(e) => {
        e.preventDefault();
        viaWhatsApp();
      }}
      className="flex flex-col gap-4 rounded-[20px] border border-border bg-card p-6 sm:p-8"
    >
      <div>
        <Label htmlFor="q-name">Name</Label>
        <input id="q-name" name="name" required maxLength={100} autoComplete="name" className={field} />
      </div>
      <div>
        <Label htmlFor="q-business" optional>
          Business name and current website
        </Label>
        <input id="q-business" name="business" maxLength={200} autoComplete="organization" className={field} />
      </div>
      <div>
        <Label htmlFor="q-need">What do you need?</Label>
        <div className="relative">
          <select id="q-need" name="need" required defaultValue="" className={cn(field, "appearance-none pr-10")}>
            <option value="" disabled>
              Choose one
            </option>
            {needOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-subtle"
            strokeWidth={1.5}
          />
        </div>
      </div>
      <div>
        <Label htmlFor="q-message">Tell me a bit more</Label>
        <textarea id="q-message" name="message" required rows={4} maxLength={2000} className={cn(field, "resize-y")} />
      </div>
      <div className="mt-1 grid gap-3 sm:grid-cols-2">
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[10px] bg-primary px-5 text-[15px] font-medium text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-[background-color,transform] hover:bg-primary/90 active:scale-[0.98]"
        >
          <WhatsAppGlyph className="size-5" />
          Send on WhatsApp
        </button>
        <button
          type="button"
          onClick={viaEmail}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-border bg-secondary px-5 text-[15px] font-medium text-foreground transition-[background-color,transform] hover:bg-foreground/[0.06] active:scale-[0.98]"
        >
          <Mail className="size-4 text-subtle" strokeWidth={1.5} />
          Email it instead
        </button>
      </div>
      <p className="text-[13px] leading-relaxed text-subtle">
        Opens WhatsApp or your email app with your details filled in. Nothing is stored on this site.
      </p>
    </form>
  );
}
