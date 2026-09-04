"use client";
import { Search } from "lucide-react";

type NotesSearchBarProps = {
  query: string;
  onChange: (q: string) => void;
  placeholder?: string;
};

export function NotesSearchBar({ query, onChange, placeholder = "搜索笔记标题、标签…" }: NotesSearchBarProps) {
  return (
    <label className="notes-search">
      <Search size={18} />
      <input
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="搜索工作笔记"
      />
    </label>
  );
}