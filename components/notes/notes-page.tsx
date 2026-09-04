"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Inbox } from "lucide-react";
import type { ArticleCategory, ArticleListResponse } from "@/lib/articles-api";
import { publicApiBaseUrl, normalizeDate } from "@/lib/articles-client";
import { NotesPageHeader } from "./notes-page-header";
import { NotesSearchBar } from "./notes-search-bar";
import { NotesFilterChips } from "./notes-filter-chips";
import { NoteListItem } from "./note-list-item";
import { NotesSidebarInfo } from "./notes-sidebar-info";
import { AskClarkLab } from "./ask-clarklab";
import { FeaturedNotes, type FeaturedPick } from "@/components/work-notes/featured-notes";
import type { NoteSummary } from "@/lib/notes";

export type NotesPageStats = {
  total: number;
  retrospectives: number;
  topics: number;
  categories: ArticleCategory[];
};

type SortOrder = "latest" | "earliest";

type NotesPageProps = {
  initialData: ArticleListResponse;
  initialAllArticles: NoteSummary[];
  initialCategory: string;
  initialQuery: string;
  initialPage: number;
  initialSort: SortOrder;
  initialError?: string;
};

const FEATURED_SLUGS: { slug: string; label: string }[] = [
  { slug: "yolo-dataset-not-only-model", label: "AI识别" },
  { slug: "photo-gps-is-not-target-position", label: "GIS" },
  { slug: "mqtt-real-time-info-ai-clue-traceability", label: "物联网" },
];

function getInitialParam(name: string): string {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get(name) ?? "";
}

function getInitialPage(): number {
  const value = Number(getInitialParam("page"));
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 1;
}

function getInitialSort(): SortOrder {
  return getInitialParam("sort") === "earliest" ? "earliest" : "latest";
}

const NOTES_RETURN_STATE_KEY = "clarklab-notes-return-state";

type NotesReturnState = {
  href: string;
  scrollY: number;
  slug: string;
  savedAt: number;
  restoreOnReturn?: boolean;
};

function readNotesReturnState(): NotesReturnState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(NOTES_RETURN_STATE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<NotesReturnState>;
    if (typeof value.href !== "string" || typeof value.slug !== "string" || typeof value.scrollY !== "number") return null;
    return {
      href: value.href,
      slug: value.slug,
      scrollY: Math.max(0, value.scrollY),
      savedAt: typeof value.savedAt === "number" ? value.savedAt : 0,
      restoreOnReturn: value.restoreOnReturn === true,
    };
  } catch {
    return null;
  }
}

function normalizeNotesHref(value: string): string {
  const url = new URL(value, window.location.origin);
  const params = new URLSearchParams();
  const category = url.searchParams.get("category");
  const q = url.searchParams.get("q");
  const sortValue = url.searchParams.get("sort") || "latest";
  const pageValue = url.searchParams.get("page");
  if (category && category !== "全部") params.set("category", category);
  if (q) params.set("q", q);
  params.set("sort", sortValue === "earliest" ? "earliest" : "latest");
  if (pageValue && Number(pageValue) > 1) params.set("page", String(Math.floor(Number(pageValue))));
  const queryString = params.toString();
  return queryString ? `/notes/?${queryString}` : "/notes/";
}

function currentNotesHref(): string {
  return normalizeNotesHref(window.location.href);
}

function scrollToSavedNotePosition(state: NotesReturnState) {
  const target = Array.from(document.querySelectorAll<HTMLElement>("[data-note-slug]")).find(
    (item) => item.dataset.noteSlug === state.slug,
  );
  if (state.scrollY > 0) {
    window.scrollTo({ top: state.scrollY, behavior: "auto" });
    return;
  }
  target?.scrollIntoView({ block: "center", behavior: "auto" });
}

function buildPageList(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const wanted = new Set<number>([1, total, current - 1, current, current + 1]);
  const sorted = [...wanted].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const result: (number | "…")[] = [];
  let prev = 0;
  for (const p of sorted) {
    if (p - prev > 1) result.push("…");
    result.push(p);
    prev = p;
  }
  return result;
}

