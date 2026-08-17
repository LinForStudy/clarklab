"use client";

import {useCallback,useEffect,useMemo,useRef,useState} from "react";
import {ChevronLeft,ChevronRight} from "lucide-react";
import type {Project} from "@/data/projects";
import {GameCard,SectionTitle} from "@/components/project-card";

function getPerPage(){
  if(typeof window==="undefined")return 3;
  if(window.matchMedia("(max-width: 767px)").matches)return 1;
  if(window.matchMedia("(max-width: 1199px)").matches)return 2;
  return 3;
}

export function FeaturedGamesCarousel({games}:{games:Project[]}){
  const viewportRef=useRef<HTMLDivElement>(null);
  const [perPage,setPerPage]=useState(3);
  const [page,setPage]=useState(0);
  const [paused,setPaused]=useState(false);
  const pages=Math.max(1,Math.ceil(games.length/perPage));

  useEffect(()=>{
    const update=()=>setPerPage(getPerPage());
    update();
    window.addEventListener("resize",update);
    return()=>window.removeEventListener("resize",update);
  },[]);

  const activePage=Math.min(page,pages-1);

  const goTo=useCallback((target:number)=>{
    const next=(target+pages)%pages;
    setPage(next);
    const viewport=viewportRef.current;
    if(!viewport)return;
    const slide=viewport.querySelectorAll<HTMLElement>(".games-carousel__slide")[next*perPage];
    viewport.scrollTo({left:slide?.offsetLeft??viewport.clientWidth*next,behavior:"smooth"});
  },[pages,perPage]);

  const onScroll=()=>{
    const viewport=viewportRef.current;
    if(!viewport)return;
    const next=Math.round(viewport.scrollLeft/Math.max(1,viewport.clientWidth));
    setPage(Math.max(0,Math.min(pages-1,next)));
  };

  useEffect(()=>{
    if(paused||pages<=1||typeof window==="undefined")return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const timer=window.setInterval(()=>goTo(activePage+1),5000);
    return()=>window.clearInterval(timer);
  },[activePage,goTo,paused,pages]);

  const showControls=pages>1;
  const pageDots=useMemo(()=>Array.from({length:pages},(_,index)=>index),[pages]);

  if(!games.length)return null;

  return <section className="container home-section featured-games-section" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}><SectionTitle title="精选游戏" href="/games/" label="更多游戏"/><div className="games-carousel" aria-roledescription="carousel" aria-label="精选游戏轮播">{showControls&&<button type="button" className="carousel-arrow carousel-arrow--prev" aria-label="上一组游戏" onClick={()=>goTo(activePage-1)}><ChevronLeft size={20}/></button>}<div className="games-carousel__viewport" ref={viewportRef} onScroll={onScroll}><div className="games-carousel__track">{games.map(game=><div className="games-carousel__slide" key={game.id}><GameCard p={game}/></div>)}</div></div>{showControls&&<button type="button" className="carousel-arrow carousel-arrow--next" aria-label="下一组游戏" onClick={()=>goTo(activePage+1)}><ChevronRight size={20}/></button>}</div>{showControls&&<div className="carousel-dots" aria-label="精选游戏分页">{pageDots.map(index=><button type="button" key={index} className={activePage===index?"active":""} aria-label={`切换到第 ${index+1} 组游戏`} aria-current={activePage===index?"true":undefined} onClick={()=>goTo(index)}/>)}</div>}</section>;
}