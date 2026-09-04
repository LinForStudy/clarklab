import Image from "next/image";
export const dynamic="force-dynamic";
import Link from "next/link";
import {ArrowLeft,Gamepad2,Keyboard,MonitorSmartphone,Play,Swords} from "lucide-react";
import {GameLauncher} from "@/components/game/game-launcher";
import {fetchProjectBySlug} from "@/lib/projects-api";
import {pageMetadata} from "@/lib/seo";


export const metadata=pageMetadata({title:"下班格斗社",path:"/games/offwork-fighter/",description:"ClarkLab 职场喜剧 1V1 格斗 H5 视觉试玩，程序员阿码 VS 王总。"});

export default async function OffworkFighterDetailPage(){
  const project=await fetchProjectBySlug("offwork-fighter");
  if(!project)return null;
  return <section className="container page offwork-detail-page">
    <Link className="back" href="/games/"><ArrowLeft/>返回游戏中心</Link>
    <div className="offwork-detail-hero">
      <div className="offwork-detail-copy"><span className="eyebrow purple">OFFWORK FIGHTER</span><h1>下班格斗社</h1><p>程序员阿码 VS 王总。今天，不加班。</p><div className="tags"><span>H5</span><span>Phaser 4</span><span>1V1 格斗</span><span>视觉试玩</span></div><div className="actions"><Link className="primary" href="/play/offwork-fighter/"><Play/>立即开打</Link><Link className="secondary" href="/projects/offwork-fighter/">查看项目页</Link></div></div>
      <div className="offwork-detail-cover"><Image src={project.cover} alt="下班格斗社游戏封面" fill priority sizes="(max-width: 900px) 100vw, 620px"/></div>
    </div>
    <GameLauncher project={project}/>
    <div className="offwork-feature-grid"><article><Swords/><h2>当前玩法</h2><p>视觉试玩版已支持移动、跳跃、四连击、技能、闪避、怒气、必杀、AI 与三局两胜。</p></article><article><Keyboard/><h2>PC 操作</h2><p>A/D 移动，W 跳跃，J 攻击，K 技能，L 闪避，U 必杀，F2 打开调试。</p></article><article><MonitorSmartphone/><h2>手机体验</h2><p>横屏进入全屏战斗，竖屏会提示旋转，触摸区域提供移动与技能按钮。</p></article><article><Gamepad2/><h2>开发状态</h2><p>当前版本重点升级 HUD、办公室竞技场、角色轮廓和打击特效，正式逐帧动画与音效后续替换。</p></article></div>
  </section>;
}