export function NotesPage({
  initialData,
  initialAllArticles,
  initialCategory,
  initialQuery,
  initialPage,
  initialSort,
  initialError = "",
}: NotesPageProps) {
  const [query, setQuery] = useState(initialQuery || (() => getInitialParam("q")));
  const [activeCategory, setActiveCategory] = useState(initialCategory || (() => getInitialParam("category") || "全部"));
  const [page, setPage] = useState(initialPage || getInitialPage);
  const [sort, setSort] = useState<SortOrder>(initialSort || getInitialSort);
  const [data, setData] = useState<ArticleListResponse | null>(initialData);
  const [allArticles, setAllArticles] = useState<NoteSummary[]>(initialAllArticles);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError ? "工作笔记加载失败，请稍后再试。" : "");
  const didRestoreScroll = useRef(false);
  const didSkipInitialPageFetch = useRef(false);
  const shouldScrollToList = useRef(false);
  const listRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => data?.categories.map((item) => item.name) ?? [], [data?.categories]);

  const stats: NotesPageStats | null = useMemo(() => {
    if (!data) return null;
    const statArticles = allArticles.length ? allArticles : data.items;
    const topics = new Set<string>();
    statArticles.forEach((note) => note.tags.forEach((tag) => topics.add(tag)));
    const retrospectives = statArticles.filter(
      (note) =>
        note.series === "项目复盘" ||
        note.projectArea === "项目复盘" ||
        note.tags.includes("项目盘点") ||
        note.tags.includes("复盘"),
    ).length;
    return {
      total: data.total,
      categories: data.categories,
      retrospectives,
      topics: Math.max(topics.size, data.categories.length),
    };
  }, [data, allArticles]);

  const featured: FeaturedPick[] = useMemo(() => {
    if (!allArticles.length) return [];
    return FEATURED_SLUGS.flatMap(({ slug, label }) => {
      const note = allArticles.find((item) => item.slug === slug);
      return note ? [{ label, note }] : [];
    });
  }, [allArticles]);

  const returnTo = useMemo(() => {
    const params = new URLSearchParams();
    if (activeCategory !== "全部") params.set("category", activeCategory);
    if (query.trim()) params.set("q", query.trim());
    params.set("sort", sort);
    if (page > 1) params.set("page", String(page));
    const queryString = params.toString();
    return queryString ? `/notes/?${queryString}` : "/notes/";
  }, [activeCategory, page, query, sort]);

  function rememberNotePosition(slug: string) {
    const state: NotesReturnState = {
      href: returnTo,
      scrollY: window.scrollY,
      slug,
      savedAt: Date.now(),
    };
    window.sessionStorage.setItem(NOTES_RETURN_STATE_KEY, JSON.stringify(state));
  }

  // Fetch all articles once for stats and featured
  useEffect(() => {
    const controller = new AbortController();
    const fetchAll = async () => {
      const summaries: NoteSummary[] = [];
      let currentPage = 1;
      let totalPages = 1;
      do {
        const url = new URL(`${publicApiBaseUrl()}/articles`, window.location.origin);
        url.searchParams.set("page", String(currentPage));
        url.searchParams.set("pageSize", "50");
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const payload = (await response.json()) as ArticleListResponse;
        summaries.push(
          ...payload.items.map((item) => ({
            ...item,
            publishedAt: normalizeDate(item.publishedAt),
            updatedAt: normalizeDate(item.updatedAt || item.publishedAt),
          })),
        );
        totalPages = payload.totalPages;
        currentPage++;
      } while (currentPage <= totalPages);
      setAllArticles(summaries);
    };
    if (initialAllArticles.length) return () => controller.abort();
    fetchAll().catch((err: unknown) => {
      if (err instanceof DOMException && err.name === "AbortError") return;
      console.error("Failed to fetch all articles:", err);
    });
    return () => controller.abort();
  }, [initialAllArticles.length]);

  // Fetch paginated data for current view
  useEffect(() => {
    const isInitialView =
      !didSkipInitialPageFetch.current &&
      page === initialData.page &&
      sort === initialSort &&
      query === initialQuery &&
      activeCategory === initialCategory;
    if (isInitialView) {
      didSkipInitialPageFetch.current = true;
      return;
    }

    const controller = new AbortController();
    const url = new URL(`${publicApiBaseUrl()}/articles`, window.location.origin);
    url.searchParams.set("page", String(page));
    url.searchParams.set("pageSize", "20");
    url.searchParams.set("sort", sort);
    if (activeCategory !== "全部") url.searchParams.set("category", activeCategory);
    if (query.trim()) url.searchParams.set("q", query.trim());

    const browserUrl = new URL(window.location.href);
    browserUrl.search = "";
    if (activeCategory !== "全部") browserUrl.searchParams.set("category", activeCategory);
    if (query.trim()) browserUrl.searchParams.set("q", query.trim());
    browserUrl.searchParams.set("sort", sort);
    if (page > 1) browserUrl.searchParams.set("page", String(page));
    window.history.replaceState(null, "", `${browserUrl.pathname}${browserUrl.search}`);

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<ArticleListResponse>;
      })
      .then((payload) => {
        setData({
          ...payload,
          items: (payload.items ?? []).map((item) => ({
            ...item,
            publishedAt: normalizeDate(item.publishedAt),
            updatedAt: normalizeDate(item.updatedAt || item.publishedAt),
          })),
        });
        setError("");
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError("工作笔记加载失败，请稍后再试。");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [activeCategory, initialCategory, initialData.page, initialQuery, initialSort, page, query, sort]);

  useEffect(() => {
    if (!data || didRestoreScroll.current || data.page !== page) return;
    const state = readNotesReturnState();
    if (!state || !state.restoreOnReturn || normalizeNotesHref(state.href) !== currentNotesHref()) return;
    didRestoreScroll.current = true;
    window.sessionStorage.setItem(NOTES_RETURN_STATE_KEY, JSON.stringify({ ...state, restoreOnReturn: false }));
    // Wait for DOM to be fully rendered
    setTimeout(() => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => scrollToSavedNotePosition(state));
      });
    }, 100);
  }, [data, page]);

  useEffect(() => {
    if (!data || !shouldScrollToList.current || data.page !== page) return;
    shouldScrollToList.current = false;
    window.requestAnimationFrame(() => listRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  }, [data, page]);
  function changeCategory(category: string) {
    setLoading(true);
    setError("");
    setActiveCategory(category);
    setPage(1);
  }

  function changeQuery(value: string) {
    setLoading(true);
    setError("");
    setQuery(value);
    setPage(1);
  }

  function changeSort(value: SortOrder) {
    setLoading(true);
    setError("");
    setSort(value);
    setPage(1);
  }

  function changePage(nextPage: number) {
    setLoading(true);
    setError("");
    shouldScrollToList.current = true;
    setPage(nextPage);
  }

  if (!data || !stats) {
    return (
      <section className="container page notes-page">
        <p className="notes-loading">加载中...</p>
      </section>
    );
  }

  const pageList = buildPageList(data.page, data.totalPages);

  return (
    <section className="container page notes-page">
      <NotesPageHeader stats={stats} />
      <AskClarkLab />

      <FeaturedNotes picks={featured} returnTo={returnTo} onOpenNote={rememberNotePosition} />

      <div className="notes-controls">
        <NotesSearchBar query={query} onChange={changeQuery} />
        <div className="notes-controls__row">
          <NotesFilterChips tags={categories} active={activeCategory} onChange={changeCategory} label="分类筛选" />
          <label className="notes-sort">
            <span>排序</span>
            <select
              value={sort}
              onChange={(event) => changeSort(event.target.value as SortOrder)}
              aria-label="排序方式"
            >
              <option value="latest">最新发布</option>
              <option value="earliest">最早发布</option>
            </select>
          </label>
        </div>
      </div>

      <div className="notes-layout">
        <div className="notes-main" ref={listRef}>
          <p className="notes-count" aria-live="polite">
            {activeCategory === "全部"
              ? `全部 ${data.total} 篇`
              : `「${activeCategory}」 ${data.total} 篇`}
            {loading ? <span> 加载中...</span> : null}
          </p>
          {error ? <p className="notes-error">{error}</p> : null}
          {data.items.length ? (
            <>
              <ol className="notes-index">
                {data.items.map((n, i) => (
                  <NoteListItem key={n.slug} note={n} index={(data.page - 1) * data.pageSize + i + 1} tagActive={activeCategory} returnTo={returnTo} onOpenNote={rememberNotePosition} />
                ))}
              </ol>
              {data.totalPages > 1 && (
                <nav className="notes-pagination" aria-label="工作笔记分页">
                  <button
                    className="notes-pagination__arrow"
                    onClick={() => changePage(Math.max(1, data.page - 1))}
                    disabled={data.page <= 1 || loading}
                    aria-label="上一页"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <div className="notes-pagination__numbers">
                    {pageList.map((p, i) =>
                      p === "…" ? (
                        <span className="notes-pagination__ellipsis" key={`ellipsis-${i}`}>
                          …
                        </span>
                      ) : (
                        <button
                          key={p}
                          className={`notes-pagination__number${p === data.page ? " active" : ""}`}
                          onClick={() => changePage(p)}
                          disabled={loading}
                          aria-current={p === data.page ? "page" : undefined}
                        >
                          {p}
                        </button>
                      ),
                    )}
                  </div>
                  <button
                    className="notes-pagination__arrow"
                    onClick={() => changePage(Math.min(data.totalPages, data.page + 1))}
                    disabled={data.page >= data.totalPages || loading}
                    aria-label="下一页"
                  >
                    <ChevronRight size={16} />
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="empty notes-empty">
              <Inbox />
              <h2>没有找到匹配的笔记</h2>
              <p>换个关键词或分类试试。</p>
              <button
                className="secondary"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("全部");
                  changePage(1);
                }}
              >
                清除筛选
              </button>
            </div>
          )}

          <div className="notes-mobile-side">
            <NotesSidebarInfo
              notes={data.items}
              categories={data.categories}
              activeCategory={activeCategory}
              onCategoryChange={changeCategory}
            />
          </div>
        </div>

        <NotesSidebarInfo
          notes={data.items}
          categories={data.categories}
          activeCategory={activeCategory}
          onCategoryChange={changeCategory}
        />
      </div>
    </section>
  );
}
