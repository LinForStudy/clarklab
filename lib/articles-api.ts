import type { Note, NoteSummary, NoteTocItem } from "@/lib/notes";
import { createNoteHeadingId } from "@/lib/notes";

export type ArticleCategory = {
  name: string;
  count: number;
};

export type ArticleListResponse = {
  items: NoteSummary[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  categories: ArticleCategory[];
};

const defaultApiBaseUrl = "http://127.0.0.1:8000/api";
const ARTICLES_CACHE_TAG = "articles";
const ARTICLE_LIST_REVALIDATE_SECONDS = 60;
const ARTICLE_DETAIL_REVALIDATE_SECONDS = 300;

function serverApiBaseUrl(): string {
  return process.env.CLARKLAB_API_BASE_URL || defaultApiBaseUrl;
}

function normalizeDate(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.slice(0, 10);
}

function articleToSummary(item: Record<string, unknown>): NoteSummary {
  return {
    slug: String(item.slug ?? ""),
    title: String(item.title ?? ""),
    summary: String(item.summary ?? ""),
    tags: Array.isArray(item.tags) ? item.tags.filter((tag): tag is string => typeof tag === "string") : [],
    publishedAt: normalizeDate(item.publishedAt),
    updatedAt: normalizeDate(item.updatedAt || item.publishedAt),
    readingMinutes: 6,
    viewCount: Number(item.viewCount ?? 0),
    author: "Clark",
    origin: "现场记录",
    projectArea: typeof item.category === "string" ? item.category : undefined,
    sourceType: undefined,
    series: typeof item.category === "string" ? item.category : undefined,
    memoryKeys: [],
    sourceRefs: [],
    status: "published",
    cover: undefined,
    related: [],
    seoDescription: typeof item.summary === "string" ? item.summary : undefined,
  };
}

function getNoteToc(content: string): NoteTocItem[] {
  const usedIds = new Map<string, number>();
  const items: NoteTocItem[] = [];
  let inCodeBlock = false;

  for (const line of content.split(/\r?\n/)) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(##|###)\s+(.+)$/.exec(line);
    if (!match) continue;

    const text = match[2]
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[`*_~]/g, "")
      .trim();
    if (!text) continue;

    items.push({
      id: createNoteHeadingId(text, usedIds),
      text,
      level: match[1] === "##" ? 2 : 3,
    });
  }

  return items;
}

export async function fetchArticleList(params: { page?: number; pageSize?: number; category?: string; q?: string; sort?: "latest" | "earliest"; revalidateSeconds?: number } = {}): Promise<ArticleListResponse> {
  const url = new URL(`${serverApiBaseUrl()}/articles`);
  if (params.page) url.searchParams.set("page", String(params.page));
  if (params.pageSize) url.searchParams.set("pageSize", String(params.pageSize));
  if (params.category && params.category !== "全部") url.searchParams.set("category", params.category);
  if (params.q) url.searchParams.set("q", params.q);
  if (params.sort) url.searchParams.set("sort", params.sort);

  const response = await fetch(url, { next: { revalidate: params.revalidateSeconds ?? ARTICLE_LIST_REVALIDATE_SECONDS, tags: [ARTICLES_CACHE_TAG] } });
  if (!response.ok) throw new Error(`Unable to load articles: ${response.status}`);
  const payload = (await response.json()) as Record<string, unknown>;
  const categories = Array.isArray(payload.categories)
    ? payload.categories.map((item) => ({
        name: String((item as Record<string, unknown>).name ?? ""),
        count: Number((item as Record<string, unknown>).count ?? 0),
      })).filter((item) => item.name)
    : [];

  return {
    items: Array.isArray(payload.items) ? payload.items.map((item) => articleToSummary(item as Record<string, unknown>)) : [],
    total: Number(payload.total ?? 0),
    page: Number(payload.page ?? 1),
    pageSize: Number(payload.pageSize ?? params.pageSize ?? 20),
    totalPages: Number(payload.totalPages ?? 1),
    categories,
  };
}

export async function fetchAllArticleSlugs(): Promise<string[]> {
  const first = await fetchArticleList({ page: 1, pageSize: 50 });
  const slugs = first.items.map((item) => item.slug);
  for (let page = 2; page <= first.totalPages; page += 1) {
    const next = await fetchArticleList({ page, pageSize: 50 });
    slugs.push(...next.items.map((item) => item.slug));
  }
  return slugs;
}

export async function fetchAllArticleSummaries(revalidateSeconds?: number): Promise<NoteSummary[]> {
  const first = await fetchArticleList({ page: 1, pageSize: 50, revalidateSeconds });
  const summaries = first.items;
  for (let page = 2; page <= first.totalPages; page += 1) {
    const next = await fetchArticleList({ page, pageSize: 50, revalidateSeconds });
    summaries.push(...next.items);
  }
  return summaries;
}

export async function fetchArticleBySlug(slug: string): Promise<Note | undefined> {
  const response = await fetch(`${serverApiBaseUrl()}/articles/${encodeURIComponent(slug)}`, { next: { revalidate: ARTICLE_DETAIL_REVALIDATE_SECONDS, tags: [ARTICLES_CACHE_TAG] } });
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`Unable to load article: ${response.status}`);
  const payload = (await response.json()) as Record<string, unknown>;
  const summary = articleToSummary(payload);
  const content = typeof payload.content === "string" ? payload.content : "";
  return {
    ...summary,
    content,
    toc: getNoteToc(content),
  };
}
