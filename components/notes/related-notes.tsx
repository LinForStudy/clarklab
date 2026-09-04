import Link from "next/link";
import type { NoteSummary } from "@/lib/notes";

type RelatedNotesProps = {
  notes: NoteSummary[];
  title?: string;
};

export function RelatedNotes({ notes, title = "相关笔记" }: RelatedNotesProps) {
  if (!notes.length) return null;
  return (
    <section className="related-notes">
      <h2>{title}</h2>
      <div className="related-notes__list">
        {notes.map((n) => (
          <Link href={`/notes/${n.slug}/`} key={n.slug} className="related-notes__item">
            <h3>{n.title}</h3>
            <p>{n.summary}</p>
            <span className="related-notes__meta">
              {n.series ? <em className="is-series">{n.series}</em> : null}
              {n.tags.slice(0, 2).map((t) => (
                <em key={t}>{t}</em>
              ))}
              <time>{n.updatedAt}</time>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}