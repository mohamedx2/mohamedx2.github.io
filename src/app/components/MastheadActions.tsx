"use client";

import { useState } from "react";
import { CheckIcon, PrintIcon, ShareIcon } from "./Icons";

export default function MastheadActions({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        /* dismissed by the user */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const btn =
    "inline-flex h-9 w-9 items-center justify-center border border-transparent text-primary transition-colors hover:border-primary";

  return (
    <div className="no-print flex items-center gap-2">
      <button type="button" onClick={share} className={btn} aria-label={copied ? "Link copied" : "Share this page"} title={copied ? "Link copied" : "Share"}>
        {copied ? <CheckIcon /> : <ShareIcon />}
      </button>
      <button type="button" onClick={() => window.print()} className={btn} aria-label="Print this page" title="Print">
        <PrintIcon />
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
