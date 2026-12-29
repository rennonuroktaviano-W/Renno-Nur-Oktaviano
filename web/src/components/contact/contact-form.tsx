"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Bird } from "@/components/city/bird";
import { useMotionState } from "@/components/motion/motion-provider";
import { siteConfig } from "@/lib/config";
import { useContactIntent, type Intent } from "./contact-intent";
import { CopyButton } from "./copy-button";

type FieldName = "name" | "email" | "company" | "message";
type Values = Record<FieldName, string>;
type Errors = Partial<Values>;

const empty: Values = { name: "", email: "", company: "", message: "" };
const intents: { id: Intent; label: string }[] = [
  { id: "project", label: "A project" },
  { id: "role", label: "A role" },
];

function validate(values: Values, intent: Intent): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim()))
    errors.email = "Enter an email address I can reply to, like name@company.com.";
  if (intent === "role" && !values.company.trim())
    errors.company = "Enter the company name.";
  if (values.message.trim().length < 10)
    errors.message = "Describe your request in at least one sentence.";
  return errors;
}

function compose(values: Values, intent: Intent) {
  const topic = intent === "role" ? `Role at ${values.company.trim()}` : "Project inquiry";
  const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
  return { subject: `${topic}, from ${values.name.trim()}`, body };
}

/**
 * Belum ada layanan pengirim email, jadi pesan disiapkan di aplikasi email
 * pengunjung dan mereka sendiri yang menekan kirim.
 */
export function ContactForm() {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef<number>(undefined);
  const { calm } = useMotionState();
  const { intent, setIntent } = useContactIntent();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<"edit" | "flying" | "ready">("edit");

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function change(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (phase === "flying") return;
    const found = validate(values, intent);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const { subject, body } = compose(values, intent);
    const href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPhase("flying");
    timer.current = window.setTimeout(
      () => {
        window.location.href = href;
        setPhase("ready");
      },
      calm ? 0 : 1300,
    );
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
        className={`steady pointer-events-none absolute -top-[104px] right-4 z-10 w-[130px] sm:right-10 ${phase === "flying" ? "fly-away" : phase === "ready" ? "invisible" : ""}`}
      >
        <Bird pose={phase === "flying" ? "fly" : "stand"} className="w-full" />
        <svg viewBox="0 0 90 60" className={`bob absolute w-[34%] ${phase === "flying" ? "top-[30%] left-[96%]" : "top-[21%] left-[84%]"}`}>
          <path fill="#fff" stroke="#2b0f3a" strokeWidth="4" d="M2 2h86v56H2z" />
          <path fill="none" stroke="#2b0f3a" strokeWidth="5" d="M2 2l43 32L88 2" />
        </svg>
      </div>

      <div className="rounded-[32px] bg-white p-5 sm:p-10">
        {phase === "ready" ? (
          <div role="status" className="grid justify-items-start gap-5 py-10">
            <h3 className="display text-[clamp(2.1rem,4vw,3.5rem)]">Your message is ready</h3>
            <p className="text-xl">
              Your email app should now be open with the message filled in. Press send to deliver it.
            </p>
            <p>Nothing opened? Copy the message and send it to {siteConfig.email}.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <CopyButton text={compose(values, intent).body} label="Copy the message" />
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
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="submit" className="btn" disabled={phase === "flying"}>
                {phase === "flying" ? "Preparing…" : "Send message"}
              </button>
              <p className="flex-[1_1_180px] text-base">Opens your email app with the message ready.</p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
