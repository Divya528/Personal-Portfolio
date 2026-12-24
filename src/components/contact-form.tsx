"use client";

import { useRef, useState } from "react";
import { Icon } from "./icon";

const OPPORTUNITY_TYPES = ["Full-time role", "Remote role", "Freelance project", "Contract work", "Automation pilot", "Other"] as const;

const LIMITS = { name: 100, email: 254, company: 120, message: 1500 };

/** Mail apps and browsers cut off very long mailto links; stay well under that. */
const MAX_MAILTO_LENGTH = 1900;

type Fields = { name: string; email: string; company: string; type: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "opening" }
  | { kind: "opened"; text: string }
  | { kind: "error"; message: string; text?: string };

/** Removes control characters, trims, and caps the length. Line breaks are kept only where asked. */
function clean(value: FormDataEntryValue | null, max: number, multiline = false): string {
  const text = typeof value === "string" ? value : "";
  const pattern = multiline ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return text.replace(/\r\n?/g, "\n").replace(pattern, " ").trim().slice(0, max);
}

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.length < 2) errors.name = "Enter your name.";
  if (!fields.email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email)) errors.email = "Enter a valid email address, like name@example.com.";
  if (!OPPORTUNITY_TYPES.includes(fields.type as (typeof OPPORTUNITY_TYPES)[number])) errors.type = "Choose an opportunity type.";
  if (fields.message.length < 10) errors.message = "Write a short message (at least 10 characters).";
  return errors;
}

function composeBody(fields: Fields): string {
  return [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    fields.company ? `Company: ${fields.company}` : null,
    `Opportunity type: ${fields.type}`,
    "",
    fields.message,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

/**
 * The contact form. This site has no server that can send email, so the form
 * does not pretend to: it checks the input, then opens the visitor's own email
 * app with the message filled in. The visitor presses send there.
 */
export function ContactForm({ to }: { to: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopied(false);
    const data = new FormData(event.currentTarget);

    // A field people never see. Automated form fillers complete it; real visitors do not.
    if (clean(data.get("website"), 200)) return;

    const fields: Fields = {
      name: clean(data.get("name"), LIMITS.name),
      email: clean(data.get("email"), LIMITS.email),
      company: clean(data.get("company"), LIMITS.company),
      type: clean(data.get("type"), 40),
      message: clean(data.get("message"), LIMITS.message, true),
    };

    const found = validate(fields);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof Fields)[])[0];
    if (firstInvalid) {
      setStatus({ kind: "idle" });
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const text = composeBody(fields);
    const subject = `${fields.type} — ${fields.name}`;
    const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

    if (href.length > MAX_MAILTO_LENGTH) {
      setStatus({
        kind: "error",
        message: "This message is too long to hand over to an email app. Copy it below and paste it into an email instead.",
        text,
      });
      statusRef.current?.focus();
      return;
    }

    setStatus({ kind: "opening" });
    try {
      window.location.href = href;
      // The browser gives no signal for whether an email app opened, so say what should have happened.
      window.setTimeout(() => {
        setStatus({ kind: "opened", text });
        statusRef.current?.focus();
      }, 900);
    } catch {
      setStatus({ kind: "error", message: "Your email app could not be opened from this page.", text });
      statusRef.current?.focus();
    }
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
      setStatus({ kind: "error", message: `Copying is blocked in this browser. Please write to ${to} directly.` });
    }
  }

  const busy = status.kind === "opening";
  const describedBy = (field: keyof Fields) => (errors[field] ? `${field}-error` : undefined);
  const errorText = (field: keyof Fields) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1.5 text-sm text-red-700">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="card p-5 sm:p-7">
      <h3 className="text-lg font-semibold">Send a message</h3>
      <p className="mt-1.5 text-sm text-muted">
        This form opens your email app with the message ready to send. Nothing is sent or stored by this website.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className="field"
          />
          {errorText("name")}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={LIMITS.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className="field"
          />
          {errorText("email")}
        </div>

        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium">
            Company <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="company" name="company" type="text" autoComplete="organization" maxLength={LIMITS.company} className="field" />
        </div>

        <div>
          <label htmlFor="type" className="mb-1.5 block text-sm font-medium">
            Opportunity type
          </label>
          <select
            id="type"
            name="type"
            required
            defaultValue=""
            aria-invalid={errors.type ? true : undefined}
            aria-describedby={describedBy("type")}
            className="field"
          >
            <option value="" disabled>
              Choose one
            </option>
            {OPPORTUNITY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errorText("type")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            maxLength={LIMITS.message}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message")}
            className="field resize-y"
          />
          {errorText("message")}
        </div>

        {/* Hidden from people and from assistive technology; only automated fillers complete it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          <Icon name="mail" size={18} />
          {busy ? "Opening your email app…" : "Open in email app"}
        </button>
        <a href={`mailto:${to}`} className="text-sm font-medium text-ai-ink underline underline-offset-4 hover:text-ink">
          or write to {to}
        </a>
      </div>

      <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="outline-none">
        {status.kind === "opened" && (
          <div className="mt-5 rounded-xl border border-email-line bg-email-soft p-4 text-sm text-emerald-950">
            <p className="font-semibold">Your email app should now be open with the message filled in.</p>
            <p className="mt-1">Press send there to deliver it. If nothing opened, copy the message and email it to {to}.</p>
            <button type="button" onClick={() => copy(status.text)} className="btn btn-outline mt-3 min-h-10 px-3 py-1.5 text-sm">
              {copied ? "Copied" : "Copy message"}
            </button>
          </div>
        )}
        {status.kind === "error" && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
            <p className="font-semibold">{status.message}</p>
            {status.text && (
              <button type="button" onClick={() => copy(status.text!)} className="btn btn-outline mt-3 min-h-10 px-3 py-1.5 text-sm">
                {copied ? "Copied" : "Copy message"}
              </button>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
