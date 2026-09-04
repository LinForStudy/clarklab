import Image from "next/image";
export const dynamic="force-dynamic";
import Link from "next/link";
import {CalendarDays,ChevronRight,Code2,Gamepad2,Github,Mail,Sparkles,Wrench} from "lucide-react";
import {actionText,type Project} from "@/lib/projects";
import {siteConfig} from "@/data/site-config";
import {ContactLink} from "@/components/analytics/trackers";
import {Status} from "@/components/project-card";
import {icons} from "@/components/icons";
import {pageMetadata} from "@/lib/seo";
import {fetchProjects} from "@/lib/projects-api";

export const metadata=pageMetadata({title:"关于 Clark",path:"/about/",description:"了解 ClarkLab 背后的独立开发者 Clark，以及在线工具、原创小游戏和 AI 实验的创作理念。"});

function RepresentativeProjectCard({project}:{project:Project}){
  const Icon=icons[project.icon];
  return <article className={`representative-card representative-card--${project.type}`}>
    <Link className="representative-card__visual" href={`/projects/${project.slug}/`} aria-label={`查看项目：${project.title}`}>
      {project.cover?<Image src={project.cover} alt={`${project.title}项目封面`} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 380px"/>:<div className="representative-card__fallback"><span className="project-icon"><Icon/></span><b>{project.category}</b><small>{project.platforms.includes("web")?"在线即用":"作品展示"}</small></div>}
    </Link>
    <div className="representative-card__body">
      <div className="representative-card__title-row"><h3>{project.title}</h3><Status status={project.status}/></div>
      <p>{project.shortDescription}</p>
      <div className="tags">{project.tags.slice(0,2).map(tag=><span key={tag}>{tag}</span>)}</div>
      <div className="card-meta"><span><CalendarDays size={14}/>{project.updatedAt}</span><Link href={`/projects/${project.slug}/`}>{actionText(project)}<ChevronRight size={15}/></Link></div>
    </div>
  </article>;
}

export default async function About(){
  const representativeProjects=(await fetchProjects({featured:true})).slice(0,3);
  return <section className="container page about-page">
    <div className="about-hero">
      <div className="avatar large">C</div>
      <div>
        <span className="eyebrow">ABOUT CLARK</span>
        <h1>把小想法认真做出来</h1>
        <p>我是 Clark，一名关注 AI 工具、效率实践与独立游戏的开发者。我把工作中反复遇到的小麻烦做成工具，也把脑海里的玩法慢慢变成可以体验的作品。</p>
        <div className="social social--compact"><ContactLink href={siteConfig.github} channel="github"><Github/>GitHub：LinForStudy</ContactLink><ContactLink href={`mailto:${siteConfig.email}`} channel="email"><Mail/>{siteConfig.email}</ContactLink></div>
      </div>
    </div>

    <div className="values">
      <article><Wrench/><h2>实用工具</h2><p>解决真实、具体的小问题，让重复工作更轻松。</p></article>
      <article><Gamepad2/><h2>独立游戏</h2><p>尝试有趣的机制、角色和轻量体验。</p></article>
      <article><Code2/><h2>本地优先</h2><p>能在浏览器完成的处理，尽量不上传私人数据。</p></article>
      <article><Sparkles/><h2>持续实验</h2><p>保留好奇心，小步发布，认真听取反馈。</p></article>
    </div>

    <div className="story">
      <div><span className="eyebrow">创作理念</span><h2>一个人的实验室，也可以井井有条</h2></div>
      <p>ClarkLab 是所有作品的统一入口。它不追求堆砌功能，而是让每个完成的小东西都能被看见、被使用，也留下清晰的更新记录。</p>
      <p>欢迎通过 GitHub 或邮箱交流，也欢迎继续关注 ClarkLab 的新作品。</p>
    </div>

    <h2 className="subheading">代表项目</h2>
    <div className="representative-grid">{representativeProjects.map(project=><RepresentativeProjectCard project={project} key={project.id}/>)}</div>
  </section>;
}