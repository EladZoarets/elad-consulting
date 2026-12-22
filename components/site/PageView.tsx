"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

export function PageView({
  event,
  props,
}: {
  event: string;
  props: Record<string, string>;
}) {
  useEffect(() => {
    track(event, props);
  }, [event, props]);
  return null;
}
