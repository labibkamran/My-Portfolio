"use client";

/*
  "Chat on WhatsApp" link. Opens wa.me with the message already typed; when
  the visitor arrived through a ?ref= link the message notes the source
  ("found you via linkedin") so each chat says where it came from. Every
  click is also tracked with its placement (hero, floating, final). Styled
  as the site's primary (amber) button, with the WhatsApp logo for recognition.
*/
import type { ReactNode } from "react";
import { siWhatsapp } from "simple-icons";
import { cn } from "@/lib/utils";
import { waLink } from "@/lib/websites";
import { getRef, track } from "@/lib/track";

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("fill-current", className)}>
      <path d={siWhatsapp.path} />
    </svg>
  );
}

export function WhatsAppButton({
  placement,
  className,
  children = "Chat on WhatsApp",
}: {
  placement: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      onClick={(e) => {
        const ref = getRef();
        e.currentTarget.href = waLink(ref ? `found you via ${ref}` : undefined);
        track("whatsapp_click", { placement });
      }}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2.5 rounded-[10px] bg-primary px-5 text-[15px] font-medium text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-[background-color,transform] hover:bg-primary/90 active:scale-[0.98]",
        className
      )}
    >
      <WhatsAppGlyph className="size-5" />
      {children}
    </a>
  );
}
