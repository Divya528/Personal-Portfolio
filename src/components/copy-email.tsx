"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icon";

/** Shows the email address and copies it in one click. If copying is blocked, it opens an email instead. */
export function CopyEmail({ email, className = "btn btn-outline" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button type="button" onClick={copy} className={className} aria-label={`Copy email address ${email}`}>
      <Icon name={copied ? "check" : "copy"} size={16} />
      <span className="font-mono text-[0.8125rem] font-medium">{email}</span>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
      {copied && (
        <span aria-hidden="true" className="text-xs font-semibold text-email-ink">
          Copied
        </span>
      )}
    </button>
  );
}
