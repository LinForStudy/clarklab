from dataclasses import replace
from datetime import datetime
from pathlib import Path

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.article import Article, Category, Tag
from app.utils.markdown import ParsedMarkdown, parse_markdown_note

EXCLUDED_DIR_NAMES = {".obsidian", ".trash", ".git", ".trae", "templates"}
PUBLIC_VAULT_TOP_LEVELS = {"01-无人机知识库", "02-招生项目"}

# 知识库目录名只作为公开路径与 slug 前缀，展示给用户的分类名用更可读的名称。
CATEGORY_NAME_MAP = {"01-无人机知识库": "无人机", "02-招生项目": "招生项目"}

# 明确不参与公开同步的文件/目录（源文件保留在仓库，只是不上线）
EXCLUDED_VAULT_FILES = {
    "低空经济业务与技术概览.md",
    "项目甲无人机与AI识别项目案例.md",
}
EXCLUDED_VAULT_DIRS = {
    "07-项目案例",
}
# 知识库笔记通常不带 tags，按二级子目录补充分类标签，保证公开列表仍能显示标签行。
VAULT_TAGS_BY_SUBDIR = {
    "01-基础知识": ["GIS"],
    "02-低空巡检场景": ["低空经济"],
    "03-AI识别与图斑": ["AI识别", "图斑核查"],
    "04-数据与接口": ["GIS"],
    "05-平台与业务流程": ["项目交付"],
    "06-测试与验收": ["项目交付"],
    "07-项目案例": ["项目交付"],
}
VAULT_DEFAULT_TAGS = ["项目交付"]
PUBLIC_ROOT_FILES = {
    "ai-clue-management-not-only-cockpit.md",
    "ai-delivery-practice.md",
    "ai-detection-label-consistency.md",
    "drone-task-status-reporting.md",
    "high-point-video-target-coordinate.md",
    "high-point-video-target-lnglat.md",
    "low-altitude-data-loop.md",
    "mqtt-real-time-info-ai-clue-traceability.md",
    "ortho-vs-normal-aerial.md",
    "patch-check-business-image-evidence.md",
    "photo-gps-is-not-target-position.md",
    "video-osd-time-matching.md",
    "yolo-dataset-not-only-model.md",
}

SENSITIVE_DIR_KEYWORDS = ("合同", "招标", "采购", "财务", "薪酬", "绩效", "人事", "人力")
SENSITIVE_FILE_KEYWORDS = (
    "合同",
    "招标",
    "中标",
    "人力评估",
    "密钥",
    "口令",
    "密码",
    "凭证",
    "身份证",
    "银行卡",
    "手机号",
    "安全整改",
    "整改",
    "企业注册",
    "接口调用分析",
    "配置说明",
    "配置详解",
    "详细配置",
    "详细说明配置",
    "配置清单",
    "问题反馈",
    "问题汇总",
    "问题清单",
    "资产登记",
    "公安飞控对接梳理",
    "公安某飞控平台对接",
    "某飞控平台对接",
    "某采集平台AI识别API对接",
    "某采集平台专项研讨会总结",
    "航线编辑器网页测试报告",
)


def is_sensitive_vault_file(parsed: ParsedMarkdown, path: Path, vault_dir: Path) -> bool:
    if parsed.sensitive:
        return True
    rel = path.relative_to(vault_dir)
    if any(kw in part for part in rel.parts[:-1] for kw in SENSITIVE_DIR_KEYWORDS):
        return True
    name = path.stem
    return any(kw in name for kw in SENSITIVE_FILE_KEYWORDS)


def is_public_vault_path(rel: Path) -> bool:
    if rel.name.lower() in {"readme.md", "欢迎.md"}:
        return False
    if len(rel.parts) == 1:
        return rel.name in PUBLIC_ROOT_FILES
    return rel.parts[0] in PUBLIC_VAULT_TOP_LEVELS


def vault_markdown_files(vault_dir: Path) -> list[Path]:
    files: list[Path] = []
    for path in sorted(vault_dir.rglob("*.md")):
        rel = path.relative_to(vault_dir)
        if any(part in EXCLUDED_DIR_NAMES for part in rel.parts[:-1]):
            continue
        if not is_public_vault_path(rel):
            continue
        if path.name in EXCLUDED_VAULT_FILES:
            continue
        if any(part in EXCLUDED_VAULT_DIRS for part in rel.parts[:-1]):
            continue
        files.append(path)
    return files


def vault_slug(rel_path: Path, fallback: str = "vault-item") -> str:
    parts = [part for part in rel_path.with_suffix("").parts if part]
    base = _slugify("-".join(parts))
    return base or fallback


def parse_datetime(value: str | None) -> datetime | None:
    if not value:
        return None
    try:
        return datetime.fromisoformat(value)
    except ValueError:
        return None


