import Link from "next/link";
import Image from "next/image";
import {ArrowRight,CalendarDays,ChevronRight} from "lucide-react";
import {ContentMetric} from "@/components/analytics/content-metric";
import {Project,actionText} from "@/lib/projects";
import {ProjectStatusBadge} from "@/components/projects/project-status-badge";
import {icons} from "./icons";

export function Status({status}:{status:Project["status"]}){
  return <ProjectStatusBadge status={status}/>;
}

function Cover({p,priority=false}:{p:Project;priority?:boolean}){
  const Icon=icons[p.icon];
  return <div className={`cover cover-${p.id}`}>{p.cover?<Image src={p.cover} alt={`${p.title}项目封面`} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 420px" priority={priority}/>:<><Icon size={52}/><span>{p.title}</span></>}</div>;
}

function CardMeta({ p }: { p: Project }) {
  return <div className="card-meta"><div className="card-meta__info"><span><CalendarDays size={14}/>{p.updatedAt}</span><ContentMetric kind="project" slug={p.slug}/></div><Link href={`/projects/${p.slug}/`}>{actionText(p)}<ChevronRight size={15}/></Link></div>;
}

function GameCard({p}:{p:Project}){
  return <article className="project-card game-card"><Cover p={p}/><div className="card-body"><div className="card-title-row"><div><h3>{p.title}</h3></div><Status status={p.status}/></div><p>{p.shortDescription}</p><div className="tags">{p.tags.slice(0,2).map(x=><span key={x}>{x}</span>)}</div><CardMeta p={p}/></div></article>;
}

function ToolCard({p}:{p:Project}){
  const Icon=icons[p.icon];
  return <article className="project-card tool-card">{p.cover&&<Cover p={p}/>}<div className="card-body">{!p.cover&&<span className="project-icon"><Icon/></span>}<div className="card-title-row"><div><h3>{p.title}</h3></div><Status status={p.status}/></div><p>{p.shortDescription}</p><div className="tags">{p.tags.slice(0,2).map(x=><span key={x}>{x}</span>)}</div><CardMeta p={p}/></div></article>;
}

export function ProjectCard({p,game=false}:{p:Project;game?:boolean}){
  return game||p.type==="game"?<GameCard p={p}/>:<ToolCard p={p}/>;
}

export function SectionTitle({title,href,label="更多"}:{title:string;href?:string;label?:string}){
  return <div className="section-title"><h2>{title}</h2>{href&&<Link href={href}>{label}<ArrowRight size={16}/></Link>}</div>;
}

export {Cover,GameCard,ToolCard};