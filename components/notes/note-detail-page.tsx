import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Note, NoteSummary } from "@/lib/notes";
import { NoteDetailHeader } from "./note-detail-header";
import { NoteArticleContent } from "./note-article-content";
import { NoteReadingTools } from "./note-reading-tools";
import { RelatedNotes } from "./related-notes";
import { NoteBackLink } from "./note-back-link";
import { NoteNextLink } from "./note-next-link";

type NoteDetailPageProps = {
  note: Note;
  related: NoteSummary[];
  nextNote?: NoteSummary;
};

export function NoteDetailPage({ note, related, nextNote }: NoteDetailPageProps) {
  const hasSeriesRelated = related.some((item) => note.series && item.series === note.series);

  return (
    <section className="container page note-detail-page">
      <NoteBackLink className="back">
        <ArrowLeft />
        返回工作笔记
      </NoteBackLink>

      <NoteDetailHeader note={note} />

      <div className="note-detail-shell">
        <div className="note-detail-main">
          <NoteReadingTools
            toc={note.toc}
            series={note.series}
            memoryKeys={note.memoryKeys}
            articleId={`note-${note.slug}`}
            variant="mobile"
          />
          <NoteArticleContent note={note} />
        </div>
        <NoteReadingTools toc={note.toc} series={note.series} memoryKeys={note.memoryKeys} articleId={`note-${note.slug}`} />
      </div>

      <RelatedNotes notes={related} title={hasSeriesRelated ? "同系列继续读" : "相关笔记"} />

      <div className="note-detail-actions">
        <NoteBackLink className="note-detail-actions__button note-detail-actions__button--ghost">
          返回工作笔记
        </NoteBackLink>
        {nextNote ? (
          <NoteNextLink slug={nextNote.slug} className="note-detail-actions__button note-detail-actions__button--primary">
            继续读下一篇
            <ArrowRight />
          </NoteNextLink>
        ) : null}
      </div>
    </section>
  );
}