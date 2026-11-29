"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      // Clipboard blocked (permissions, insecure context): say so instead of silently opening a mail app.
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2400);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-9 items-center rounded-[4px] border border-line-strong px-3 font-mono text-xs text-fg-2 transition-colors hover:border-fg-3 hover:text-fg"
    >
      <span aria-live="polite">
        {state === "copied" ? "Copied ✓" : state === "failed" ? "Couldn’t copy — select the address" : "Copy email"}
      </span>
    </button>
  );
}
