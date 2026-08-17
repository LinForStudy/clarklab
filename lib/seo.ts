import type {Metadata} from "next";
import type {Project} from "@/data/projects";

export const siteUrl="https://clarklab.cn";
export const siteName="ClarkLab";
export const defaultDescription="Clark 的个人开发实验室，分享原创小游戏、在线工具和 AI 实验。";
export const defaultKeywords=["ClarkLab","独立开发者","在线工具","H5 游戏","AI 实验","原创小游戏"];

export function absoluteUrl(path="/"){
  if(path.startsWith("http"))return path;
  return new URL(path,siteUrl).toString();
}

export function canonical(path="/"){
  const clean=path.endsWith("/")?path:`${path}/`;
  return clean;
}

export function pageMetadata({title,description=defaultDescription,path="/",keywords=defaultKeywords,ogImage="/og/clarklab.webp"}:{title?:string;description?:string;path?:string;keywords?:string[];ogImage?:string}):Metadata{
  const url=absoluteUrl(canonical(path));
  const image=absoluteUrl(ogImage);
  return {
    title:title||siteName,
    description,
    keywords,
    alternates:{canonical:url},
    openGraph:{title:title||siteName,description,url,siteName,type:"website",images:[{url:image,width:1200,height:630}]},
    twitter:{card:"summary_large_image",title:title||siteName,description,images:[image]}
  };
}

export function projectMetadata(project:Project):Metadata{
  const title=project.seo?.title||project.title;
  const description=project.seo?.description||project.description||project.shortDescription;
  const keywords=project.seo?.keywords||[project.title,...project.tags,project.type==="game"?"H5 游戏":"在线工具","ClarkLab"];
  const ogImage=project.seo?.ogImage||project.cover||"/og/clarklab.webp";
  return pageMetadata({title,description,path:`/projects/${project.slug}/`,keywords,ogImage});
}