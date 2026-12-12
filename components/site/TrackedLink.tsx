"use client";

import type { ReactNode } from "react";
import { track } from "@vercel/analytics";

export function TrackedLink({
  href,
  event,
  props,
  className,
  children,
  external = false,
}: {
  href: string;
  event: string;
  props: Record<string, string | number>;
  className?: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => track(event, props)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function MailtoLink({
  email,
  location,
  locale,
  className,
  prefix,
  suffix,
}: {
  email: string;
  location: string;
  locale: string;
  className?: string;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <a
      dir="ltr"
      href={`mailto:${email}`}
      className={className}
      onClick={() => track("mailto_click", { location, locale })}
    >
      {prefix}
      {email}
      {suffix}
    </a>
  );
}
