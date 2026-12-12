"use client";

import { useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { LocaleText } from "@/components/MixedText";
import { MailtoLink } from "@/components/site/TrackedLink";
import { readTraffic, submitSource } from "@/components/site/TrafficCapture";
import type { Locale } from "@/lib/i18n";
import { getSite, parseService, type ServiceId } from "@/lib/site-copy";

type FieldErrors = { name?: string; email?: string };
type FormState = "idle" | "sending" | "sent" | "error";

const empty = { name: "", org: "", email: "", message: "" };

const emptyExtra = {
  event: "",
  talkSize: "",
  talkDate: "",
  workshopSize: "",
  workshopTiming: "",
  role: "",
  question: "",
  programSize: "",
  process: "",
};

function emailOk(value: string) {
  return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(value.trim());
}

const emailAddress = "eladzoarets@gmail.com";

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
  const [extra, setExtra] = useState(emptyExtra);
  const [service, setService] = useState<ServiceId | "">(initialService);
  const [errors, setErrors] = useState<FieldErrors>({});
  const started = useRef(false);

  const update = (key: keyof typeof empty) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: event.target.value });

  const updateExtra = (key: keyof typeof emptyExtra) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setExtra({ ...extra, [key]: event.target.value });

  const noteStart = () => {
    if (started.current) return;
    started.current = true;
    track("form_start", { service: service || "none", locale });
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!form.name.trim()) next.name = site.fieldErrors.name;
    if (!emailOk(form.email)) next.email = site.fieldErrors.email;
    return next;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (next.name || next.email) return;
    setState("sending");
    const interest = site.options.find((option) => option.id === service)?.label ?? "";
    const traffic = readTraffic();
    const conditional =
      service === "talk"
        ? { event: extra.event, audienceSize: extra.talkSize, date: extra.talkDate }
        : service === "workshop"
          ? { groupSize: extra.workshopSize, timing: extra.workshopTiming }
          : service === "advisory"
            ? { role: extra.role, question: extra.question }
            : service === "program"
              ? { teamSize: extra.programSize, process: extra.process }
              : {};
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...conditional, interest, service, locale, ...traffic }),
      });
      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as { errors?: FieldErrors } | null;
        if (payload?.errors) setErrors(payload.errors);
        setState("error");
        return;
      }
      track("form_submit_success", { service: service || "none", source: submitSource(traffic) });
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

  const extraField = (key: keyof typeof emptyExtra, label: string, hint?: string) => (
    <div>
      <label htmlFor={key} className="mb-2 block text-sm font-medium text-fg">
        {label}
      </label>
      <input id={key} name={key} value={extra[key]} onChange={updateExtra(key)} aria-describedby={hint ? `${key}-hint` : undefined} className={fieldClass} />
      {hint ? (
        <p id={`${key}-hint`} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );

  const conditional = (() => {
    if (service === "talk") {
      return (
        <>
          <div>
            <label htmlFor="event" className="mb-2 block text-sm font-medium text-fg">
              {site.talk.event}
            </label>
            <select id="event" name="event" value={extra.event} onChange={updateExtra("event")} className={fieldClass}>
              <option value=""></option>
              {site.talk.eventOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          {extraField("talkSize", site.talk.size)}
          {extraField("talkDate", site.talk.date)}
        </>
      );
    }
    if (service === "workshop") {
      return (
        <>
          {extraField("workshopSize", site.workshop.size, site.workshop.sizeHint)}
          {extraField("workshopTiming", site.workshop.timing)}
        </>
      );
    }
    if (service === "advisory") {
      return (
        <>
          {extraField("role", site.advisory.role)}
          {extraField("question", site.advisory.question)}
        </>
      );
    }
    if (service === "program") {
      return (
        <>
          {extraField("programSize", site.program.size)}
          {extraField("process", site.program.process)}
        </>
      );
    }
    return null;
  })();

  const mailLine = (text: string, location: string) => {
    const [before, after] = text.split(emailAddress);
    return (
      <>
        <LocaleText locale={locale} text={before ?? text} />
        {before !== undefined ? (
          <MailtoLink email={emailAddress} location={location} locale={locale} className="text-fg underline-offset-4 hover:underline" />
        ) : null}
        {after ? <LocaleText locale={locale} text={after} /> : null}
      </>
    );
  };

  return (
    <Root id={heading === "h1" ? "content" : "contact"} className="scroll-mt-24 px-4 py-16 sm:px-6 md:py-24">
      <div className="relative mx-auto max-w-3xl">
        <div className="mb-10 text-start">
          <Heading className="font-display text-h2 text-fg">
            <LocaleText locale={locale} text={site.title} />
          </Heading>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            <LocaleText locale={locale} text={site.intro} />
          </p>
        </div>

        <div className="rounded-lg border border-line bg-surface p-6 md:p-8">
          {state === "sent" ? (
            <div className="flex min-h-[240px] flex-col items-center justify-center gap-4 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-md border border-agent bg-agent/15">
                <CheckCircle2 size={32} className="text-agent" />
              </span>
              <p className="max-w-sm text-lg text-fg">
                <LocaleText locale={locale} text={site.success} />
              </p>
            </div>
          ) : (
            <form className="space-y-5" noValidate onSubmit={handleSubmit} onFocus={noteStart}>
              <div>
                <label htmlFor="interest" className="mb-2 block text-sm font-medium text-fg">
                  {site.interest}
                </label>
                <select
                  id="interest"
                  name="interest"
                  value={service}
                  onChange={(event) => setService(parseService(event.target.value))}
                  className={fieldClass}
                >
                  <option value="" disabled>
                    {site.choose}
                  </option>
                  {site.options.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              {field("name", site.name, { required: true, autoComplete: "name", error: errors.name })}
              {field("email", site.email, { required: true, type: "email", autoComplete: "email", error: errors.email })}
              {field("org", site.org, { autoComplete: "organization" })}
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
              {conditional}
              {state === "error" && !errors.name && !errors.email ? (
                <p role="alert" className="text-sm text-danger">
                  {mailLine(site.error, "form")}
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
              <p className="text-sm text-muted">{mailLine(site.emailLine, "form")}</p>
            </form>
          )}
        </div>
      </div>
    </Root>
  );
}
