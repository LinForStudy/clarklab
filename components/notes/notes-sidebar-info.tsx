import Link from "next/link";
import { Clock, ExternalLink, Layers } from "lucide-react";
import type { ArticleCategory } from "@/lib/articles-api";
import type { NoteSummary } from "@/lib/notes";

type NotesSidebarInfoProps = {
  notes: NoteSummary[];
  categories: ArticleCategory[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

const RECOMMENDED = [
  { label: "无人机照片定位器", hint: "照片工具", url: "/image-gps-reader/" },
  { label: "微信 Markdown 排版", hint: "排版工具", url: "/wechat-md-styler/" },
  { label: "本地图片处理工具箱", hint: "图片工具", url: "/image-toolbox/" },
  { label: "今天能不能飞？", hint: "飞行判断", url: "/today-can-fly/" },
];

export function NotesSidebarInfo({ notes, categories, activeCategory, onCategoryChange }: NotesSidebarInfoProps) {
  const recent = [...notes]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 4);

  return (
    <aside className="notes-sidebar">
      <div className="notes-sidebar__block">
        <h3>技术主题</h3>
        <div className="notes-chips notes-chips--side">
          <button
            className={`note-chip${activeCategory === "全部" ? " active" : ""}`}
            onClick={() => onCategoryChange("全部")}
            aria-pressed={activeCategory === "全部"}
          >
            全部
          </button>
          {categories.map((category) => (
            <button
              key={category.name}
              className={`note-chip${activeCategory === category.name ? " active" : ""}`}
              onClick={() => onCategoryChange(category.name)}
              aria-pressed={activeCategory === category.name}
            >
              {category.name} {category.count}
            </button>
          ))}
        </div>
      </div>

      <div className="notes-sidebar__block">
        <h3>
          <Clock size={14} />
          最近更新
        </h3>
        <ul className="notes-sidebar__recent">
          {recent.map((n) => (
            <li key={n.slug}>
              <Link href={`/notes/${n.slug}/`}>
                <span className="notes-sidebar__recent-title">
                  <i className="notes-sidebar__dot" aria-hidden="true" />
                  {n.title}
                </span>
                <time>{n.updatedAt}</time>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="notes-sidebar__block">
        <h3>
          <Layers size={14} />
          推荐入口
        </h3>
        <ul className="notes-recommended">
          {RECOMMENDED.map((item) => (
            <li key={item.label}>
              <Link href={item.url}>
                <span className="notes-recommended__label">{item.label}</span>
                <span className="notes-recommended__hint">
                  {item.hint}
                  <ExternalLink size={12} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}