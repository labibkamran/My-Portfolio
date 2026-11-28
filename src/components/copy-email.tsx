"use client";

/*
  Secondary contact action: shows the address and copies it on click, for
  visitors without a mail client. Confirms with "Copied" for two seconds.
*/
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className={cn(buttonVariants({ variant: "secondary", size: "hero" }), "font-medium")}
    >
      <Icon className={cn("size-4", copied ? "text-positive" : "text-subtle")} strokeWidth={1.5} />
      <span aria-live="polite">{copied ? "Copied" : email}</span>
    </button>
  );
}
