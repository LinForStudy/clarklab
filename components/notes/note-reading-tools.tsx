"use client";

import { useEffect, useState } from "react";
import type { NoteTocItem } from "@/lib/notes";

type NoteReadingToolsProps = {
  toc: NoteTocItem[];
  series?: string;
  memoryKeys: string[];
  articleId: string;
  variant?: "desktop" | "mobile";
};

function getProgress(article: HTMLElement) {
  const rect = article.getBoundingClientRect();
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const articleTop = scrollTop + rect.top;
  const readableHeight = Math.max(article.scrollHeight - window.innerHeight * 0.72, 1);
  const value = (scrollTop - articleTop + 120) / readableHeight;
  return Math.round(Math.min(1, Math.max(0, value)) * 100);
}

export function NoteReadingTools({ toc, series, memoryKeys, articleId, variant = "desktop" }: NoteReadingToolsProps) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState(toc[0]?.id ?? "");

  useEffect(() => {
    function updateReadingState() {
      const article = document.getElementById(articleId);
      if (!article) return;

      setProgress(getProgress(article));

      let currentId = toc[0]?.id ?? "";
      for (const item of toc) {
        const heading = document.getElementById(item.id);
        if (heading && heading.getBoundingClientRect().top <= 150) {
          currentId = item.id;
        }
      }
      setActiveId(currentId);
    }

    updateReadingState();
    window.addEventListener("scroll", updateReadingState, { passive: true });
    window.addEventListener("resize", updateReadingState);

    return () => {
      window.removeEventListener("scroll", updateReadingState);
      window.removeEventListener("resize", updateReadingState);
    };
  }, [articleId, toc]);

  if (variant === "mobile") {
    if (!toc.length && !memoryKeys.length) return null;

    return (
      <details className="note-reading-tools-mobile">
        <summary>阅读导航</summary>
        {toc.length ? (
          <nav aria-label="本文目录" className="note-reading-tools-mobile__toc">
            {toc.map((item) => (
              <a href={`#${item.id}`} key={item.id} className={item.level === 3 ? "is-sub" : undefined}>
                {item.text}
              </a>
            ))}
          </nav>
        ) : null}
        {memoryKeys.length ? (
          <div className="note-reading-tools-mobile__memory" aria-label="记忆点">
            {memoryKeys.slice(0, 6).map((key) => (
              <em key={key}>{key}</em>
            ))}
          </div>
        ) : null}
      </details>
    );
  }

  return (
    <aside className="note-reading-tools" aria-label="阅读工具">
      <div className="note-reading-tools__block note-reading-tools__progress">
        <div className="note-reading-tools__eyebrow">READING</div>
        <div className="note-reading-tools__progress-row">
          <span>阅读进度</span>
          <b>{progress}%</b>
        </div>
        <div className="note-reading-tools__progress-track" aria-hidden="true">
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>

      {series ? (
        <div className="note-reading-tools__block">
          <div className="note-reading-tools__eyebrow">SERIES</div>
          <p className="note-reading-tools__series">{series}</p>
        </div>
      ) : null}

      {toc.length ? (
        <nav className="note-reading-tools__block note-reading-tools__toc" aria-label="本文目录">
          <div className="note-reading-tools__eyebrow">CONTENTS</div>
          {toc.map((item) => (
            <a
              href={`#${item.id}`}
              key={item.id}
              className={`${item.level === 3 ? "is-sub" : ""} ${activeId === item.id ? "is-active" : ""}`.trim()}
            >
              {item.text}
            </a>
          ))}
        </nav>
      ) : null}

      {memoryKeys.length ? (
        <div className="note-reading-tools__block note-reading-tools__memory" aria-label="记忆点">
          <div className="note-reading-tools__eyebrow">MEMORY KEYS</div>
          <div>
            {memoryKeys.slice(0, 7).map((key) => (
              <em key={key}>{key}</em>
            ))}
          </div>
        </div>
      ) : null}
    </aside>
  );
}