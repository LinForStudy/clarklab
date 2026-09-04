import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { MouseEvent } from "react";
import type { NoteSummary } from "@/lib/notes";

export type FeaturedPick = {
  label: string;
  note: NoteSummary;
};

type FeaturedNotesProps = {
  picks: FeaturedPick[];
  returnTo?: string;
  onOpenNote?: (slug: string) => void;
};

export function FeaturedNotes({ picks, returnTo, onOpenNote }: FeaturedNotesProps) {
  if (!picks.length) return null;

  function handleClick(event: MouseEvent<HTMLAnchorElement>, slug: string) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    onOpenNote?.(slug);
  }

  return (
    <section className="notes-featured" aria-labelledby="notes-featured-title">
      <div className="notes-featured__head">
        <h2 id="notes-featured-title">
          <Sparkles size={18} />
          精选实践
        </h2>
        <span>从项目里沉淀出的代表性判断</span>
      </div>
      <div className="notes-featured__grid">
        {picks.map(({ label, note }) => (
          <Link href={returnTo ? `/notes/${note.slug}/?returnTo=${encodeURIComponent(returnTo)}` : `/notes/${note.slug}/`} className="notes-featured-card" key={note.slug} data-note-slug={note.slug} onClick={(event) => handleClick(event, note.slug)}>
            <span className="notes-featured-card__tag">{label}</span>
            <h3>{note.title}</h3>
            <p>{note.summary}</p>
            <span className="notes-featured-card__read">
              阅读全文
              <ArrowRight />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}