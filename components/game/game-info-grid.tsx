import {Gamepad2,Monitor,MousePointer2,Save} from "lucide-react";
import type {Project} from "@/data/projects";

const typeTextBySlug:Record<string,string>={
  "sprite-island":"休闲 · 收集 · 建设",
  "star-card-camp":"卡牌 · 学习 · 挑战",
  "stay-alive-today":"生存 · 策略 · 选择",
  "knowledge-adventure-island":"数学 · 闯关 · 冒险",
  "three-kingdoms":"三国 · 策略 · 肉鸽"
};

const getGameInfo=(project:Project)=>{
  const isPortrait=project.displayOrientation==="portrait";
  return [
    {title:"游戏类型",content:typeTextBySlug[project.slug]||[project.category,...project.tags].slice(0,3).join(" · "),icon:Gamepad2},
    {title:"推荐设备",content:isPortrait?"竖屏手机 / 竖屏平板":"电脑 / 平板 / 横屏手机",icon:Monitor},
    {title:"存档方式",content:"本地浏览器存档",icon:Save},
    {title:"操作方式",content:isPortrait?"触屏操作优先 / 鼠标点击":"鼠标点击 / 触屏操作",icon:MousePointer2}
  ];
};

export function GameInfoGrid({project}:{project:Project}){
  return <div className="game-info-grid">{getGameInfo(project).map(({title,content,icon:Icon})=><article key={title}><Icon size={20}/><div><h3>{title}</h3><p>{content}</p></div></article>)}</div>;
}