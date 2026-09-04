import Link from "next/link";
export const dynamic="force-dynamic";
import {ArrowRight,Github,Mail} from "lucide-react";
import {siteConfig} from "@/data/site-config";
import {ContactLink} from "@/components/analytics/trackers";
import {FeaturedProjects,ProjectTypeNav,RecentProjects,RecentUpdates} from "@/components/home/home-sections";
import {HeroProjectCarousel} from "@/components/home/hero-project-carousel";
import {pageMetadata} from "@/lib/seo";
import {fetchProjects} from "@/lib/projects-api";

export const metadata=pageMetadata({path:"/",description:"Clark 的个人开发实验室，分享原创小游戏、在线工具和 AI 实验。把实验做成有趣、有用、好玩的东西。"});

export default async function Home(){
  const projects=await fetchProjects();
  const heroProjects=projects.filter(p=>p.heroFeatured).sort((a,b)=>(a.heroOrder??99)-(b.heroOrder??99)).slice(0,3);
  return <><section className="hero container"><div className="hero-copy"><span className="eyebrow">CLARK 的个人开发实验室</span><h1>ClarkLab</h1><h2>工具创造效率，游戏探索乐趣</h2><p>分享原创小游戏、在线工具和 AI 实验。把实验做成有趣、有用、好玩的东西。</p><div className="actions"><Link className="primary" href="/tools/">探索工具<ArrowRight/></Link><Link className="secondary" href="/games/">探索游戏</Link></div></div><HeroProjectCarousel projects={heroProjects}/></section><ProjectTypeNav projects={projects}/><section className="container home-showcase-grid"><RecentProjects projects={projects}/><FeaturedProjects projects={projects}/></section><section className="container home-bottom"><RecentUpdates projects={projects}/><div className="about-card"><div className="avatar">C</div><div><span className="eyebrow">关于 ClarkLab</span><h2>一个人的产品实验室</h2><p>这里记录我持续发布的小工具、小游戏和 AI 实验。每个作品都尽量打开就能用，也希望能照顾到你。</p><div className="social social--compact"><ContactLink href={siteConfig.github} channel="github"><Github/>GitHub：LinForStudy</ContactLink><ContactLink href={`mailto:${siteConfig.email}`} channel="email"><Mail/>{siteConfig.email}</ContactLink></div></div></div></section></>;
}