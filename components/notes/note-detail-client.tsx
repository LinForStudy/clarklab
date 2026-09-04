"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Note, NoteSummary } from "@/lib/notes";
import { NoteDetailHeader } from "./note-detail-header";
import { NoteArticleContent } from "./note-article-content";
import { NoteReadingTools } from "./note-reading-tools";
import { RelatedNotes } from "./related-notes";
import { NoteBackLink } from "./note-back-link";
import { NoteNextLink } from "./note-next-link";

type NoteDetailClientProps = {
  slug: string;
  initialNote: Note;
  initialRelated?: NoteSummary[];
  initialNextNote?: NoteSummary;
};

export function NoteDetailClient({ slug, initialNote: note, initialRelated = [], initialNextNote }: NoteDetailClientProps) {
  const hasSeriesRelated = initialRelated.some((item) => note.series && item.series === note.series);

  return (
    <section className="container page note-detail-page">
      <NoteBackLink className="back" fallbackSlug={slug}>
        <ArrowLeft />
        返回工作笔记
      </NoteBackLink>

      <NoteDetailHeader note={note} />

      <div className="note-detail-shell">
        <div className="note-detail-main">
          <NoteReadingTools toc={note.toc} series={note.series} memoryKeys={note.memoryKeys} articleId={`note-${note.slug}`} variant="mobile" />
          <NoteArticleContent note={note} />
        </div>
        <NoteReadingTools toc={note.toc} series={note.series} memoryKeys={note.memoryKeys} articleId={`note-${note.slug}`} />
      </div>

      <RelatedNotes notes={initialRelated} title={hasSeriesRelated ? "同系列继续读" : "相关笔记"} />

      <div className="note-detail-actions">
        <NoteBackLink className="note-detail-actions__button note-detail-actions__button--ghost" fallbackSlug={note.slug}>
          返回工作笔记
        </NoteBackLink>
        {initialNextNote ? (
          <NoteNextLink slug={initialNextNote.slug} className="note-detail-actions__button note-detail-actions__button--primary">
            继续读下一篇
            <ArrowRight />
          </NoteNextLink>
        ) : null}
      </div>
    </section>
  );
}