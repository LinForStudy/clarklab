"use client";

type NotesFilterChipsProps = {
  tags: string[];
  active: string;
  onChange: (tag: string) => void;
  label?: string;
};

export function NotesFilterChips({ tags, active, onChange, label = "标签筛选" }: NotesFilterChipsProps) {
  return (
    <div className="notes-chips" role="group" aria-label={label}>
      {["全部", ...tags].map((tag) => (
        <button
          key={tag}
          className={`note-chip${active === tag ? " active" : ""}`}
          onClick={() => onChange(tag)}
          aria-pressed={active === tag}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}