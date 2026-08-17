"use client";

import Image from "next/image";
import Link from "next/link";
import {useCallback,useEffect,useMemo,useRef,useState} from "react";
import {ChevronLeft,ChevronRight} from "lucide-react";
import type {Project} from "@/data/projects";
import {actionText} from "@/data/projects";
import {Status} from "@/components/project-card";
import {icons} from "@/components/icons";
import {trackEvent} from "@/lib/analytics";

function projectHref(project:Project){
  return `/projects/${project.slug}/`;
}

function trackHeroCta(project:Project){
  if(project.type==="game"){
    trackEvent("start_game",{project:project.slug,source:"home_hero"});
    return;
  }
  if(project.type==="tool"){
    trackEvent("open_tool",{project:project.slug,source:"home_hero"});
  }
}

export function HeroProjectCarousel({projects}:{projects:Project[]}){
  const [activeIndex,setActiveIndex]=useState(0);
  const [paused,setPaused]=useState(false);
  const [tabVisible,setTabVisible]=useState(true);
  const touchStartRef=useRef<number|null>(null);
  const count=projects.length;
  const activeProject=projects[activeIndex];

  const goTo=useCallback((target:number)=>{
    if(count<=0)return;
    setActiveIndex((target+count)%count);
  },[count]);

  useEffect(()=>{
    const onVisibilityChange=()=>setTabVisible(document.visibilityState==="visible");
    onVisibilityChange();
    document.addEventListener("visibilitychange",onVisibilityChange);
    return()=>document.removeEventListener("visibilitychange",onVisibilityChange);
  },[]);

  useEffect(()=>{
    if(paused||!tabVisible||count<=1)return;
    const timer=window.setInterval(()=>goTo(activeIndex+1),5000);
    return()=>window.clearInterval(timer);
  },[activeIndex,count,goTo,paused,tabVisible]);

  const dots=useMemo(()=>Array.from({length:count},(_,index)=>index),[count]);

  if(!activeProject)return null;

  return <section className="hero-project-carousel" aria-roledescription="carousel" aria-label="首页精选项目轮播" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onTouchStart={event=>{touchStartRef.current=event.touches[0]?.clientX??null;}} onTouchEnd={event=>{const start=touchStartRef.current;touchStartRef.current=null;if(start===null)return;const end=event.changedTouches[0]?.clientX??start;const distance=end-start;if(Math.abs(distance)<42)return;goTo(activeIndex+(distance<0?1:-1));}}>{count>1&&<button type="button" className="hero-carousel-arrow hero-carousel-arrow--prev" aria-label="上一个精选项目" onClick={()=>goTo(activeIndex-1)}><ChevronLeft size={22}/></button>}<div className="hero-project-carousel__viewport"><div className="hero-project-carousel__track" style={{transform:`translateX(-${activeIndex*100}%)`}}>{projects.map((project,index)=>{const Icon=icons[project.icon];return <article className="hero-project-slide" aria-hidden={index!==activeIndex} key={project.id}><div className={`hero-project-slide__visual cover-${project.id}`}>{project.cover?<Image src={project.cover} alt={`${project.title}项目封面`} fill sizes="(max-width: 900px) 100vw, 680px" priority={index===0}/>:<div className="hero-project-slide__fallback"><Icon size={54}/><span>{project.title}</span></div>}</div><div className="hero-project-slide__body"><div className="hero-project-slide__copy"><div className="hero-project-slide__eyebrow"><span>本期推荐</span><Status status={project.status}/></div><h3>{project.title}</h3><p>{project.shortDescription}</p><div className="tags">{project.tags.slice(0,3).map(tag=><span key={tag}>{tag}</span>)}</div></div><Link className="primary small hero-project-slide__cta" href={projectHref(project)} onClick={()=>trackHeroCta(project)}>{actionText(project)}<ChevronRight size={16}/></Link></div></article>;})}</div></div>{count>1&&<button type="button" className="hero-carousel-arrow hero-carousel-arrow--next" aria-label="下一个精选项目" onClick={()=>goTo(activeIndex+1)}><ChevronRight size={22}/></button>}<div className="hero-carousel-dots" aria-label="精选项目分页">{dots.map(index=><button type="button" key={index} className={activeIndex===index?"active":""} aria-label={`切换到第 ${index+1} 个精选项目`} aria-current={activeIndex===index?"true":undefined} onClick={()=>goTo(index)}/>)}</div></section>;
}