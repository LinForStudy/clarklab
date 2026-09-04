import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { NoteDetailClient } from "@/components/notes/note-detail-client";
import { fetchArticleBySlug, fetchArticleList } from "@/lib/articles-api";
import type { NoteSummary } from "@/lib/notes";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type NoteRouteParams = {
  slug: string;
};

function decodeArticleSlug(value: string): string {
  let slug = value;
  for (let i = 0; i < 2; i += 1) {
    try {
      const decoded = decodeURIComponent(slug);
      if (decoded === slug) break;
      slug = decoded;
    } catch {
      break;
    }
  }
  return slug;
}

function relatedNotes(note: { slug: string; tags: string[]; series?: string }, notes: NoteSummary[], count = 3): NoteSummary[] {
  return notes
    .filter((item) => item.slug !== note.slug)
    .sort((a, b) => {
      const bScore = b.tags.filter((tag) => note.tags.includes(tag)).length + (b.series && b.series === note.series ? 2 : 0);
      const aScore = a.tags.filter((tag) => note.tags.includes(tag)).length + (a.series && a.series === note.series ? 2 : 0);
      return bScore - aScore || b.updatedAt.localeCompare(a.updatedAt);
    })
    .slice(0, count);
}

const loadArticlePage = cache(async (slugParam: string) => {
  const slug = decodeArticleSlug(slugParam);
  const note = await fetchArticleBySlug(slug);
  if (!note) return null;

  let related: NoteSummary[] = [];
  let nextNote: NoteSummary | undefined;
  if (note.projectArea) {
    const list = await fetchArticleList({ page: 1, pageSize: 50, category: note.projectArea });
    related = relatedNotes(note, list.items, 3);
    const currentIndex = list.items.findIndex((item) => item.slug === note.slug);
    if (currentIndex >= 0 && currentIndex < list.items.length - 1) {
      nextNote = list.items[currentIndex + 1];
    }
  }

  return { note, related, nextNote };
});

export async function generateMetadata({ params }: { params: Promise<NoteRouteParams> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await loadArticlePage(slug);
  if (!page) return pageMetadata({ title: "文章不存在", path: `/notes/${decodeArticleSlug(slug)}/` });
  return pageMetadata({
    title: page.note.title,
    description: page.note.seoDescription || page.note.summary,
    path: `/notes/${page.note.slug}/`,
    keywords: [...page.note.tags, "ClarkLab", "工作笔记"],
    ogImage: page.note.cover || "/og/clarklab.webp",
  });
}

export default async function NotePage({ params }: { params: Promise<NoteRouteParams> }) {
  const { slug } = await params;
  const page = await loadArticlePage(slug);
  if (!page) notFound();
  return <NoteDetailClient key={page.note.slug} slug={page.note.slug} initialNote={page.note} initialRelated={page.related} initialNextNote={page.nextNote} />;
}
