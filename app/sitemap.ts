export const revalidate = 900;

import type { MetadataRoute } from "next";
import { fetchAllArticleSummaries } from "@/lib/articles-api";
import { fetchProjects } from "@/lib/projects-api";
import { absoluteUrl } from "@/lib/seo";

const staticRoutes=["/","/games/","/tools/","/notes/","/changelog/","/about/"];

export default async function sitemap():Promise<MetadataRoute.Sitemap>{
  const staticItems=staticRoutes.map(route=>({url:absoluteUrl(route),lastModified:new Date("2026-08-15"),changeFrequency:"weekly" as const,priority:route==="/"?1:0.8}));
  let projectItems: MetadataRoute.Sitemap = [];
  let noteItems: MetadataRoute.Sitemap = [];
  try { projectItems=(await fetchProjects()).map(project=>({url:absoluteUrl(`/projects/${project.slug}/`),lastModified:new Date(project.updatedAt),changeFrequency:"weekly" as const,priority:0.7})); } catch (error) { console.warn("Unable to load project sitemap entries from Project API.", error); }
  try { const notes=await fetchAllArticleSummaries(revalidate); noteItems=notes.map(note=>({url:absoluteUrl(`/notes/${note.slug}/`),lastModified:new Date(note.updatedAt),changeFrequency:"weekly" as const,priority:0.6})); } catch (error) { console.warn("Unable to load article sitemap entries from Article API.", error); }
  return [...staticItems,...projectItems,...noteItems];
}