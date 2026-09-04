"use client";

import Image from "next/image";
import {useCallback,useEffect,useRef,useState} from "react";
import {Coffee,Play} from "lucide-react";
import type {Project} from "@/lib/projects";
import {EmbeddedExperience} from "@/components/embedded-experience";
import {GameToolbar} from "./game-toolbar";
import {RotateDevicePrompt} from "./rotate-device-prompt";
import {FishModeWindow} from "./fish-mode-window";
import {trackEvent} from "@/lib/analytics";

function currentScreen(){return window.matchMedia("(max-width: 767px)").matches?"mobile":"desktop";}

export function GameLauncher({project}:{project:Project}){
  const containerRef=useRef<HTMLDivElement>(null);
  const popupCloseTimerRef=useRef<number|undefined>(undefined);
  const rotateLaunchRef=useRef(false);
  const [started,setStarted]=useState(false);
  const [reloadKey,setReloadKey]=useState(0);
  const [prompt,setPrompt]=useState(false);
  const [immersive,setImmersive]=useState(false);
  const [fullscreen,setFullscreen]=useState(false);
  const [fishModeOpen,setFishModeOpen]=useState(false);
  const isLandscapeGame=project.displayOrientation==="landscape";
  const isPortraitGame=project.displayOrientation==="portrait";
  const experienceSrc=project.embedUrl||project.actionUrl||"";
  const canUseFishMode=!!experienceSrc;
  const title=`${project.title} 在线试玩`;
  const experienceNote=isPortraitGame?"无需安装 · 浏览器直接试玩 · 建议竖屏体验":"无需安装 · 浏览器直接试玩 · 建议横屏体验";
  const isPortrait=()=>window.innerWidth<window.innerHeight;
  const isSmallScreen=()=>window.matchMedia("(max-width: 900px)").matches;
  const requestFullscreen=useCallback(async()=>{try{await containerRef.current?.requestFullscreen?.();}catch{setFullscreen(false);}},[]);
  const launchGame=useCallback(()=>{
    trackEvent("start_game",{project:project.slug});
    setStarted(true);
    if(isLandscapeGame&&isSmallScreen()&&!isPortrait()){setImmersive(true);window.setTimeout(()=>requestFullscreen(),0);}
  },[isLandscapeGame, project.slug, requestFullscreen]);
  const start=async()=>{
    if(isLandscapeGame&&isSmallScreen()&&isPortrait()){rotateLaunchRef.current=false;setPrompt(true);return;}
    launchGame();
  };
  const openPopupFishMode=()=>{
    if(typeof window==="undefined"||!experienceSrc)return false;
    const screenInfo=window.screen as Screen&{availLeft?:number;availTop?:number};
    const width=Math.min(isPortraitGame?360:560,Math.max(300,screenInfo.availWidth-32));
    const height=Math.min(isPortraitGame?680:360,Math.max(260,screenInfo.availHeight-64));
    const left=Math.max(0,(screenInfo.availLeft??0)+screenInfo.availWidth-width-24);
    const top=Math.max(0,(screenInfo.availTop??0)+screenInfo.availHeight-height-72);
    const features=["popup=yes",`width=${Math.round(width)}`,`height=${Math.round(height)}`,`left=${Math.round(left)}`,`top=${Math.round(top)}`,"resizable=yes","scrollbars=no"].join(",");
    const url=new URL(experienceSrc,window.location.origin).toString();
    const popup=window.open(url,`clarklab_fish_${project.slug}`,features);
    if(!popup)return false;
    try{popup.opener=null;}catch{ /* popup opener cleanup is best effort */ }
    popup.focus();
    if(popupCloseTimerRef.current)window.clearInterval(popupCloseTimerRef.current);
    popupCloseTimerRef.current=window.setInterval(()=>{
      if(!popup.closed)return;
      trackEvent("close_fish_mode_game",{project:project.slug,orientation:project.displayOrientation,screen:"desktop",mode:"popup"});
      if(popupCloseTimerRef.current)window.clearInterval(popupCloseTimerRef.current);
      popupCloseTimerRef.current=undefined;
    },1000);
    return true;
  };
  const openFishMode=()=>{
    if(!canUseFishMode)return;
    const screen=currentScreen();
    trackEvent("fish_mode_game",{project:project.slug,orientation:project.displayOrientation,screen});
    if(screen==="desktop"&&openPopupFishMode())return;
    setFishModeOpen(true);
  };
  const closeFishMode=()=>{
    trackEvent("close_fish_mode_game",{project:project.slug,orientation:project.displayOrientation,screen:currentScreen(),mode:"floating"});
    setFishModeOpen(false);
  };
  const reload=()=>{setStarted(true);setReloadKey(value=>value+1);};
  const enterFullscreen=async()=>{setStarted(true);await requestFullscreen();};
  const exitGame=async()=>{setImmersive(false);setStarted(false);if(document.fullscreenElement){try{await document.exitFullscreen();}catch{setFullscreen(false);}}};
  useEffect(()=>{
    const onFullscreenChange=()=>setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange",onFullscreenChange);
    return()=>document.removeEventListener("fullscreenchange",onFullscreenChange);
  },[]);
  useEffect(()=>{
    if(!immersive)return;
    document.body.classList.add("game-immersive-lock");
    return()=>document.body.classList.remove("game-immersive-lock");
  },[immersive]);
  useEffect(()=>{
    if(!prompt||!isLandscapeGame)return;
    const tryLaunchAfterRotate=()=>{
      if(rotateLaunchRef.current||isPortrait())return;
      rotateLaunchRef.current=true;
      setPrompt(false);
      launchGame();
    };
    tryLaunchAfterRotate();
    window.addEventListener("resize",tryLaunchAfterRotate,{passive:true});
    window.addEventListener("orientationchange",tryLaunchAfterRotate,{passive:true});
    window.visualViewport?.addEventListener("resize",tryLaunchAfterRotate,{passive:true});
    return()=>{
      window.removeEventListener("resize",tryLaunchAfterRotate);
      window.removeEventListener("orientationchange",tryLaunchAfterRotate);
      window.visualViewport?.removeEventListener("resize",tryLaunchAfterRotate);
    };
  },[prompt,isLandscapeGame,launchGame]);
  useEffect(()=>()=>{
    if(popupCloseTimerRef.current)window.clearInterval(popupCloseTimerRef.current);
  },[]);
  return <section className="play-section game-play-section" id="play">
    <div className="section-title">
      <h2>在线试玩</h2>
      {project.actionUrl&&<a href={project.actionUrl} target="_blank" rel="noreferrer" onClick={()=>trackEvent("external_open",{project:project.slug})}>在新标签页打开</a>}
    </div>
    <div ref={containerRef} className={`game-shell game-shell--${project.displayOrientation} ${started?"game-shell--started":""} ${immersive?"game-shell--immersive":""} ${fullscreen?"game-shell--fullscreen":""}`}>
      {!started?<div className="game-launcher-stack">
        <button type="button" className={`game-launcher game-launcher--${project.displayOrientation}`} onClick={start} aria-label={`开始游戏：${project.title}`}>
          <Image src={project.cover} alt={`${project.title}游戏预览图`} fill sizes={isPortraitGame?"(max-width: 767px) 88vw, 454px":"(max-width: 767px) 100vw, 960px"}/>
          <span><Play size={30} fill="currentColor"/>开始游戏</span>
        </button>
        {canUseFishMode&&<button type="button" className="fish-mode-launch" onClick={openFishMode} title="独立小窗试玩，主页面最小化后也能继续" aria-label={`以摸鱼模式打开：${project.title}`}><Coffee size={17}/>摸鱼模式</button>}
      </div>:<>
        <GameToolbar projectSlug={project.slug} actionUrl={project.actionUrl} onFullscreen={enterFullscreen} onReload={reload} onExit={exitGame} onFishMode={canUseFishMode?openFishMode:undefined} immersive={immersive}/>
        <div className={`game-frame game-frame--${project.displayOrientation}`}><EmbeddedExperience key={reloadKey} src={experienceSrc} title={title}/></div>
      </>}
      {fishModeOpen&&canUseFishMode&&<FishModeWindow title={project.title} src={experienceSrc} orientation={project.displayOrientation} onClose={closeFishMode}/>}
    </div>
    <p className="game-launcher-note">{experienceNote}</p>
    {prompt&&<RotateDevicePrompt title={project.title} onClose={()=>setPrompt(false)}/>} 
  </section>;
}
