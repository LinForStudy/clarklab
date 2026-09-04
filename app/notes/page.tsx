import { NotesPage } from "@/components/notes/notes-page";
import { fetchAllArticleSummaries, fetchArticleList, type ArticleListResponse } from "@/lib/articles-api";
import type { NoteSummary } from "@/lib/notes";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "工作笔记",
  path: "/notes/",
  description:
    "Clark 的工作笔记：记录在低空、GIS、无人机、AI 工具和项目交付中反复遇到、想明白、以后还会用到的东西。",
  keywords: ["ClarkLab 工作笔记", "无人机", "GIS", "AI识别", "图斑核查", "项目交付"],
});

const emptyArticleList = (page: number, pageSize: number): ArticleListResponse => ({
  items: [],
  total: 0,
  page,
  pageSize,
  totalPages: 1,
  categories: [],
});

type NotesSearchParams = {
  page?: string;
  q?: string;
  category?: string;
  sort?: string;
};

function getPage(value: string | undefined): number {
  const page = Number(value);
  return Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
}

function getSort(value: string | undefined): "latest" | "earliest" {
  return value === "earliest" ? "earliest" : "latest";
}

export default async function NotesPageRoute({ searchParams }: { searchParams: Promise<NotesSearchParams> }) {
  const params = await searchParams;
  const page = getPage(params.page);
  const pageSize = 20;
  const category = params.category || "全部";
  const q = params.q || "";
  const sort = getSort(params.sort);

  let initialData = emptyArticleList(page, pageSize);
  let initialAllArticles: NoteSummary[] = [];
  let initialError = "";

  try {
    const [list, summaries] = await Promise.all([
      fetchArticleList({ page, pageSize, category, q, sort }),
      fetchAllArticleSummaries(),
    ]);
    initialData = list;
    initialAllArticles = summaries;
  } catch (error) {
    initialError = error instanceof Error ? error.message : "Unable to load articles.";
  }

  return (
    <NotesPage
      initialData={initialData}
      initialAllArticles={initialAllArticles}
      initialCategory={category}
      initialQuery={q}
      initialPage={page}
      initialSort={sort}
      initialError={initialError}
    />
  );
}
