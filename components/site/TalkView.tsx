"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

export function TalkView({ slug, locale }: { slug: string; locale: string }) {
  useEffect(() => {
    track("talk_view", { slug, locale });
  }, [slug, locale]);
  return null;
}