class ArticleService:
    def __init__(self, db: Session):
        self.db = db
        self._categories: dict[str, Category] = {}
        self._tags: dict[str, Tag] = {}

    def sync_directory(self, notes_dir: Path) -> dict[str, int]:
        root = notes_dir.parent
        created = updated = skipped = 0
        for path in sorted(notes_dir.glob("*.md")):
            parsed = parse_markdown_note(path, root)
            result = self.upsert_article(parsed)
            if result == "created":
                created += 1
            elif result == "updated":
                updated += 1
            else:
                skipped += 1
        self.db.commit()
        return {"created": created, "updated": updated, "skipped": skipped}

    def sync_vault(self, vault_dir: Path) -> dict[str, int]:
        created = updated = skipped = removed = excluded = 0
        seen_slugs: set[str] = set()
        current_source_paths: set[str] = set()
        for path in vault_markdown_files(vault_dir):
            parsed = parse_markdown_note(path, vault_dir)
            if is_sensitive_vault_file(parsed, path, vault_dir):
                excluded += 1
                continue
            source_path = f"vault/{parsed.source_path}"
            rel_path = path.relative_to(vault_dir)
            raw_category = parsed.category or _top_category(path, vault_dir)
            display_category = CATEGORY_NAME_MAP.get(raw_category, raw_category)
            subdir = rel_path.parts[1] if len(rel_path.parts) > 1 else ""
            tags = parsed.tags or list(VAULT_TAGS_BY_SUBDIR.get(subdir, VAULT_DEFAULT_TAGS))
            parsed = replace(
                parsed,
                slug=self._unique_vault_slug(path, vault_dir, seen_slugs, source_path),
                source_path=source_path,
                category=display_category,
                title=parsed.title or vault_slug(rel_path),
                tags=tags,
            )
            current_source_paths.add(source_path)
            result = self.upsert_article(parsed)
            if result == "created":
                created += 1
            elif result == "updated":
                updated += 1
            else:
                skipped += 1

        stale = self.db.scalars(select(Article).where(Article.source_path.like("vault/%"))).all()
        for article in stale:
            if article.source_path not in current_source_paths:
                self.db.delete(article)
                removed += 1
        self.db.commit()
        return {"created": created, "updated": updated, "skipped": skipped, "removed": removed, "excluded": excluded}

    def _unique_vault_slug(self, path: Path, vault_dir: Path, seen: set[str], source_path: str) -> str:
        base = vault_slug(path.relative_to(vault_dir))
        slug = base
        n = 1
        while slug in seen or self._slug_exists_for_other_source(slug, source_path):
            n += 1
            slug = f"{base}-{n}"
        seen.add(slug)
        return slug

    def _slug_exists_for_other_source(self, slug: str, source_path: str) -> bool:
        stmt = select(Article.id).where(Article.slug == slug, Article.source_path != source_path)
        return self.db.scalar(stmt) is not None

    def upsert_article(self, parsed: ParsedMarkdown) -> str:
        article = self.db.scalar(select(Article).where(Article.slug == parsed.slug))
        category = self._get_or_create_category(parsed.category) if parsed.category else None
        tags = [self._get_or_create_tag(tag) for tag in parsed.tags]
        if article and article.content_hash == parsed.content_hash:
            article.category = category
            article.tags = tags
            article.status = parsed.status
            article.is_public = parsed.public
            article.published_at = parse_datetime(parsed.published_at)
            return "skipped"

        if not article:
            article = Article(
                slug=parsed.slug,
                title=parsed.title,
                content=parsed.content,
                source_path=parsed.source_path,
                content_hash=parsed.content_hash,
            )
            self.db.add(article)
            result = "created"
        else:
            result = "updated"

        article.title = parsed.title
        article.summary = parsed.summary
        article.content = parsed.content
        article.content_text = parsed.content_text
        article.category = category
        article.tags = tags
        article.status = parsed.status
        article.is_public = parsed.public
        article.published_at = parse_datetime(parsed.published_at)
        article.source_path = parsed.source_path
        article.content_hash = parsed.content_hash
        article.index_status = "pending"
        article.index_error = None
        return result

    def _get_or_create_category(self, name: str) -> Category:
        slug = _slugify(name)
        if slug in self._categories:
            return self._categories[slug]
        category = self.db.scalar(select(Category).where(Category.slug == slug))
        if not category:
            category = Category(name=name, slug=slug)
            self.db.add(category)
        self._categories[slug] = category
        return category

    def _get_or_create_tag(self, name: str) -> Tag:
        slug = _slugify(name)
        if slug in self._tags:
            return self._tags[slug]
        tag = self.db.scalar(select(Tag).where(Tag.slug == slug))
        if not tag:
            tag = Tag(name=name, slug=slug)
            self.db.add(tag)
        self._tags[slug] = tag
        return tag


def _top_category(path: Path, vault_dir: Path) -> str:
    rel = path.relative_to(vault_dir)
    return rel.parts[0] if len(rel.parts) > 1 else ""


def _slugify(value: str) -> str:
    keep = []
    for char in value.lower().strip():
        if char.isalnum():
            keep.append(char)
        elif char in {" ", "-", "_"}:
            keep.append("-")
    slug = "".join(keep).strip("-")
    return slug or "item"

