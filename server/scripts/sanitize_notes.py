r"""把 Obsidian 库清洗成可公开发布的技术笔记。

流程固定为：临时目录生成 -> 白名单筛选 -> 敏感扫描 -> 公开清单 -> 原子替换。
默认源目录是 C:\clark；脚本只读取源目录，不会修改原始库。
"""
import argparse
import hashlib
import json
import os
import re
import shutil
import sys
import tempfile
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

# 本脚本只做文件清洗，不连库；补足 Settings 需要的占位符，避免依赖 .env 才能运行。
os.environ.setdefault("DATABASE_URL", "postgresql+psycopg://u:p@localhost/placeholder")
os.environ.setdefault("EMBEDDING_BASE_URL", "http://localhost")
os.environ.setdefault("EMBEDDING_API_KEY", "placeholder")
os.environ.setdefault("EMBEDDING_MODEL", "placeholder")
os.environ.setdefault("EMBEDDING_DIMENSION", "1024")
os.environ.setdefault("LLM_BASE_URL", "http://localhost")
os.environ.setdefault("LLM_API_KEY", "placeholder")
os.environ.setdefault("LLM_MODEL", "placeholder")
os.environ.setdefault("INTERNAL_API_TOKEN", "placeholder-token")
os.environ.setdefault("ASK_SESSION_SECRET", "placeholder-session-secret-32-chars-minimum")

from app.services.article_service import EXCLUDED_DIR_NAMES, EXCLUDED_VAULT_DIRS, EXCLUDED_VAULT_FILES, is_public_vault_path, is_sensitive_vault_file, vault_slug  # noqa: E402
from app.utils.markdown import parse_markdown_note  # noqa: E402

PROJECT_TERMS = [
    ("孝感空间智管", "某市项目甲"),
    ("机场覆盖范围扬尘监测", "某扬尘监测项目"),
    ("奥空", "某采集平台"),
    ("低空慧眼", "某飞控平台"),
    ("华二", "某单位"),
    ("北方", "某单位"),
    ("国土调查云", "某市调查云"),
    ("调查云", "某调查云"),
    ("中国电信", "某运营商"),
    ("GeoCopilot", "某标注工具"),
    ("MapServer", "某地图服务"),
    ("华一", "某单位"),
    ("当阳", "某县"),
    ("汉川", "某县"),
    ("云梦", "某县"),
    ("安陆", "某县"),
    ("大悟", "某县"),
    ("应城", "某县"),
    ("孝感", "某市"),
    ("空间智管", "项目甲"),
    ("方特及酒店", "某客户现场"),
]

VALUE_REDACTIONS = [
    (re.compile(r"\b1[3-9]\d{9}\b"), "[手机号已隐藏]"),
    (re.compile(r"\b\d{17}[\dXx]\b"), "[证件号已隐藏]"),
    (re.compile(r"\b\d{4}[- ]?\d{6}[- ]?\d{5}\b"), "[银行卡已隐藏]"),
    (re.compile(r"\b\d{1,3}(?:\.\d{1,3}){3}\b"), "[IP已隐藏]"),
    (re.compile(r"(?:sk-|Bearer |api[_-]?key\s*[:=]\s*)[A-Za-z0-9_\-]{16,}"), "[密钥已隐藏]"),
    (re.compile(r"\b[A-Za-z0-9_\-]{32,}\b"), "[ID已隐藏]"),
    (re.compile(r"(?:经度|纬度|lon|lat|easting|northing|utm)[^\u4e00-\u9fa5\n]{0,20}", re.I), "[坐标已隐藏]"),
    (re.compile(r"坐标[:：]?\s*[^\u4e00-\u9fa5\n]{2,24}"), "[坐标已隐藏]"),
    (re.compile(r"[A-Za-z]:\\[^)\s\]\"']+"), "[本地路径已隐藏]"),
    (re.compile(r"\\{2}[\w.\-]+\\[^\s)\]\"']+"), "[本地路径已隐藏]"),
]

PERSON_NAMES = ["罗雨", "龚世超", "林超"]
COLLAPSE = [
    ("某采集平台平台", "某采集平台"),
    ("某飞控平台飞控平台", "某飞控平台"),
    ("某市调查云调查云", "某市调查云"),
    ("某调查云调查云", "某调查云"),
    ("某市项目甲项目甲", "某市项目甲"),
    ("某扬尘监测项目项目", "某扬尘监测项目"),
]

BLOCKING_PATTERNS = [
    ("本地路径", re.compile(r"[A-Za-z]:\\|\\{2}")),
    ("手机号", re.compile(r"\b1[3-9]\d{9}\b")),
    ("证件号", re.compile(r"\b\d{17}[\dXx]\b")),
    ("IP", re.compile(r"\b\d{1,3}(?:\.\d{1,3}){3}\b")),
    ("密钥/token", re.compile(r"(?:sk-|Bearer |api[_-]?key|token)[:= ]{1,3}[A-Za-z0-9_\-]{12,}", re.I)),
    ("账号密码关键字", re.compile(r"密码|口令|登录账号|服务器地址|内网")),
]

