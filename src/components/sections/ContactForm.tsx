"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { company } from "@/lib/content";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const firm = String(data.get("company") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const message = String(data.get("message") || "");

    const body = [
      `Name: ${name}`,
      `Company: ${firm}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      "",
      message,
    ].join("\n");

    const href = `mailto:${company.email}?subject=${encodeURIComponent(
      `DFM quotation request from ${name || firm || "website"}`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setSent(true);
  }

  if (sent) {
    return (
      <p className="typo-body text-ink">
        Your email client should open with the enquiry. If it does not, write
        to{" "}
        <a className="text-primary" href={`mailto:${company.email}`}>
          {company.email}
        </a>
        .
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <Field label="Name" name="name" autoComplete="name" required />
      <Field label="Company" name="company" autoComplete="organization" />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      <label className="grid gap-2">
        <span className="typo-caption-strong text-ink">Part data / notes</span>
        <textarea
          name="message"
          rows={5}
          required
          className="min-h-28 rounded-lg border border-black/8 bg-canvas px-5 py-3 typo-body text-ink outline-none focus-visible:outline-2 focus-visible:outline-primary-focus"
        />
      </label>
      <div className="pt-2">
        <Button type="submit">Send enquiry</Button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2">
      <span className="typo-caption-strong text-ink">{label}</span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="h-11 rounded-pill border border-black/8 bg-canvas px-5 typo-body text-ink outline-none focus-visible:outline-2 focus-visible:outline-primary-focus"
      />
    </label>
  );
}
