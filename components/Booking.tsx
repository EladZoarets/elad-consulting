"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getSite, parseService, type ServiceId } from "@/lib/site-copy";

const formChrome = {
  he: {
    selected: "נבחר",
    another: "שליחת בקשה נוספת",
    slotTitle: "בחירת מועד",
    slotHint: "שיחת היכרות של 30 דקות",
    slotGroup: "מועדים פנויים",
    name: "שם מלא",
    nameLabel: "שם מלא",
    phone: "טלפון (עם קידומת)",
    phoneLabel: "טלפון",
    email: "אימייל",
    emailLabel: "אימייל",
    org: "ארגון ותפקיד",
    orgLabel: "ארגון ותפקיד",
    meta: "30 דקות",
    sending: "שולח...",
    needSlot: "בחרו מועד למעלה כדי להמשיך",
  },
  en: {
    selected: "Selected",
    another: "Send another request",
    slotTitle: "Choose a time slot",
    slotHint: "A 30-minute introduction call",
    slotGroup: "Available time slots",
    name: "Full name",
    nameLabel: "Full name",
    phone: "Phone (with country code)",
    phoneLabel: "Phone number",
    email: "Email",
    emailLabel: "Email address",
    org: "Organization & role",
    orgLabel: "Organization and role",
    meta: "30 min",
    sending: "Sending...",
    needSlot: "Choose a time above to continue.",
  },
} as const;

type FormState = "idle" | "sending" | "sent" | "error";

type Slot = {
  id: string;
  label: string;
  day: string;
  time: string;
  dateISO: string;
};

