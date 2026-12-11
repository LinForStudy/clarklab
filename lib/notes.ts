import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type NoteOrigin = "项目复盘" | "工具经验" | "技术判断" | "现场记录";
export type NoteStatus = "draft" | "published";

export type NoteTocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type Note = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  viewCount?: number;
  author: string;
  origin: NoteOrigin;
  projectArea?: string;
  sourceType?: string;
  series?: string;
  memoryKeys: string[];
  sourceRefs: string[];
  status: NoteStatus;
  cover?: string;
  content: string;
  toc: NoteTocItem[];
  related?: string[];
  seoDescription?: string;
};

export type NoteSummary = Omit<Note, "content" | "toc">;

export const NOTES_TAGS = [
  "低空经济",
  "无人机",
  "GIS",
  "AI识别",
  "图斑核查",
  "高点视频",
  "项目交付",
];

export const noteTagNames = NOTES_TAGS;

const notesDirectory = path.join(process.cwd(), "content", "knowledge");
const origins: NoteOrigin[] = ["项目复盘", "工具经验", "技术判断", "现场记录"];
const publicKnowledgeRoots = new Set(["01-无人机知识库", "02-招生项目"]);
let cachedNotes: Note[] | null = null;

type GetAllNotesOptions = {
  includeDrafts?: boolean;
};

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asOrigin(value: unknown): NoteOrigin {
  return typeof value === "string" && origins.includes(value as NoteOrigin) ? (value as NoteOrigin) : "现场记录";
}

function asStatus(value: unknown): NoteStatus {
  return value === "draft" ? "draft" : "published";
}

export function createNoteHeadingId(text: string, usedIds: Map<string, number> = new Map()): string {
  const base = text
    .replace(/[`*_#()>]/g, "")
    .replace(/\[/g, "")
    .replace(/\]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
  const fallback = "section";
  const root = base || fallback;
  const count = usedIds.get(root) ?? 0;
  usedIds.set(root, count + 1);
  return count ? `${root}-${count + 1}` : root;
}

function stripMarkdownInline(value: string): string {
  return value
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .trim();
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

    const text = stripMarkdownInline(match[2]);
    if (!text) continue;
    items.push({
      id: createNoteHeadingId(text, usedIds),
      text,
      level: match[1] === "##" ? 2 : 3,
    });
  }

  return items;
}

function relativeSlug(relPath: string): string {
  return relPath
    .replace(/\.md$/, "")
    .split(path.sep)
    .join("-")
    .replace(/[\s]+/g, "-")
    .trim() || "item";
}

function readNoteFile(relPath: string): Note {
  const filePath = path.join(notesDirectory, relPath);
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);
  const pubSlug = asString(data.slug);
  const slug = pubSlug || relativeSlug(relPath);

  return {
    slug,
    title: asString(data.title, slug),
    summary: asString(data.summary),
    tags: asStringArray(data.tags),
    publishedAt: asString(data.publishedAt),
    updatedAt: asString(data.updatedAt, asString(data.publishedAt)),
    readingMinutes: asNumber(data.readingMinutes, 6),
    author: asString(data.author, "Clark"),
    origin: asOrigin(data.origin),
    projectArea: asString(data.projectArea) || undefined,
    sourceType: asString(data.sourceType) || undefined,
    series: asString(data.series) || undefined,
    memoryKeys: asStringArray(data.memoryKeys),
    sourceRefs: asStringArray(data.sourceRefs),
    status: asStatus(data.status),
    cover: asString(data.cover) || undefined,
    content: content.trim(),
    toc: getNoteToc(content),
    related: asStringArray(data.related),
    seoDescription: asString(data.seoDescription) || undefined,
  };
}

function isPublicNotePath(relPath: string): boolean {
  const parts = relPath.split(path.sep);
  const fileName = parts[parts.length - 1]?.toLowerCase() ?? "";
  if (fileName === "readme.md" || fileName === "欢迎.md") return false;
  return parts.length === 1 || publicKnowledgeRoots.has(parts[0]);
}

function toNoteSummary(note: Note): NoteSummary {
  return {
    slug: note.slug,
    title: note.title,
    summary: note.summary,
    tags: note.tags,
    publishedAt: note.publishedAt,
    updatedAt: note.updatedAt,
    readingMinutes: note.readingMinutes,
    author: note.author,
    origin: note.origin,
    projectArea: note.projectArea,
    sourceType: note.sourceType,
    series: note.series,
    memoryKeys: note.memoryKeys,
    sourceRefs: note.sourceRefs,
    status: note.status,
    cover: note.cover,
    related: note.related,
    seoDescription: note.seoDescription,
  };
}

function readAllNoteFiles(): Note[] {
  if (cachedNotes) return cachedNotes;
  const relPaths: string[] = [];
  const walk = (dir: string): void => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile() && entry.name.endsWith(".md")) {
        const relPath = path.relative(notesDirectory, full);
        if (isPublicNotePath(relPath)) relPaths.push(relPath);
      }
    }
  };
  walk(notesDirectory);
  cachedNotes = relPaths
    .map(readNoteFile)
    .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  return cachedNotes;
}

export function getAllNotes(options: GetAllNotesOptions = {}): Note[] {
  const notes = readAllNoteFiles();
  return options.includeDrafts ? notes : notes.filter((note) => note.status === "published");
}

export function getAllNoteSummaries(options: GetAllNotesOptions = {}): NoteSummary[] {
  return getAllNotes(options).map(toNoteSummary);
}

export function getNoteBySlug(slug: string): Note | undefined {
  return getAllNotes().find((note) => note.slug === slug);
}

export function getRelatedNotes(note: Note, count = 3): Note[] {
  const notes = getAllNotes().filter((item) => item.slug !== note.slug);
  const picks: Note[] = [];
  const pickedSlugs = new Set<string>();

  function addPick(candidate: Note | undefined) {
    if (!candidate || candidate.slug === note.slug || pickedSlugs.has(candidate.slug) || picks.length >= count) return;
    picks.push(candidate);
    pickedSlugs.add(candidate.slug);
  }

  notes.filter((item) => note.series && item.series === note.series).forEach(addPick);
  note.related?.forEach((slug) => addPick(notes.find((item) => item.slug === slug)));

  notes
    .sort((a, b) => {
      const bScore = b.tags.filter((tag) => note.tags.includes(tag)).length;
      const aScore = a.tags.filter((tag) => note.tags.includes(tag)).length;
      return bScore - aScore || b.updatedAt.localeCompare(a.updatedAt);
    })
    .forEach(addPick);

  return picks;
}