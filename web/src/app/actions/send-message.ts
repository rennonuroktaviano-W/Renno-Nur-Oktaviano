"use server";

import { createHash } from "node:crypto";
import { siteConfig } from "@/lib/config";
import { compose, validate, type FieldName, type Intent, type Values } from "@/lib/contact";

export type SendResult = { status: "sent" | "invalid" | "failed" | "unconfigured" };

/**
 * Mengirim pesan formulir ke email Renno lewat Resend.
 * Alamat resend.dev hanya bisa mengirim ke email pemilik akun Resend.
 */
export async function sendMessage(
  input: Values,
  topic: Intent,
  trap: string,
): Promise<SendResult> {
  // Server action bisa dipanggil langsung, jadi bentuk datanya tidak bisa dipercaya.
  const read = (name: FieldName) => (typeof input?.[name] === "string" ? input[name] : "");
  const values: Values = {
    name: read("name"),
    email: read("email"),
    company: read("company"),
    message: read("message"),
  };
  const intent: Intent = topic === "role" ? "role" : "project";
  if (Object.keys(validate(values, intent)).length > 0) return { status: "invalid" };
  // Kolom jebakan hanya terisi oleh bot.
  if (trap) return { status: "sent" };

  const key = process.env.RESEND_API_KEY;
  if (!key) return { status: "unconfigured" };

  const { subject, body } = compose(values, intent);
  const payload = JSON.stringify({
    from: "Portfolio <onboarding@resend.dev>",
    to: [siteConfig.email],
    reply_to: values.email.trim(),
    subject,
    text: body,
  });

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-contact/1.0",
        // Pesan yang sama tidak terkirim dua kali saat dicoba ulang.
        "Idempotency-Key": createHash("sha256").update(payload).digest("hex"),
      },
      body: payload,
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return { status: "sent" };
    console.error(`Resend menolak pesan dengan status ${response.status}.`);
  } catch (error) {
    console.error("Resend tidak bisa dihubungi:", error instanceof Error ? error.name : "unknown");
  }
  return { status: "failed" };
}
