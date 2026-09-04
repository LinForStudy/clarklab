import ast
import hashlib
import re
from dataclasses import dataclass
from pathlib import Path
from typing import Any


@dataclass(frozen=True)
class ParsedMarkdown:
    slug: str
    title: str
    summary: str
    category: str
    tags: list[str]
    published_at: str | None
    public: bool
    status: str
    content: str
    content_text: str
    content_hash: str
    source_path: str
    sensitive: bool = False


def normalize_text(content: str) -> str:
    content = re.sub(r"```.*?```", "", content, flags=re.S)
    content = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", content)
    content = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", content)
    content = re.sub(r"[`*_>#~-]", "", content)
    return re.sub(r"\s+", " ", content).strip()


def normalized_content_hash(content: str) -> str:
    normalized = re.sub(r"\s+", "\n", content.strip())
    return hashlib.sha256(normalized.encode("utf-8")).hexdigest()


def parse_front_matter(source: str) -> tuple[dict[str, Any], str]:
    if not source.startswith("---"):
        return {}, source
    match = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n?(.*)$", source, flags=re.S)
    if not match:
        return {}, source

    data: dict[str, Any] = {}
    current_key: str | None = None
    for raw_line in match.group(1).splitlines():
        line = raw_line.rstrip()
        if not line.strip():
            continue
        if line.lstrip().startswith("- ") and current_key:
            value = line.split("- ", 1)[1].strip().strip('"')
            existing = data.get(current_key)
            if isinstance(existing, list):
                existing.append(value)
            else:
                data[current_key] = [value]
            continue
        if ":" not in line:
            continue
        key, value = line.split(":", 1)
        key = key.strip()
        value = value.strip().strip('"')
        current_key = key
        if not value:
            data[key] = []
        elif value.startswith("[") and value.endswith("]"):
            try:
                parsed = ast.literal_eval(value)
                data[key] = parsed if isinstance(parsed, list) else value
            except (ValueError, SyntaxError):
                inner = value[1:-1].strip()
                data[key] = [part.strip().strip('"\'') for part in inner.split(",")] if inner else []
        elif value.lower() in {"true", "false"}:
            data[key] = value.lower() == "true"
        else:
            data[key] = value
    return data, match.group(2)


def parse_markdown_note(path: Path, root: Path) -> ParsedMarkdown:
    source = path.read_text(encoding="utf-8")
    data, content = parse_front_matter(source)
    slug = str(data.get("slug") or path.stem)
    title = str(data.get("title") or slug)
    category = str(data.get("category") or data.get("origin") or "")
    tags = data.get("tags") if isinstance(data.get("tags"), list) else []
    status = str(data.get("status") or "published")
    public = bool(data.get("public", status == "published"))
    content = content.strip()
    privacy = str(data.get("privacy") or "").strip().lower()
    secret = str(data.get("密级") or "").strip()
    sensitive = (
        bool(data.get("sensitive"))
        or privacy == "private"
        or secret in {"涉密", "机密", "秘密"}
    )
    return ParsedMarkdown(
        slug=slug,
        title=title,
        summary=str(data.get("summary") or ""),
        category=category,
        tags=[str(tag) for tag in tags],
        published_at=str(data.get("publishedAt") or "") or None,
        public=public,
        status=status,
        content=content,
        content_text=normalize_text(content),
        content_hash=normalized_content_hash(source),
        source_path=str(path.relative_to(root)).replace("\\", "/"),
        sensitive=sensitive,
    )

