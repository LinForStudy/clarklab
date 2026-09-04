"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

type NoteNextLinkProps = {
  slug: string;
  className: string;
  children: ReactNode;
};

function safeNotesReturnHref(value: string | null): string {
  if (!value) return "";
  return value === "/notes/" || value.startsWith("/notes/?") ? value : "";
}

export function NoteNextLink({ slug, className, children }: NoteNextLinkProps) {
  const baseHref = `/notes/${slug}/`;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const params = new URLSearchParams(window.location.search);
    const returnTo = safeNotesReturnHref(params.get("returnTo"));
    if (!returnTo) return;
    event.preventDefault();
    window.location.assign(`${baseHref}?returnTo=${encodeURIComponent(returnTo)}`);
  }

  return (
    <Link href={baseHref} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}