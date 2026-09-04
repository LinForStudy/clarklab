import hashlib
import re
from dataclasses import dataclass


@dataclass(frozen=True)
class MarkdownChunk:
    chunk_index: int
    heading_path: str
    content: str
    content_hash: str
    token_count: int


def estimate_tokens(text: str) -> int:
    chinese_chars = len(re.findall(r"[\u4e00-\u9fff]", text))
    latin_words = len(re.findall(r"[A-Za-z0-9_]+", text))
    punctuation = max(0, len(text) - chinese_chars - sum(len(word) for word in re.findall(r"[A-Za-z0-9_]+", text)))
    return chinese_chars + latin_words + punctuation // 4


def _hash(text: str) -> str:
    return hashlib.sha256(re.sub(r"\s+", "\n", text.strip()).encode("utf-8")).hexdigest()


def _paragraph_groups(lines: list[str]) -> list[str]:
    groups: list[str] = []
    current: list[str] = []
    in_code = False
    for line in lines:
        if line.strip().startswith("```"):
            in_code = not in_code
            current.append(line)
            continue
        if not in_code and not line.strip():
            if current:
                groups.append("\n".join(current).strip())
                current = []
            continue
        current.append(line)
    if current:
        groups.append("\n".join(current).strip())
    return groups


def chunk_markdown(content: str, title: str, max_chars: int = 900, overlap_chars: int = 120) -> list[MarkdownChunk]:
    heading_stack: list[tuple[int, str]] = []
    sections: list[tuple[str, list[str]]] = []
    current_heading = ""
    current_lines: list[str] = []
    in_code = False

    def flush() -> None:
        nonlocal current_lines
        body = "\n".join(current_lines).strip()
        if body:
            sections.append((current_heading, current_lines))
        current_lines = []

    for line in content.splitlines():
        if line.strip().startswith("```"):
            in_code = not in_code
        match = re.match(r"^(#{1,3})\s+(.+)$", line) if not in_code else None
        if match:
            flush()
            level = len(match.group(1))
            text = match.group(2).strip()
            heading_stack = [(item_level, item_text) for item_level, item_text in heading_stack if item_level < level]
            heading_stack.append((level, text))
            current_heading = " > ".join(item_text for _, item_text in heading_stack)
            continue
        current_lines.append(line)
    flush()

    if not sections:
        sections = [("", content.splitlines())]

    chunks: list[MarkdownChunk] = []
    for heading_path, lines in sections:
        prefix = f"{title}\n{heading_path}\n".strip()
        pending = ""
        for group in _paragraph_groups(lines):
            candidate = f"{pending}\n\n{group}".strip() if pending else group
            if len(candidate) <= max_chars or not pending:
                pending = candidate
                continue
            chunks.append(_make_chunk(len(chunks), heading_path, f"{prefix}\n\n{pending}".strip()))
            pending = f"{pending[-overlap_chars:]}\n\n{group}".strip() if overlap_chars else group
        if pending:
            chunks.append(_make_chunk(len(chunks), heading_path, f"{prefix}\n\n{pending}".strip()))

    return chunks


def _make_chunk(index: int, heading_path: str, content: str) -> MarkdownChunk:
    return MarkdownChunk(
        chunk_index=index,
        heading_path=heading_path,
        content=content,
        content_hash=_hash(content),
        token_count=estimate_tokens(content),
    )

