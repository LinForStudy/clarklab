import type {Project} from "@/lib/projects";
import { trainingProject, withTrainingProject } from "@/data/training-project";

const classroomGames: Project = {
  id: "classroom-games", slug: "classroom-games", title: "课堂益智游乐场",
  shortDescription: "全班一起玩记忆翻牌、找规律和接路拼图。",
  description: "适合课堂投屏的互动小游戏。老师可以按座号随机抽选同学上台，全班一起记牌、猜规律、帮小车接路。",
  type: "game", category: "儿童益智", platforms: ["h5"], status: "playable",
  cover: "/projects/classroom-games-cover.webp", icon: "Gamepad2", tags: ["课堂互动", "益智"],
  publishedAt: "2026-11-15", updatedAt: "2026-11-15", featured: false,
  actionType: "play", actionUrl: "/classroom-games.html", displayOrientation: "responsive",
  screenshots: [], features: ["随机座号抽取", "记忆翻牌", "找规律", "接路拼图"],
  audience: ["小学课堂", "亲子家庭"], changelog: [],
};

const defaultApiBaseUrl = "http://127.0.0.1:8000/api";
export const PROJECTS_CACHE_TAG = "projects";
const PROJECTS_REVALIDATE_SECONDS = 300;

function serverApiBaseUrl(): string {
  return process.env.CLARKLAB_API_BASE_URL || defaultApiBaseUrl;
}

function text(value: unknown): string { return typeof value === "string" ? value : ""; }
function list(value: unknown): string[] { return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : []; }
function date(value: unknown): string { return text(value).slice(0, 10); }

export function projectFromApi(value: Record<string, unknown>): Project {
  const changelog = Array.isArray(value.changelog) ? value.changelog.map((entry) => {
    const row = entry as Record<string, unknown>;
    return { date: text(row.date), type: text(row.type) as Project["changelog"][number]["type"], version: text(row.version) || undefined, content: text(row.content) };
  }).filter((entry) => entry.date && entry.content) : [];
  const seoValue = value.seo && typeof value.seo === "object" ? value.seo as Record<string, unknown> : undefined;
  return {
    id: text(value.id), slug: text(value.slug), title: text(value.title), shortDescription: text(value.shortDescription), description: text(value.description),
    type: text(value.type) as Project["type"], category: text(value.category), platforms: list(value.platforms) as Project["platforms"], status: text(value.status) as Project["status"],
    cover: text(value.cover), icon: text(value.icon) || "Box", tags: list(value.tags), version: text(value.version) || undefined, downloadSize: text(value.downloadSize) || undefined,
    publishedAt: date(value.publishedAt), updatedAt: date(value.updatedAt), featured: Boolean(value.featured), heroFeatured: Boolean(value.heroFeatured), heroOrder: typeof value.heroOrder === "number" ? value.heroOrder : undefined,
    actionType: text(value.actionType) as Project["actionType"], actionUrl: text(value.actionUrl) || undefined, qrcodeUrl: text(value.qrcodeUrl) || undefined, embedUrl: text(value.embedUrl) || undefined,
    displayOrientation: text(value.displayOrientation) as Project["displayOrientation"], screenshots: list(value.screenshots), features: list(value.features), audience: list(value.audience), changelog,
    seo: seoValue ? {title:text(seoValue.title)||undefined,description:text(seoValue.description)||undefined,keywords:list(seoValue.keywords),ogImage:text(seoValue.ogImage)||undefined} : undefined, isPublic: typeof value.isPublic === "boolean" ? value.isPublic : undefined,
  };
}

async function getProjects(path: string): Promise<Project[]> {
  const response = await fetch(`${serverApiBaseUrl()}${path}`, { next: { revalidate: PROJECTS_REVALIDATE_SECONDS, tags: [PROJECTS_CACHE_TAG] } });
  if (!response.ok) throw new Error(`Unable to load projects: ${response.status}`);
  const payload = await response.json() as { items?: Record<string, unknown>[] };
  return Array.isArray(payload.items) ? payload.items.map(projectFromApi) : [];
}

export async function fetchProjects(params: {type?: Project["type"]; featured?: boolean; hero?: boolean} = {}): Promise<Project[]> {
  const query = new URLSearchParams();
  if (params.type) query.set("type", params.type);
  if (typeof params.featured === "boolean") query.set("featured", String(params.featured));
  if (typeof params.hero === "boolean") query.set("hero", String(params.hero));
  const projects = withTrainingProject(await getProjects(`/projects${query.size ? `?${query}` : ""}`), params);
  const includeClassroomGames = (!params.type || params.type === "game") && params.featured !== true && params.hero !== true;
  return includeClassroomGames && !projects.some(project => project.slug === classroomGames.slug)
    ? [classroomGames, ...projects]
    : projects;
}

export async function fetchFeaturedProjects(): Promise<Project[]> { return withTrainingProject(await getProjects("/projects/featured"), {featured: true}); }

export async function fetchProjectBySlug(slug: string): Promise<Project | undefined> {
  if (slug === trainingProject.slug) return trainingProject;
  if (slug === classroomGames.slug) return classroomGames;
  const response = await fetch(`${serverApiBaseUrl()}/projects/${encodeURIComponent(slug)}`, { next: { revalidate: PROJECTS_REVALIDATE_SECONDS, tags: [PROJECTS_CACHE_TAG] } });
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`Unable to load project: ${response.status}`);
  return projectFromApi(await response.json() as Record<string, unknown>);
}