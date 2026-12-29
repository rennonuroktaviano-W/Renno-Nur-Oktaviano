"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { sendMessage } from "@/app/actions/send-message";
import { Bird } from "@/components/city/bird";
import { useMotionState } from "@/components/motion/motion-provider";
import { siteConfig } from "@/lib/config";
import { compose, limits, validate, type Errors, type FieldName, type Intent, type Values } from "@/lib/contact";
import { useContactIntent } from "./contact-intent";
import { CopyButton } from "./copy-button";

const empty: Values = { name: "", email: "", company: "", message: "" };
const intents: { id: Intent; label: string }[] = [
  { id: "project", label: "A project" },
  { id: "role", label: "A role" },
];

const flightTime = 1300;

type Phase = "edit" | "sending" | "sent" | "handoff";

type ContactFormProps = {
  /** Benar jika layanan email sudah diatur, jadi pesan terkirim langsung. */
  direct: boolean;
};

/**
 * Mengirim pesan langsung ke email Renno. Tanpa layanan email, pesan disiapkan
 * di aplikasi email pengunjung.
 */
export function ContactForm({ direct }: ContactFormProps) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const busy = useRef(false);
  const { calm } = useMotionState();
  const { intent, setIntent } = useContactIntent();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<Phase>("edit");
  const [failed, setFailed] = useState(false);

  const { subject, body } = compose(values, intent);
  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  function change(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy.current) return;
    const found = validate(values, intent);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    busy.current = true;
    setFailed(false);
    setPhase("sending");
    // Merpati menyelesaikan terbangnya walaupun server menjawab lebih cepat.
    const flight = new Promise((resolve) => setTimeout(resolve, calm ? 0 : flightTime));
    const [{ status }] = await Promise.all([
      sendMessage(values, intent, trap.current?.value ?? "").catch(() => ({ status: "failed" })),
      flight,
    ]);
    busy.current = false;
    if (status === "sent") {
      setPhase("sent");
    } else if (status === "unconfigured") {
      window.location.href = mailto;
      setPhase("handoff");
    } else {
      setFailed(true);
      setPhase("edit");
    }
  }

  function startOver() {
    setValues(empty);
    setPhase("edit");
  }

  const fields: { name: FieldName; label: string; type: string; autoComplete: string }[] = [
    { name: "name", label: "Your name", type: "text", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
  ];
  if (intent === "role")
    fields.push({ name: "company", label: "Company", type: "text", autoComplete: "organization" });

  const describe = (name: FieldName) => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    maxLength: limits[name],
    className: "field",
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });
  const error = (name: FieldName) =>
    errors[name] && (
      <p id={`${id}-${name}-error`} className="mt-1 font-bold text-error">
        {errors[name]}
      </p>
    );

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className={`steady pointer-events-none absolute -top-[104px] right-4 z-10 w-[130px] sm:right-10 ${phase === "sending" ? "fly-away" : phase !== "edit" ? "invisible" : ""}`}
      >
        <Bird pose={phase === "sending" ? "fly" : "stand"} className="w-full" />
        <svg viewBox="0 0 90 60" className={`bob absolute w-[34%] ${phase === "sending" ? "top-[30%] left-[96%]" : "top-[21%] left-[84%]"}`}>
          <path fill="#fff" stroke="#2b0f3a" strokeWidth="4" d="M2 2h86v56H2z" />
          <path fill="none" stroke="#2b0f3a" strokeWidth="5" d="M2 2l43 32L88 2" />
        </svg>
      </div>

      <div className="rounded-[32px] bg-white p-5 sm:p-10">
        {phase === "sent" ? (
          <div role="status" className="grid justify-items-start gap-5 py-10">
            <h3 className="display text-[clamp(2.1rem,4vw,3.5rem)]">Message sent</h3>
            <p className="text-xl">
              Thank you, {values.name.trim()}. Your message is on its way to my inbox, and I will reply to{" "}
              <span className="font-extrabold wrap-anywhere">{values.email.trim()}</span>.
            </p>
            <button type="button" className="link" onClick={startOver}>
              Send another message
            </button>
          </div>
        ) : phase === "handoff" ? (
          <div role="status" className="grid justify-items-start gap-5 py-10">
            <h3 className="display text-[clamp(2.1rem,4vw,3.5rem)]">Your message is ready</h3>
            <p className="text-xl">
              Your email app should now be open with the message filled in. Press send to deliver it.
            </p>
            <p>Nothing opened? Copy the message and send it to {siteConfig.email}.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <CopyButton text={body} label="Copy the message" />
              <button type="button" className="link" onClick={() => setPhase("edit")}>
                Back to the form
              </button>
            </div>
          </div>
        ) : (
          <form ref={form} onSubmit={submit} noValidate className="grid gap-5">
            <div role="group" aria-label="What is this about?" className="flex gap-2">
              {intents.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={intent === item.id}
                  onClick={() => {
                    setIntent(item.id);
                    setErrors({});
                  }}
                  className={`chip min-h-14 flex-1 rounded-full font-extrabold ${intent === item.id ? "bg-ink text-white" : "bg-lilac"}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {fields.map((field) => (
              <div key={field.name}>
                <label htmlFor={`${id}-${field.name}`} className="mb-1.5 block font-extrabold">
                  {field.label}
                </label>
                <input
                  {...describe(field.name)}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  onChange={(event) => change(field.name, event.target.value)}
                />
                {error(field.name)}
              </div>
            ))}
            <div>
              <label htmlFor={`${id}-message`} className="mb-1.5 block font-extrabold">
                {intent === "role" ? "Tell me about the role" : "How can I help your business?"}
              </label>
              <textarea
                {...describe("message")}
                rows={4}
                onChange={(event) => change("message", event.target.value)}
              />
              {error("message")}
            </div>
            {/* Kolom jebakan untuk bot, tidak terlihat pengunjung. */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label>
                Leave this empty
                <input ref={trap} type="text" name="extra" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {failed && (
              <div role="alert" className="grid justify-items-start gap-1 rounded-3xl bg-lilac p-5">
                <p className="font-bold">
                  Your message could not be sent. Please try again, or send it by email instead.
                </p>
                <div className="flex flex-wrap gap-x-6">
                  <a href={mailto} className="link">
                    Open my email app
                  </a>
                  <CopyButton text={body} label="Copy the message" className="link" />
                </div>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="submit" className="btn" disabled={phase === "sending"}>
                {phase === "sending" ? "Sending…" : "Send message"}
              </button>
              <p className="flex-[1_1_180px] text-base">
                {direct
                  ? "Goes straight to my inbox."
                  : "Opens your email app with the message ready."}
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
