"use client";

import { useEffect, useState } from "react";

type CopyButtonProps = { text: string; label: string; className?: string };

export function CopyButton({ text, label, className = "btn" }: CopyButtonProps) {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 2500);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Copying is blocked here");
    }
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{status || label}</span>
    </button>
  );
}
