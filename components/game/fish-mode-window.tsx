"use client";

import {useCallback,useEffect,useRef,useState} from "react";
import type {PointerEvent as ReactPointerEvent} from "react";
import {GripHorizontal,X} from "lucide-react";
import type {DisplayOrientation} from "@/data/projects";
import {EmbeddedExperience} from "@/components/embedded-experience";

type Position={x:number;y:number};
type DragState={startX:number;startY:number;originX:number;originY:number};

const EDGE=12;

function clamp(value:number,min:number,max:number){return Math.min(Math.max(value,min),Math.max(min,max));}
function screenKind(){return typeof window!=="undefined"&&window.matchMedia("(max-width: 767px)").matches?"mobile":"desktop";}

export function FishModeWindow({title,src,orientation,onClose}:{title:string;src:string;orientation:DisplayOrientation;onClose:()=>void}){
  const ref=useRef<HTMLDivElement>(null);
  const drag=useRef<DragState|null>(null);
  const [position,setPosition]=useState<Position>({x:EDGE,y:80});
  const [ready,setReady]=useState(false);
  const isPortrait=orientation==="portrait";

  const clampPosition=useCallback((next:Position)=>{
    const node=ref.current;
    if(!node||typeof window==="undefined")return next;
    const maxX=window.innerWidth-node.offsetWidth-EDGE;
    const maxY=window.innerHeight-node.offsetHeight-EDGE;
    return {x:clamp(next.x,EDGE,maxX),y:clamp(next.y,EDGE,maxY)};
  },[]);

  useEffect(()=>{
    const node=ref.current;
    if(!node)return;
    const place=()=>{
      const kind=screenKind();
      const x=kind==="mobile"?(window.innerWidth-node.offsetWidth)/2:window.innerWidth-node.offsetWidth-24;
      const y=window.innerHeight-node.offsetHeight-24;
      setPosition(clampPosition({x,y}));
      setReady(true);
    };
    place();
    const onResize=()=>setPosition(current=>clampPosition(current));
    window.addEventListener("resize",onResize);
    return()=>window.removeEventListener("resize",onResize);
  },[clampPosition]);

  useEffect(()=>{
    const onPointerMove=(event:PointerEvent)=>{
      const state=drag.current;
      if(!state)return;
      event.preventDefault();
      setPosition(clampPosition({x:state.originX+event.clientX-state.startX,y:state.originY+event.clientY-state.startY}));
    };
    const onPointerUp=()=>{drag.current=null;};
    window.addEventListener("pointermove",onPointerMove,{passive:false});
    window.addEventListener("pointerup",onPointerUp);
    window.addEventListener("pointercancel",onPointerUp);
    return()=>{
      window.removeEventListener("pointermove",onPointerMove);
      window.removeEventListener("pointerup",onPointerUp);
      window.removeEventListener("pointercancel",onPointerUp);
    };
  },[clampPosition]);

  const startDrag=(event:ReactPointerEvent<HTMLDivElement>)=>{
    if((event.target as HTMLElement).closest("button"))return;
    drag.current={startX:event.clientX,startY:event.clientY,originX:position.x,originY:position.y};
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  return <div ref={ref} className={`fish-mode-window fish-mode-window--${isPortrait?"portrait":"landscape"}`} style={{left:position.x,top:position.y,visibility:ready?"visible":"hidden"}} role="dialog" aria-label={`${title} 摸鱼模式`}>
    <div className="fish-mode-window__header" onPointerDown={startDrag}>
      <div><GripHorizontal size={16} aria-hidden="true"/><span>{title}</span><em>摸鱼模式</em></div>
      <button type="button" onClick={onClose} aria-label="关闭摸鱼模式"><X size={16}/></button>
    </div>
    <div className="fish-mode-window__body"><EmbeddedExperience src={src} title={`${title} 摸鱼模式`}/></div>
  </div>;
}