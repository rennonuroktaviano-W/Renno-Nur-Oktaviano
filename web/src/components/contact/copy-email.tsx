"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/config";

export function CopyEmail() {
  const [status, setStatus] = useState("Salin email");

  async function copy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setStatus("Email tersalin");
    } catch {
      setStatus("Gagal menyalin, pilih teksnya manual");
    }
    setTimeout(() => setStatus("Salin email"), 2500);
  }

  return (
    <button type="button" onClick={copy} className="button">
      <span aria-live="polite">{status}</span>
    </button>
  );
}
