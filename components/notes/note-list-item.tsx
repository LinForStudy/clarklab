import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";
import type { MouseEvent } from "react";
import type { NoteSummary } from "@/lib/notes";

type NoteListItemProps = {
  note: NoteSummary;
  index?: number;
  tagActive: string;
  returnTo: string;
  onOpenNote: (slug: string) => void;
};

export function NoteListItem({ note, index, tagActive, returnTo, onOpenNote }: NoteListItemProps) {
  const href = returnTo ? `/notes/${note.slug}/?returnTo=${encodeURIComponent(returnTo)}` : `/notes/${note.slug}/`;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    onOpenNote(note.slug);
  }
  const primaryTopic = note.projectArea || note.tags[0];
  const showSeries = note.series && note.series !== primaryTopic;

  return (
    <li className="note-list-item" data-note-slug={note.slug}>
      <Link href={href} className="note-list-item__link" onClick={handleClick}>
        <span className="note-list-item__index">{String(index).padStart(2, "0")}</span>
        <span className="note-list-item__body">
          <span className="note-list-item__title">{note.title}</span>
          <span className="note-list-item__summary">{note.summary}</span>
          <span className="note-list-item__meta">
            {primaryTopic ? <em className={tagActive === primaryTopic ? "current" : ""}>{primaryTopic}</em> : null}
            {showSeries ? <em className="series">{note.series}</em> : null}
            <time>{note.updatedAt}</time>
            <em className="note-list-item__views"><Eye size={13} /> 阅读 {note.viewCount ?? 0}</em>
          </span>
        </span>
        <span className="note-list-item__read">
          阅读全文
          <ArrowRight />
        </span>
      </Link>
    </li>
  );
}