REVIEW_PATTERNS = [
    ("模拟坐标", re.compile(r"\b(?:1[01]\d|12[0-2])\.\d{4,}\s*[,，]\s*(?:2\d|3\d)\.\d{4,}\b")),
]


def redact_personal_names(text: str, report: Counter) -> str:
    for name in PERSON_NAMES:
        if name in text:
            report[f"人名:{name}"] += text.count(name)
            text = text.replace(name, "[姓名已隐藏]")
    return text


def replace_terms(text: str, terms, report: Counter) -> str:
    for old, new in sorted(terms, key=lambda item: -len(item[0])):
        if old in text:
            report[old] += text.count(old)
            text = text.replace(old, new)
    return text


def redact_values(text: str, report: Counter) -> str:
    for pattern, repl in VALUE_REDACTIONS:
        text, n = pattern.subn(repl, text)
        if n:
            report[pattern.pattern] += n
    return text


def collapse_placeholders(text: str) -> str:
    for old, new in COLLAPSE:
        text = text.replace(old, new)
    return text


def sanitize_name(name: str, report: Counter) -> str:
    return collapse_placeholders(replace_terms(name, PROJECT_TERMS, report))


def sanitize_content(text: str, report: Counter) -> str:
    text = replace_terms(text, PROJECT_TERMS, report)
    text = collapse_placeholders(text)
    text = redact_values(text, report)
    return redact_personal_names(text, report)


def build_front_matter(title: str, slug: str, category: str, source: str, date_str: str) -> str:
    title = title.replace(":", "：").replace("\n", " ")
    head = ["---"]
    head.append(f"slug: {slug}")
    head.append(f"title: {title}")
    head.append(f"summary: {title}")
    head.append(f"category: {category}")
    head.append("tags: []")
    head.append(f'publishedAt: "{date_str}"')
    head.append(f'updatedAt: "{date_str}"')
    head.append("status: published")
    head.append(f"source: {source}")
    head.append("---")
    return "\n".join(head) + "\n\n"


def strip_yaml_front_matter(text: str) -> str:
    lines = text.splitlines()
    if lines and lines[0].strip() == "---":
        for i in range(1, len(lines)):
            if lines[i].strip() == "---":
                return "\n".join(lines[i + 1 :])
    return text


def strip_leading_headings(text: str) -> str:
    lines = text.splitlines()
    while lines and (not lines[0].strip() or lines[0].lstrip().startswith("#")):
        lines.pop(0)
    while lines and not lines[0].strip():
        lines.pop(0)
    return "\n".join(lines)


def scan_public_tree(dest: Path) -> tuple[list[dict], list[dict]]:
    blockers: list[dict] = []
    reviews: list[dict] = []
    for path in sorted(dest.rglob("*.md")):
        rel = path.relative_to(dest).as_posix()
        for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
            if "已隐藏" in line:
                continue
            for label, pattern in BLOCKING_PATTERNS:
                if pattern.search(line):
                    blockers.append({"path": rel, "line": number, "type": label, "sample": line.strip()[:120]})
            for label, pattern in REVIEW_PATTERNS:
                if pattern.search(line):
                    reviews.append({"path": rel, "line": number, "type": label, "sample": line.strip()[:120], "decision": "allow-synthetic-coordinate"})
    return blockers, reviews


def scan_text(path: Path, root: Path) -> tuple[list[dict], list[dict]]:
    rel = path.relative_to(root).as_posix()
    blockers: list[dict] = []
    reviews: list[dict] = []
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
        if "已隐藏" in line:
            continue
        for label, pattern in BLOCKING_PATTERNS:
            if pattern.search(line):
                blockers.append({"path": rel, "line": number, "type": label, "sample": line.strip()[:120]})
        for label, pattern in REVIEW_PATTERNS:
            if pattern.search(line):
                reviews.append({"path": rel, "line": number, "type": label, "sample": line.strip()[:120], "decision": "allow-synthetic-coordinate"})
    return blockers, reviews


def _summarize_findings(findings: list[dict]) -> list[dict]:
    summary: dict[tuple[str, str], int] = {}
    for item in findings:
        key = (str(item.get("path", "")), str(item.get("type", "")))
        summary[key] = summary.get(key, 0) + 1
    return [{"path": path, "type": kind, "count": count} for (path, kind), count in sorted(summary.items())]

