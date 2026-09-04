export function createNoteHeadingId(text: string, usedIds: Map<string, number> = new Map()): string {
  const base = text
    .replace(/[`*_#()>]/g, "")
    .replace(/\[/g, "")
    .replace(/\]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
  const fallback = "section";
  const root = base || fallback;
  const count = usedIds.get(root) ?? 0;
  usedIds.set(root, count + 1);
  return count ? `${root}-${count + 1}` : root;
}