const HE_DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const HE_MONTHS = ["ינו׳", "פבר׳", "מרץ", "אפר׳", "מאי", "יוני", "יולי", "אוג׳", "ספט׳", "אוק׳", "נוב׳", "דצמ׳"];
const EN_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function buildSlots(locale: Locale): Slot[] {
  const today = new Date();
  const slots: Slot[] = [];
  const times = ["09:00", "10:00", "11:00"];

  for (let i = 0; i < 21 && slots.length < 6; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dow = date.getDay();
    if (dow !== 2 && dow !== 4 && dow !== 5) continue;

    const day = locale === "he" ? HE_DAYS[dow] : EN_DAYS[dow];
    const month = locale === "he" ? HE_MONTHS[date.getMonth()] : EN_MONTHS[date.getMonth()];
    const dateISO = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const dateLabel = locale === "he" ? `${date.getDate()} ב${month}` : `${month} ${date.getDate()}`;

    for (const time of times) {
      if (slots.length >= 6) break;
      slots.push({
        id: `${dateISO}-${time}`,
        label: locale === "he" ? `יום ${day}, ${dateLabel} · ${time}` : `${day} ${dateLabel} · ${time}`,
        day,
        time,
        dateISO,
      });
    }
  }

  return slots;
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
  const copy = formChrome[locale];
  const site = getSite(locale).contact;
  const [slots, setSlots] = useState<Slot[]>([]);
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", org: "", message: "" });
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [service, setService] = useState<ServiceId | "">(initialService);

  useEffect(() => {
    setSlots(buildSlots(locale));
  }, [locale]);

  useEffect(() => {
    if (initialService) return;
    const value = new URLSearchParams(window.location.search).get("service") ?? undefined;
    const parsed = parseService(value);
    if (parsed) setService(parsed);
  }, [initialService]);

  const update =
    (key: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: event.target.value });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedSlot) return;
    setState("sending");
    try {
      const slot = slots.find((item) => item.id === selectedSlot);
      const chosen = site.options.find((option) => option.id === service);
      const message = [chosen ? `${site.interest} ${chosen.label}` : "", form.message].filter(Boolean).join("\n\n");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          message,
          locale,
          slot: slot ? slot.label : selectedSlot,
          slotDate: slot?.dateISO || "",
          slotTime: slot?.time || "",
          slotDay: slot?.day || "",
        }),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  };

  const reset = () => {
    setState("idle");
    setForm({ name: "", email: "", phone: "", org: "", message: "" });
    setSelectedSlot(null);
    setService(initialService);
  };

  const Heading = heading;
  const Root = heading === "h1" ? "main" : "section";

  return (
    <Root id={heading === "h1" ? "content" : "contact"} className="relative scroll-mt-24 overflow-hidden px-4 py-16 sm:px-6 md:py-24">
      <div className="hidden" />

      <div className="max-w-3xl mx-auto relative">
        <div className="mb-10 text-start">
          <Heading className="font-display text-h2 text-fg">{site.title}</Heading>
          <p className="mt-4 max-w-2xl text-lg text-muted">{site.intro}</p>
        </div>

        <div className="rounded-lg border border-line bg-surface p-6 md:p-8">
          {state === "sent" ? (
            <div className="min-h-[380px] flex flex-col items-center justify-center text-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-md border border-agent bg-agent/15">
                <CheckCircle2 size={32} className="text-agent" />
              </span>
              <p className="max-w-sm text-lg text-fg">{site.success}</p>
              <p className="text-sm font-semibold text-human">
                {copy.selected}: {slots.find((slot) => slot.id === selectedSlot)?.label}
              </p>
              <button onClick={reset} className="min-h-11 text-sm font-semibold text-human underline">
                {copy.another}
              </button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <h3 className="mb-1 text-lg font-semibold text-fg">{copy.slotTitle}</h3>
                <p className="mb-4 text-sm text-muted">{copy.slotHint}</p>
                {slots.length === 0 ? (
                  <div className="grid sm:grid-cols-2 gap-2" aria-hidden>
                    {Array.from({ length: 6 }).map((_, index) => (
                      <div key={index} className="h-12 animate-pulse rounded-md border border-line-strong" />
                    ))}
                  </div>
                ) : (
                  <div role="radiogroup" aria-label={copy.slotGroup} className="grid sm:grid-cols-2 gap-2">
                    {slots.map((slot) => {
                      const active = selectedSlot === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setSelectedSlot(slot.id)}
                          className={`min-h-11 rounded-md border px-4 py-3 text-start text-sm font-medium ${
                            active
                              ? "border-human-fill bg-human-fill text-on-human"
                              : "border-line-strong text-muted"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Calendar size={15} strokeWidth={1.5} className={active ? "shrink-0 text-on-human" : "shrink-0 text-human"} />
                            <span>{slot.label}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="interest" className="mb-2 block text-sm font-medium text-fg">
                  {site.interest}
                </label>
                <select
                  id="interest"
                  value={service}
                  onChange={(event) => setService(event.target.value as ServiceId | "")}
                  className="min-h-11 w-full rounded-md border border-line-strong bg-surface-2 px-4 text-base text-fg"
                >
                  <option value=""></option>
                  {site.options.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="relative">
                  <User className="absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted" size={17} />
                  <input
                    type="text"
                    required
                    placeholder={copy.name}
                    value={form.name}
                    onChange={update("name")}
                    aria-label={copy.nameLabel}
                    autoComplete="name"
                    className="field"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted" size={17} />
                  <input
                    type="tel"
                    required
                    inputMode="tel"
                    placeholder={copy.phone}
                    value={form.phone}
                    onChange={update("phone")}
                    aria-label={copy.phoneLabel}
                    autoComplete="tel"
                    className="field"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="relative">
                  <Mail className="absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted" size={17} />
                  <input
                    type="email"
                    required
                    placeholder={copy.email}
                    value={form.email}
                    onChange={update("email")}
                    aria-label={copy.emailLabel}
                    autoComplete="email"
                    className="field"
                  />
                </div>
                <div className="relative">
                  <Building2 className="absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted" size={17} />
                  <input
                    type="text"
                    required
                    placeholder={copy.org}
                    value={form.org}
                    onChange={update("org")}
                    aria-label={copy.orgLabel}
                    autoComplete="organization"
                    className="field"
                  />
                </div>
              </div>

              <div className="relative">
                <MessageSquare className="absolute start-4 top-4 pointer-events-none text-muted" size={17} />
                <textarea
                  rows={3}
                  placeholder={site.messagePlaceholder}
                  value={form.message}
                  onChange={update("message")}
                  aria-label={site.messageLabel}
                  className="field resize-none"
                />
              </div>

              <div className="flex items-center gap-2 text-sm text-muted">
                <Clock size={15} />
                {copy.meta}
              </div>

              {state === "error" && (
                <p role="alert" className="text-sm text-danger">
                  {site.error}
                </p>
              )}

              <button
                type="submit"
                disabled={state === "sending" || !selectedSlot}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-human-fill py-4 text-lg font-bold text-on-human disabled:cursor-not-allowed disabled:opacity-60"
              >
                {state === "sending" ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    {copy.sending}
                  </>
                ) : (
                  <>
                    <Send size={18} className="rtl:rotate-180" />
                    {site.submit}
                  </>
                )}
              </button>

              {!selectedSlot && (
                <p className="text-center text-sm text-muted">{copy.needSlot}</p>
              )}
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
