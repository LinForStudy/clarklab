"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

type NoteBackLinkProps = {
  className: string;
  children: ReactNode;
  fallbackSlug?: string;
};

const NOTES_RETURN_STATE_KEY = "clarklab-notes-return-state";

function safeNotesReturnHref(value: string | null): string {
  if (!value) return "";
  return value === "/notes/" || value.startsWith("/notes/?") ? value : "";
}

type SavedNotesReturnState = {
  href?: unknown;
  scrollY?: unknown;
  slug?: unknown;
  savedAt?: unknown;
};

function markSavedNotesRestore(href: string, fallbackSlug = ""): string {
  try {
    const raw = window.sessionStorage.getItem(NOTES_RETURN_STATE_KEY);
    const value = raw ? (JSON.parse(raw) as SavedNotesReturnState) : {};
    const savedHref = typeof value.href === "string" ? safeNotesReturnHref(value.href) : "";
    const nextHref = href || savedHref;
    if (!nextHref) return "";
    window.sessionStorage.setItem(
      NOTES_RETURN_STATE_KEY,
      JSON.stringify({
        href: nextHref,
        scrollY: typeof value.scrollY === "number" ? Math.max(0, value.scrollY) : 0,
        slug: typeof value.slug === "string" && value.slug ? value.slug : fallbackSlug,
        savedAt: typeof value.savedAt === "number" ? value.savedAt : Date.now(),
        restoreOnReturn: true,
      }),
    );
    return nextHref;
  } catch {
    return href;
  }
}

export function NoteBackLink({ className, children, fallbackSlug }: NoteBackLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const params = new URLSearchParams(window.location.search);
    const href = markSavedNotesRestore(safeNotesReturnHref(params.get("returnTo")), fallbackSlug) || "/notes/";
    event.preventDefault();
    window.location.assign(href);
  }

  return (
    <Link href="/notes/" className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}