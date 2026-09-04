import { BookOpen, FolderKanban, Layers } from "lucide-react";
import type { NotesPageStats } from "./notes-page";

type NotesPageHeaderProps = {
  stats: NotesPageStats;
};

export function NotesPageHeader({ stats }: NotesPageHeaderProps) {
  return (
    <div className="notes-page-heading">
      <div className="notes-page-heading__main">
        <span className="eyebrow">WORK NOTES</span>
        <h1>
          工作<span>笔记</span>
        </h1>
        <p className="notes-page-heading__lead">
          把项目经验、技术判断、AI 工作流和踩坑记录，沉淀成下一次解决问题的答案。
        </p>

        <div className="notes-workstats">
          <div className="notes-workstat">
            <span className="notes-workstat__icon notes-workstat__icon--book">
              <BookOpen size={20} />
            </span>
            <span className="notes-workstat__num">{stats.total}</span>
            <span className="notes-workstat__label">篇笔记</span>
          </div>
          <div className="notes-workstat">
            <span className="notes-workstat__icon notes-workstat__icon--folder">
              <FolderKanban size={20} />
            </span>
            <span className="notes-workstat__num">{stats.retrospectives}</span>
            <span className="notes-workstat__label">个项目复盘</span>
          </div>
          <div className="notes-workstat">
            <span className="notes-workstat__icon notes-workstat__icon--layers">
              <Layers size={20} />
            </span>
            <span className="notes-workstat__num">{stats.topics}</span>
            <span className="notes-workstat__label">类技术主题</span>
          </div>
        </div>
      </div>

      <div className="notes-page-heading__art" aria-hidden="true">
        <div className="notes-hero-art">
          <span className="notes-hero-art__bubble notes-hero-art__bubble--1" />
          <span className="notes-hero-art__bubble notes-hero-art__bubble--2" />
          <span className="notes-hero-art__bubble notes-hero-art__bubble--3" />
          <span className="notes-hero-art__bubble notes-hero-art__bubble--4" />
          <div className="notes-hero-art__book">
            <span className="notes-hero-art__ring" />
            <span className="notes-hero-art__ring" />
            <span className="notes-hero-art__ring" />
            <div className="notes-hero-art__cover">
              <BookOpen size={30} />
              <span className="notes-hero-art__brand">NOTES</span>
              <i className="notes-hero-art__lines">
                <b />
                <b />
                <b />
              </i>
            </div>
            <span className="notes-hero-art__pen" />
          </div>
        </div>
      </div>
    </div>
  );
}