"use client";

import { useEffect } from "react";

export const TRAFFIC_KEY = "traffic-source";

export type TrafficSource = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  referrer: string;
};

export function readTraffic(): TrafficSource {
  const empty = { utm_source: "", utm_medium: "", utm_campaign: "", utm_content: "", utm_term: "", referrer: "" };
  if (typeof window === "undefined") return empty;
  try {
    const raw = sessionStorage.getItem(TRAFFIC_KEY);
    if (!raw) return empty;
    return { ...empty, ...(JSON.parse(raw) as Partial<TrafficSource>) };
  } catch {
    return empty;
  }
}

export function submitSource(traffic: TrafficSource) {
  if (traffic.utm_source) return traffic.utm_source;
  if (traffic.referrer) return traffic.referrer;
  return "direct";
}

export function TrafficCapture() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(TRAFFIC_KEY)) return;
      const params = new URLSearchParams(window.location.search);
      let referrer = "";
      if (document.referrer) {
        try {
          referrer = new URL(document.referrer).hostname;
        } catch {
          referrer = "";
        }
      }
      const data: TrafficSource = {
        utm_source: params.get("utm_source") ?? "",
        utm_medium: params.get("utm_medium") ?? "",
        utm_campaign: params.get("utm_campaign") ?? "",
        utm_content: params.get("utm_content") ?? "",
        utm_term: params.get("utm_term") ?? "",
        referrer,
      };
      sessionStorage.setItem(TRAFFIC_KEY, JSON.stringify(data));
    } catch {
      /* sessionStorage can be unavailable */
    }
  }, []);
  return null;
}
