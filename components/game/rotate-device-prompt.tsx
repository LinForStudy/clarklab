"use client";

import {RotateCw} from "lucide-react";

export function RotateDevicePrompt({title,onClose}:{title:string;onClose:()=>void}){
  return <div className="rotate-prompt" role="dialog" aria-modal="true" aria-labelledby="rotate-title"><div className="rotate-prompt__card"><RotateCw size={42} aria-hidden="true"/><h2 id="rotate-title">请横屏体验游戏</h2><p>{title} 是一款横屏游戏，请把手机横过来，页面会自动进入游戏。</p><button className="primary" type="button" onClick={onClose}>我知道了</button></div></div>;
}