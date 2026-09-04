import {ProjectExplorer} from "@/components/project-explorer";
export const dynamic="force-dynamic";
import {pageMetadata} from "@/lib/seo";
import {fetchProjects} from "@/lib/projects-api";

export const metadata=pageMetadata({title:"工具中心",path:"/tools/",description:"ClarkLab 工具中心，收集可以直接在线使用的效率工具、内容工具和本地优先小应用。",keywords:["ClarkLab 工具中心","在线工具","效率工具","本地工具"]});

export default async function Tools(){const projects=await fetchProjects();return <section className="container page"><div className="page-heading"><span className="eyebrow">TOOLS</span><h1>工具中心</h1><p>一些可以直接解决小问题的工具，尽量轻巧、清晰、打开就能用。</p></div><ProjectExplorer items={projects.filter(p=>p.type==='tool'||p.type==='app')} kind="tool"/></section>}