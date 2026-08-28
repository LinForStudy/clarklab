import Link from "next/link";
import Image from "next/image";
import {CalendarDays,ChevronRight} from "lucide-react";
import type {Project} from "@/data/projects";
import {platformText} from "@/data/projects";
import {categoryIcons,icons} from "@/components/icons";
import {Cover,ProjectCard,SectionTitle,Status} from "@/components/project-card";
import popularProjects from "@/data/popular-projects.json";
import {FeaturedGamesCarousel} from "@/components/home/featured-games-carousel";

function dateText(date:string){return date.slice(5);}
function projectHref(project:Project){return `/projects/${project.slug}/`;}
function projectCta(project:Project){return project.type==="game"?"立即体验":"立即使用";}

export function ProjectTypeNav({projects}:{projects:Project[]}){
  const counts={
    "Web 工具":projects.filter(p=>p.platforms.includes("web")&&p.type!=="game").length,
    "H5 游戏":projects.filter(p=>p.platforms.includes("h5")&&p.type==="game").length,
    "Android 应用":projects.filter(p=>p.platforms.includes("android")).length,
    "微信小程序":projects.filter(p=>p.platforms.includes("wechat")).length,
    "Godot 游戏":projects.filter(p=>p.platforms.includes("godot")).length,
    "开发中":projects.filter(p=>p.status==="developing"||p.status==="testing").length
  };
  return <section className="container category-strip">{categoryIcons.map(({name,icon:Icon,href})=><Link href={href} key={name}><Icon/><span><b>{name}</b><small>{counts[name as keyof typeof counts]||0} 个作品</small></span></Link>)}</section>;
}

export function RecentProjects({projects}:{projects:Project[]}){
  const items=projects.filter(p=>p.type==="game").sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)).slice(0,3);
  return <section className="home-section recent-projects-section"><SectionTitle title="最近游戏" href="/games/" label="查看全部"/><div className="recent-grid">{items.map((p,index)=><article className={`recent-card ${p.type==="game"?"recent-card--game":"recent-card--tool"}`} key={p.id}>{p.cover?<Cover p={p}/>:<div className="recent-tool-visual"><span className="project-icon">{(()=>{const Icon=icons[p.icon];return <Icon/>})()}</span><div><b>{p.category}</b><small>{p.displayOrientation==="portrait"?"竖屏体验":"在线即用"}</small></div></div>}<div className="card-body"><div className="recent-card__top">{index===0&&<span className="new-badge">NEW</span>}<span className="project-kind">{p.platforms[0]?platformText[p.platforms[0]]:p.category}</span></div><div className="card-title-row"><div><h3>{p.title}</h3></div></div><p>{p.shortDescription}</p><div className="tags">{p.tags.slice(0,2).map(tag=><span key={tag}>{tag}</span>)}</div><div className="card-meta"><span><CalendarDays size={14}/>{p.publishedAt}</span><Link href={projectHref(p)}>{projectCta(p)}<ChevronRight size={15}/></Link></div></div></article>)}</div></section>;
}

export function FeaturedProjects({projects}:{projects:Project[]}){
  const homeOrder=["image-gps-reader","wechat-markdown-styler","local-image-toolbox","understand-ta"];
  const items=homeOrder.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean) as Project[];
  return <section className="home-section featured-projects-section"><SectionTitle title="精选工具" href="/tools/" label="查看全部"/><div className="featured-grid">{items.map(p=><Link className="featured-card" href={projectHref(p)} key={p.id}>{p.cover?<div className="featured-card__visual"><Image src={p.cover} alt={`${p.title}项目视觉`} fill sizes="(max-width: 900px) 50vw, 180px"/></div>:<div className="featured-card__icon">{(()=>{const Icon=icons[p.icon];return <Icon size={42}/>})()}</div>}<div className="featured-card__body"><Status status={p.status}/><h3>{p.title}</h3><p>{p.shortDescription}</p><div className="tags">{p.tags.slice(0,2).map(tag=><span key={tag}>{tag}</span>)}</div></div></Link>)}</div></section>;
}

export function CuratedSections({projects}:{projects:Project[]}){
  const tools=projects.filter(p=>p.type!=="game").slice(0,2);
  const featuredGames=projects.filter(p=>p.type==="game"&&p.featured);
  const games=featuredGames.length>=3?featuredGames:projects.filter(p=>p.type==="game");
  return <><section className="container home-section curated-tools-section"><SectionTitle title="精选工具" href="/tools/" label="更多工具"/><div className="curated-tools-grid">{tools.map(p=><ProjectCard p={p} key={p.id}/>)}</div></section><FeaturedGamesCarousel games={games}/></>;
}

export function RecentUpdates({projects}:{projects:Project[]}){
  const updates=projects.flatMap(p=>p.changelog.map(c=>({...c,title:p.title,updatedAt:p.updatedAt}))).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)||b.date.localeCompare(a.date)).slice(0,5);
  return <div className="updates"><SectionTitle title="最近更新" href="/changelog/"/><div>{updates.map((u,i)=><div className="update-row update-row--compact" key={u.title+u.date+i}><span className="update-dot"/><b>{u.title}</b><span>{u.content}</span><time>{dateText(u.updatedAt||u.date)}</time><em>{u.type}</em></div>)}</div></div>;
}

export function PopularProjects({projects}:{projects:Project[]}){
  const slugs=(popularProjects as string[]);
  const items=slugs.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean) as Project[];
  if(!items.length)return null;
  return <section className="container home-section"><SectionTitle title="热门作品" href="/tools/" label="查看全部"/><div className="project-grid">{items.slice(0,3).map(p=><ProjectCard p={p} game={p.type==="game"} key={p.id}/>)}</div></section>;
}
