import { getAllNotes, NOTES_TAGS } from "@/lib/notes";

export type { Note, NoteOrigin, NoteStatus, NoteTocItem } from "@/lib/notes";
export { getAllNotes, getNoteBySlug, getRelatedNotes, NOTES_TAGS } from "@/lib/notes";

export const notes = getAllNotes();
export const noteTagNames = NOTES_TAGS;