"use client";

import { Eye } from "lucide-react";
import { useEffect, useState } from "react";

type Props = { kind: "article" | "project"; slug: string; eventType?: "article_view" | "project_view" | "tool_open" | "game_play"; initialCount?: number; label?: string };

export function ContentMetric({ kind, slug, eventType, initialCount = 0, label }: Props) {
  const [count, setCount] = useState(initialCount);
  useEffect(() => {
    const url = eventType ? "/api/analytics/events" : `/api/analytics/content-counts?kind=${kind}&slugs=${encodeURIComponent(slug)}`;
    const options = eventType ? { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin" as const, body: JSON.stringify({ eventType, contentKind: kind, contentSlug: slug }) } : { credentials: "same-origin" as const };
    fetch(url, options).then((response) => response.ok ? response.json() : null).then((data) => { const value = eventType ? data?.count : data?.counts?.[slug]; if (typeof value === "number") setCount(value); }).catch(() => undefined);
  }, [eventType, kind, slug]);
  return <span className="content-metric"><Eye size={14} /> {label ?? (kind === "article" ? "阅读" : "访问")} {count}</span>;
}

export function SiteVisitTracker() {
  useEffect(() => { void fetch("/api/analytics/events", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify({ eventType: "site_visit" }) }); }, []);
  return null;
}