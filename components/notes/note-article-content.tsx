import type { ReactNode } from "react";
import React from "react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Note } from "@/lib/notes";
import { createNoteHeadingId } from "@/lib/notes-utils";

function getNodeText(node: ReactNode): string {
  return React.Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (React.isValidElement<{ children?: ReactNode }>(child)) return getNodeText(child.props.children);
      return "";
    })
    .join("");
}

export function NoteArticleContent({ note }: { note: Note }) {
  const usedIds = new Map<string, number>();
  const components: Components = {
    h2({ children }) {
      const text = getNodeText(children);
      const id = createNoteHeadingId(text, usedIds);
      return <h2 id={id}>{children}</h2>;
    },
    h3({ children }) {
      const text = getNodeText(children);
      const id = createNoteHeadingId(text, usedIds);
      return <h3 id={id}>{children}</h3>;
    },
  };

  return (
    <article className="note-article" id={`note-${note.slug}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {note.content}
      </ReactMarkdown>
    </article>
  );
}