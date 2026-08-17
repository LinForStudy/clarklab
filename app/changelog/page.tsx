import {ChangelogList} from "@/components/changelog-list";
import {pageMetadata} from "@/lib/seo";

export const metadata=pageMetadata({title:"更新日志",path:"/changelog/",description:"ClarkLab 更新日志，记录在线工具、原创小游戏和实验项目的发布、更新与修复。",keywords:["ClarkLab 更新日志","项目更新","独立开发","发布记录"]});

export default function Changelog(){
  return <section className="container page"><div className="page-heading"><span className="eyebrow">CHANGELOG</span><h1>更新日志</h1><p>记录 ClarkLab 各项目的发布、更新和修复。</p></div><ChangelogList/></section>;
}