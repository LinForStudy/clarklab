import Image from "next/image";
export const dynamic="force-dynamic";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft,CalendarDays,ExternalLink,Tag} from "lucide-react";
import {RouteButton} from "@/components/route-button";
import {ProjectActionLink,TrackProjectView} from "@/components/analytics/trackers";
import {Cover,ProjectCard,Status} from "@/components/project-card";
import {DeveloperNote} from "@/components/game/developer-note";
import {GameChangelog} from "@/components/game/game-changelog";
import {GameInfoGrid} from "@/components/game/game-info-grid";
import {GameLauncher} from "@/components/game/game-launcher";
import {actionText,platformText} from "@/lib/projects";
import {fetchProjectBySlug,fetchProjects} from "@/lib/projects-api";
import {projectMetadata} from "@/lib/seo";

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=await fetchProjectBySlug(slug);return p?projectMetadata(p):{title:"项目"}}

export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const p=await fetchProjectBySlug(slug);
  if(!p)notFound();
  const projects=await fetchProjects();
  const related=projects.filter(x=>x.id!==p.id&&(x.type===p.type||x.platforms.some(v=>p.platforms.includes(v)))).slice(0,3);
  const actionable=!!p.actionUrl&&p.status!=="developing"&&p.status!=="paused";
  const isGame=p.type==="game";
  return <section className="container page detail-page"><TrackProjectView project={p}/><RouteButton className="back" href={isGame?"/games/":"/tools/"}><ArrowLeft/>返回{isGame?"游戏":"工具"}中心</RouteButton><div className="detail-hero"><div className="detail-hero__copy"><Status status={p.status}/><h1>{p.title}</h1><p className="lead">{p.shortDescription}</p><div className="tags">{p.platforms.map(v=><span key={v}>{platformText[v]}</span>)}{p.version&&<span>v{p.version}</span>}{p.downloadSize&&<span>{p.downloadSize}</span>}</div><div className="detail-meta"><span><CalendarDays/>更新于 {p.updatedAt}</span><span><Tag/>{p.category}</span></div><div className="actions">{actionable?<ProjectActionLink className="primary" project={p}>{actionText(p)}<ExternalLink/></ProjectActionLink>:<button className="primary" disabled>{p.status==="developing"?"关注进度":"体验地址稍后补充"}</button>}<Link className="secondary" href="/changelog/">查看更新记录</Link></div>{p.qrcodeUrl&&<div className="miniapp-qrcode"><Image src={p.qrcodeUrl} alt={`${p.title} 微信二维码`} width={220} height={220}/><span>微信扫一扫，打开{p.title}</span></div>}</div><Cover p={p} priority/></div>{isGame&&p.embedUrl&&<><GameLauncher project={p}/><GameInfoGrid project={p}/><div className="game-detail-sections"><GameChangelog project={p}/><DeveloperNote/></div></>}<div className={`detail-content ${isGame?"detail-content--game":""}`}><article><h2>项目介绍</h2><p>{p.description}</p><h2>{isGame?"功能与玩法":"功能亮点"}</h2><ul>{p.features.map(x=><li key={x}>{x}</li>)}</ul><h2>适合谁使用</h2><ul>{p.audience.map(x=><li key={x}>{x}</li>)}</ul></article>{!isGame&&<aside><h2>版本记录</h2>{p.changelog.map(c=><div className="mini-log" key={c.date}><time>{c.date}</time><b>{c.type} {c.version&&`v${c.version}`}</b><p>{c.content}</p></div>)}</aside>}</div><div className="section-title"><h2>相关项目</h2></div><div className="project-grid">{related.map(x=><ProjectCard p={x} game={x.type==="game"} key={x.id}/>)}</div></section>;
}