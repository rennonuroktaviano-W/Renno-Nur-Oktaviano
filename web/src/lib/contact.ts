export type Intent = "project" | "role";
export type FieldName = "name" | "email" | "company" | "message";
export type Values = Record<FieldName, string>;
export type Errors = Partial<Values>;

export const limits: Record<FieldName, number> = {
  name: 100,
  email: 200,
  company: 150,
  message: 5000,
};

/** Dipakai di browser dan diperiksa ulang di server. */
export function validate(values: Values, intent: Intent): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(values.email.trim()))
    errors.email = "Enter an email address I can reply to, like name@company.com.";
  if (intent === "role" && !values.company.trim()) errors.company = "Enter the company name.";
  if (values.message.trim().length < 10)
    errors.message = "Describe your request in at least one sentence.";
  for (const [name, limit] of Object.entries(limits) as [FieldName, number][])
    if (values[name].length > limit) errors[name] = `Keep this under ${limit} characters.`;
  return errors;
}

export function compose(values: Values, intent: Intent) {
  const topic = intent === "role" ? `Role at ${values.company.trim()}` : "Project inquiry";
  const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
  // Judul email harus satu baris.
  const subject = `${topic}, from ${values.name.trim()}`.replace(/\s+/g, " ");
  return { subject, body };
}