def write_manifest(dest: Path, manifest_path: Path, report: Counter, blockers: list[dict], reviews: list[dict], excluded_by_scan: list[dict]) -> None:
    files = []
    for path in sorted(dest.rglob("*.md")):
        data = path.read_bytes()
        files.append(
            {
                "path": path.relative_to(dest).as_posix(),
                "sha256": hashlib.sha256(data).hexdigest(),
                "bytes": len(data),
            }
        )
    manifest = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "policy": "public root files plus 01-无人机知识库 only",
        "files": files,
        "redactions": dict(report),
        "manualAllowances": reviews,
        "blockers": _summarize_findings(blockers),
        "excludedByScan": _summarize_findings(excluded_by_scan),
    }
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def assert_child_path(parent: Path, child: Path) -> None:
    parent_full = parent.resolve()
    child_full = child.resolve()
    if parent_full != child_full and parent_full not in child_full.parents:
        raise SystemExit(f"refusing to replace path outside project root: {child_full}")


def atomic_replace(staged: Path, dest: Path) -> None:
    root = Path(__file__).resolve().parent.parent.parent
    assert_child_path(root, dest)
    backup = dest.with_name(f"{dest.name}.previous")
    if backup.exists():
        shutil.rmtree(backup)
    if dest.exists():
        dest.rename(backup)
    staged.rename(dest)
    if backup.exists():
        shutil.rmtree(backup)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", default=r"C:\clark", help="Obsidian 源目录")
    parser.add_argument("--dest", default="content/knowledge", help="公开笔记输出目录")
    parser.add_argument("--manifest", default="content/public-manifest.json", help="公开清单输出路径")
    args = parser.parse_args()

    src = Path(args.source)
    if not src.exists() or not src.is_dir():
        raise SystemExit(f"source not found or unreadable: {src}")
    try:
        next(src.iterdir())
    except StopIteration as exc:
        raise SystemExit(f"source is empty: {src}") from exc

    root = Path(__file__).resolve().parent.parent.parent
    dest = Path(args.dest)
    if not dest.is_absolute():
        dest = root / dest
    manifest_path = Path(args.manifest)
    if not manifest_path.is_absolute():
        manifest_path = root / manifest_path

    report: Counter = Counter()
    published = excluded = empty = skipped_private = 0
    excluded_by_scan: list[dict] = []
    temp_parent = root / "sanitize-tmp"
    temp_parent.mkdir(parents=True, exist_ok=True)
    temp_root = Path(tempfile.mkdtemp(prefix="clarklab-public-knowledge-", dir=str(temp_parent)))
    staged = temp_root / "knowledge"
    staged.mkdir(parents=True, exist_ok=True)

    try:
        for path in sorted(src.rglob("*.md")):
            rel = path.relative_to(src)
            if any(part in EXCLUDED_DIR_NAMES for part in rel.parts[:-1]) or not is_public_vault_path(rel) or path.name in EXCLUDED_VAULT_FILES or any(part in EXCLUDED_VAULT_DIRS for part in rel.parts[:-1]):
                skipped_private += 1
                continue
            parsed = parse_markdown_note(path, src)
            if is_sensitive_vault_file(parsed, path, src):
                excluded += 1
                continue

            body = strip_leading_headings(strip_yaml_front_matter(path.read_text(encoding="utf-8")))
            scrubbed_body = sanitize_content(body, report)
            if not scrubbed_body.strip():
                empty += 1
                continue

            safe_rel_parts = [sanitize_name(part, report) for part in rel.parts]
            safe_rel = Path(*safe_rel_parts)
            title = sanitize_name(parsed.title, report) or str(safe_rel.stem)
            slug = vault_slug(safe_rel)
            category = sanitize_name(safe_rel.parts[0] if len(safe_rel.parts) > 1 else "", report) or "知识库"
            source = safe_rel.as_posix()
            target = staged / safe_rel
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(build_front_matter(title, slug, category, source, _file_date(path)) + scrubbed_body + "\n", encoding="utf-8")
            file_blockers, _ = scan_text(target, staged)
            if file_blockers:
                target.unlink()
                excluded_by_scan.extend(file_blockers)
                excluded += 1
                continue
            published += 1

        blockers, reviews = scan_public_tree(staged)
        write_manifest(staged, manifest_path, report, blockers, reviews, excluded_by_scan)
        if blockers:
            print(json.dumps({"blockers": blockers[:20]}, ensure_ascii=False, indent=2))
            raise SystemExit("public knowledge scan found blocking sensitive residuals; destination was not replaced")

        atomic_replace(staged, dest)
        print(f"published: {published}  excluded_sensitive_or_scan: {excluded}  empty_after_scrub: {empty}  skipped_private: {skipped_private}")
        print(f"manifest: {manifest_path}")
    finally:
        if temp_root.exists():
            shutil.rmtree(temp_root, ignore_errors=True)


def _file_date(path: Path) -> str:
    return datetime.fromtimestamp(path.stat().st_mtime).strftime("%Y-%m-%d")


if __name__ == "__main__":
    main()