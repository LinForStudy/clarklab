import type { Note } from "@/lib/notes";
import { CalendarDays, Clock, User } from "lucide-react";
import { ContentMetric } from "@/components/analytics/content-metric";

type NoteDetailHeaderProps = {
  note: Note;
};

export function NoteDetailHeader({ note }: NoteDetailHeaderProps) {
  return (
    <header className="note-detail-header">
      <div className="note-detail-header__archive" aria-label="笔记档案">
        <span>NOTE ARCHIVE</span>
        <b>{note.origin}</b>
        {note.series ? <b className="note-detail-header__series">{note.series}</b> : null}
        <em>{note.publishedAt}</em>
      </div>
      <div className="note-detail-header__tags">
        {note.tags.map((t) => (
          <span className="note-chip" key={t}>
            {t}
          </span>
        ))}
      </div>
      <h1>{note.title}</h1>
      <p className="note-detail-header__summary">{note.summary}</p>
      <div className="note-detail-header__meta">
        <span>
          <User /> {note.author}
        </span>
        <span>
          <CalendarDays /> 更新于 {note.updatedAt}
        </span>
        <span>
          <Clock size={14} /> 阅读约 {note.readingMinutes} 分钟
        </span>
        <ContentMetric kind="article" slug={note.slug} eventType="article_view" initialCount={note.viewCount} />
      </div>
      {note.memoryKeys.length ? (
        <div className="note-detail-header__memory" aria-label="本文记忆点">
          <span>本文记忆点</span>
          <div>
            {note.memoryKeys.slice(0, 6).map((key) => (
              <em key={key}>{key}</em>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}