"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getSite, parseService, type ServiceId } from "@/lib/site-copy";

type FieldErrors = { name?: string; org?: string; email?: string };
type FormState = "idle" | "sending" | "sent" | "error";

const empty = {
  name: "",
  org: "",
  role: "",
  email: "",
  phone: "",
  audience: "",
  timing: "",
  message: "",
};

function emailOk(value: string) {
  return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(value.trim());
}

export default function Booking({
  locale,
  heading = "h2",
  service: initialService = "",
}: {
  locale: Locale;
  heading?: "h1" | "h2";
  service?: ServiceId | "";
}) {
  const site = getSite(locale).contact;
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState(empty);
  const [service, setService] = useState<ServiceId | "">(initialService);
  const [errors, setErrors] = useState<FieldErrors>({});

  const update = (key: keyof typeof empty) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: event.target.value });

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!form.name.trim()) next.name = site.fieldErrors.name;
    if (!form.org.trim()) next.org = site.fieldErrors.org;
    if (!emailOk(form.email)) next.email = site.fieldErrors.email;
    return next;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (next.name || next.org || next.email) return;
    setState("sending");
    const interest = site.options.find((option) => option.id === service)?.label ?? "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, interest, service, locale }),
      });
      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as { errors?: FieldErrors } | null;
        if (payload?.errors) setErrors(payload.errors);
        setState("error");
        return;
      }
      setState("sent");
    } catch {
      setState("error");
    }
  };

  const Heading = heading;
  const Root = heading === "h1" ? "main" : "section";
  const fieldClass = "min-h-11 w-full rounded-md border border-line-strong bg-surface-2 px-4 text-base text-fg";

  const field = (
    key: keyof typeof empty,
    label: string,
    options?: { required?: boolean; type?: string; error?: string; autoComplete?: string },
  ) => (
    <div>
      <label htmlFor={key} className="mb-2 block text-sm font-medium text-fg">
        {label}
      </label>
      <input
        id={key}
        name={key}
        type={options?.type ?? "text"}
        required={options?.required}
        value={form[key]}
        onChange={update(key)}
        autoComplete={options?.autoComplete}
        aria-invalid={options?.error ? true : undefined}
        aria-describedby={options?.error ? `${key}-error` : undefined}
        className={fieldClass}
      />
      {options?.error ? (
        <p id={`${key}-error`} role="alert" className="mt-2 text-sm text-danger">
          {options.error}
        </p>
      ) : null}
    </div>
  );

  return (
    <Root id={heading === "h1" ? "content" : "contact"} className="scroll-mt-24 px-4 py-16 sm:px-6 md:py-24">
      <div className="relative mx-auto max-w-3xl">
        <div className="mb-10 text-start">
          <Heading className="font-display text-h2 text-fg">{site.title}</Heading>
          <p className="mt-4 max-w-2xl text-lg text-muted">{site.intro}</p>
        </div>

        <div className="rounded-lg border border-line bg-surface p-6 md:p-8">
          {state === "sent" ? (
            <div className="flex min-h-[240px] flex-col items-center justify-center gap-4 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-md border border-agent bg-agent/15">
                <CheckCircle2 size={32} className="text-agent" />
              </span>
              <p className="max-w-sm text-lg text-fg">{site.success}</p>
            </div>
          ) : (
            <form className="space-y-5" noValidate onSubmit={handleSubmit}>
              <div>
                <label htmlFor="interest" className="mb-2 block text-sm font-medium text-fg">
                  {site.interest}
                </label>
                <select
                  id="interest"
                  value={service}
                  onChange={(event) => setService(parseService(event.target.value))}
                  className={fieldClass}
                >
                  <option value=""></option>
                  {site.options.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {field("name", site.name, { required: true, autoComplete: "name", error: errors.name })}
                {field("org", site.org, { required: true, autoComplete: "organization", error: errors.org })}
              </div>
              {field("role", site.role, { autoComplete: "organization-title" })}
              <div className="grid gap-5 sm:grid-cols-2">
                {field("email", site.email, { required: true, type: "email", autoComplete: "email", error: errors.email })}
                {field("phone", site.phone, { type: "tel", autoComplete: "tel" })}
              </div>
              {field("audience", site.audience)}
              {field("timing", site.timing)}
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-fg">
                  {site.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  placeholder={site.messagePlaceholder}
                  className={`${fieldClass} py-3`}
                />
              </div>
              {state === "error" && !errors.name && !errors.org && !errors.email ? (
                <p role="alert" className="text-sm text-danger">
                  {site.error}
                </p>
              ) : null}
              <button
                type="submit"
                disabled={state === "sending"}
                aria-busy={state === "sending"}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-human-fill py-4 text-lg font-bold text-on-human disabled:cursor-not-allowed disabled:opacity-60"
              >
                {state === "sending" ? <Loader2 size={19} className="animate-spin" aria-hidden="true" /> : <Send size={18} className="rtl:rotate-180" aria-hidden="true" />}
                {site.submit}
              </button>
              <p className="text-sm text-muted">
                {site.emailLine.split("eladzoarets@gmail.com")[0]}
                <a dir="ltr" className="text-fg underline-offset-4 hover:underline" href="mailto:eladzoarets@gmail.com">
                  eladzoarets@gmail.com
                </a>
                {site.emailLine.split("eladzoarets@gmail.com")[1]}
              </p>
            </form>
          )}
        </div>
      </div>
    </Root>
  );
}
