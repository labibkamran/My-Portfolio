"use client";

/*
  Round WhatsApp button fixed at the bottom right of every screen on
  /websites. It hides while the quote section (#quote) is on screen so it
  never covers the form's submit button on a phone.
*/
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { waLink } from "@/lib/websites";
import { getRef, track } from "@/lib/track";
import { WhatsAppGlyph } from "@/components/websites/whatsapp-button";

export function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = document.getElementById("quote");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      tabIndex={hidden ? -1 : undefined}
      onClick={(e) => {
        const ref = getRef();
        e.currentTarget.href = waLink(ref ? `found you via ${ref}` : undefined);
        track("whatsapp_click", { placement: "floating" });
      }}
      className={cn(
        "fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_12px_32px_-8px_rgba(0,0,0,0.5)] transition-[opacity,transform] duration-200 hover:scale-105 sm:right-6 sm:bottom-6",
        hidden && "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <WhatsAppGlyph className="size-7" />
    </a>
  );
}
