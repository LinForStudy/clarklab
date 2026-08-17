"use client";

import {Coffee,ExternalLink,Maximize2,RotateCcw,X} from "lucide-react";
import {trackEvent} from "@/lib/analytics";

export function GameToolbar({projectSlug,actionUrl,onFullscreen,onReload,onExit,onFishMode,immersive=false}:{projectSlug:string;actionUrl?:string;onFullscreen:()=>void;onReload:()=>void;onExit?:()=>void;onFishMode?:()=>void;immersive?:boolean}){
  return <div className="game-toolbar"><span>游戏工具栏</span><div><button type="button" onClick={()=>{trackEvent("fullscreen_game",{project:projectSlug});onFullscreen();}} title="全屏试玩" aria-label="全屏试玩"><Maximize2 size={16}/>全屏试玩</button>{onFishMode&&<button type="button" onClick={onFishMode} title="小窗试玩，轻量体验" aria-label="摸鱼模式"><Coffee size={16}/>摸鱼模式</button>}{actionUrl&&<a href={actionUrl} target="_blank" rel="noreferrer" title="新窗口打开" aria-label="新窗口打开" onClick={()=>trackEvent("external_open",{project:projectSlug})}><ExternalLink size={16}/>新窗口打开</a>}<button type="button" onClick={onReload} title="重新加载" aria-label="重新加载"><RotateCcw size={16}/>重新加载</button>{immersive&&onExit&&<button type="button" onClick={onExit} title="退出游戏" aria-label="退出游戏"><X size={16}/>退出游戏</button>}</div></div>;
}