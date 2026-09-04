import {ProjectExplorer} from "@/components/project-explorer";
export const dynamic="force-dynamic";
import {pageMetadata} from "@/lib/seo";
import {fetchProjects} from "@/lib/projects-api";

export const metadata=pageMetadata({title:"游戏中心",path:"/games/",description:"ClarkLab 游戏中心，收集 Clark 做的 H5 小游戏、独立游戏原型和玩法实验。",keywords:["ClarkLab 游戏中心","H5 游戏","网页游戏","独立游戏"]});

export default async function Games(){const projects=await fetchProjects({type:"game"});return <section className="container page"><div className="page-heading"><span className="eyebrow purple">GAMES</span><h1>游戏中心</h1><p>这里放着自己做的小作品、玩法实验和正在开发的游戏。</p></div><ProjectExplorer items={projects} kind="game"/></section>}