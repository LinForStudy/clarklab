export const dynamic="force-static";

import type {MetadataRoute} from "next";
import {projects} from "@/data/projects";
import {absoluteUrl} from "@/lib/seo";

const staticRoutes=["/","/games/","/tools/","/changelog/","/about/"];

export default function sitemap():MetadataRoute.Sitemap{
  const staticItems=staticRoutes.map(route=>({url:absoluteUrl(route),lastModified:new Date("2026-08-15"),changeFrequency:"weekly" as const,priority:route==="/"?1:0.8}));
  const projectItems=projects.map(project=>({url:absoluteUrl(`/projects/${project.slug}/`),lastModified:new Date(project.updatedAt),changeFrequency:"weekly" as const,priority:0.7}));
  return [...staticItems,...projectItems];
}