import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowDown, Plane, BookOpen, MessageCircle } from "lucide-react";
import { AskClarkLab } from "@/components/notes/ask-clarklab";
import { TrackProjectView } from "@/components/analytics/trackers";
import { trainingContact, trainingProject } from "@/data/training-project";
import { pageMetadata } from "@/lib/seo";
import styles from "./training.module.css";

export const metadata = pageMetadata({ title: "低空人才培养计划", path: "/projects/low-altitude-training/", description: trainingProject.shortDescription, keywords: ["招生项目", "低空人才培养", "ClarkLab"] });
const source = path.join(process.cwd(), "content/knowledge/02-招生项目/low-altitude-training.md");
const sections = ["职业方向", "职业成长路径", "培养过程", "学习与生活环境", "费用明细", "报名流程", "咨询"];

export default function TrainingPage() {
  const { content: sourceContent } = matter(fs.readFileSync(source, "utf8"));
  // Keep provenance in the shared knowledge source; present direct copy on the project page.
  const content = sourceContent
    .replace(/## 资料说明[\s\S]*$/, "")
    .replace(/来源：[A-Za-z\u4e00-\u9fff\s]*PPT 第 [\d、–\s]+ 页[。；]/g, "")
    .replace(/资料所列参考，/g, "")
    .replace("本页按招生简章 PPT 整理，帮助你了解职业选择与培养安排。", "")
    .replace("资料另列资深岗位超过万元/月，该描述不代表学员起薪。", "资深岗位可超过万元/月，不代表学员起薪。")
    .replace("以上为资料介绍的发展方向", "以上为职业发展方向")
    .replace("PPT 介绍了考核后的企业实践环节。", "考核后可了解企业实践机会。")
    .replace("资料中的企业研学阶段", "企业研学阶段")
    .replace("资料介绍了后续维修进阶、操控员考证培训与岗位对接方向。", "后续可了解维修进阶、操控员考证培训与岗位对接。")
    .replace(/培养方式参考招生简章 PPT 第 [\d、–\s]+ 页。/g, "")
    .replace("以上为 PPT 第 10 页介绍的人群方向，不代替报名资格审核。", "具体报名资格需由项目方审核。")
    .replace(/资料中的实训、住宿和就餐图片[\s\S]*?具体基地与配套请咨询确认。/, "了解实训、住宿和就餐环境。图片仅作场景展示，具体基地与配套请咨询确认。")
    .replace(/原招生资料介绍为/g, "")
    .replace("PPT 介绍了简历筛选及视频面试环节，", "通过简历筛选及视频面试，")
    .replace(/流程参考 PPT 第 [\d、–\s]+ 页。/g, "")
    .replace("原材料存在不同口径，当前不据此自动判断报名资格。", "报名资格由项目方确认。")
    .replace("原资料介绍免学费培养，但", "免学费培养仍需了解其他费用，")
    .replace("现有材料口径不一致，本页和 Ask 不代替项目方判断资格。", "本页和 Ask 不代替项目方判断资格。")
    .replace("页面列示薪资仅为 PPT 资料参考，实际以岗位为准。", "实际薪资以岗位为准。")
    .replace("PPT 第 11 页所列 ", "")
    .replace("PPT 第 19 页将 12,000–20,000 元/月列在机长带班岗位阶段", "12,000–20,000 元/月对应机长带班岗位阶段");
  const blocks = [...content.matchAll(/^## (.+)\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)].map(match => ({title: match[1].trim(), body: match[2].trim()}));
  const hasContact = Boolean(trainingContact.phone || trainingContact.wechat || trainingContact.wechatQr);
  return <section className={`container page ${styles.page}`}>
    <TrackProjectView project={trainingProject}/>
    <AskClarkLab scope="admissions"/>
    <Link href="/tools/" className="back"><ArrowLeft size={17}/>返回项目列表</Link>
    <header className={styles.hero}>
      <div><span className="eyebrow">CLARKLAB · 招生项目专栏</span><h1>低空人才培养计划<br/><span className={styles.heroAccent}>学技能，探索职业新方向。</span></h1><p className="lead">{trainingProject.shortDescription}</p>
        <div className={styles.actions}><a className="primary" href="#职业方向">看看职业方向<ArrowDown size={17}/></a><a className="secondary" href="#咨询">咨询前必读<MessageCircle size={17}/></a></div>
        <p className={styles.caption}>更新于 2026-10-28 · 条件与安排请在报名前确认</p>
      </div>
      <div className={styles.visual} aria-label="学习、实践、岗位对接"><Plane size={52}/><span>低空人才培养计划</span><strong>能飞 · 能修 · 懂应用</strong><p>从真机实操出发，了解技术岗位与成长路径。</p></div>
    </header>
    <nav className={styles.nav} aria-label="招生说明目录">{sections.map(section => <a key={section} href={`#${section}`}>{section}</a>)}</nav>
    <div className={styles.layout}>
      <article className={styles.content}>{blocks.map(block => {
        const cards = block.title === "职业方向" || block.title === "职业成长路径";
        const segments = cards ? block.body.split(/(?=^### )/m).filter(Boolean) : [block.body];
        return <section key={block.title} className={`${styles.block} ${block.title === "培养过程" ? styles.timeline : ""}`}>
          <h2 id={block.title}>{block.title}</h2>
          <div className={cards ? styles.cards : undefined}>{segments.map((segment, index) => <div key={index} className={cards ? styles.careerCard : undefined}><ReactMarkdown remarkPlugins={[remarkGfm]}>{segment}</ReactMarkdown></div>)}</div>
          {block.title === "学习与生活环境" && <div className={styles.gallery}>
            {[{file: "practice.jpeg", label: "真机实训场景", page: "7"}, {file: "dormitory.jpeg", label: "住宿场景", page: "25"}, {file: "dining.jpeg", label: "就餐场景", page: "26"}].map(photo => <figure key={photo.file}><Image src={`/images/training/${photo.file}`} alt={`${photo.label}，场景展示`} width={640} height={420}/><figcaption>{photo.label}<br/>场景展示，具体基地与配套请咨询确认</figcaption></figure>)}
          </div>}
        </section>;
      })}</article>
      <aside className={styles.aside}><BookOpen size={23}/><h2>从兴趣，找到职业方向</h2><ul><li><a href="#职业方向">喜欢飞行与现场巡检？</a></li><li><a href="#职业方向">愿意动手拆装、检修设备？</a></li><li><a href="#职业成长路径">想了解技术岗位如何成长？</a></li><li><a href="#培养过程">零基础可以怎样开始学习？</a></li></ul><a href="#费用明细">继续了解费用与报名 →</a>
        <hr/><h2>联系项目方</h2>{hasContact ? <div className={styles.contact}>
          {trainingContact.phone && <a className="primary" href={`tel:${trainingContact.phone}`}>电话咨询</a>}
          {trainingContact.wechat && <p>微信号：<strong>{trainingContact.wechat}</strong></p>}
          {trainingContact.wechatQr && <Image src={trainingContact.wechatQr} alt="项目咨询微信二维码" width={180} height={180}/>}
        </div> : <p>咨询方式正在确认。当前不收集个人资料，请先阅读完整项目说明。</p>}
        <p className={styles.caption}>本页与 Ask 使用同一份公开说明。未确认事项以咨询确认后的安排为准。</p>
      </aside>
    </div>
  </section>;
}