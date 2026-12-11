from pathlib import Path

from app.services.article_service import (
    _top_category,
    is_sensitive_vault_file,
    vault_markdown_files,
    vault_slug,
)
from app.utils.markdown import parse_markdown_note


def test_vault_markdown_files_recurses_and_excludes_meta_dirs(tmp_path: Path) -> None:
    (tmp_path / "01-无人机知识库").mkdir()
    (tmp_path / "01-无人机知识库" / "AI识别").mkdir()
    (tmp_path / "01-无人机知识库" / "AI识别" / "目标定位.md").write_text("# 目标", encoding="utf-8")
    (tmp_path / ".obsidian").mkdir()
    (tmp_path / ".obsidian" / "app.json").write_text("{}", encoding="utf-8")
    (tmp_path / "01-无人机知识库" / ".trash").mkdir()
    (tmp_path / "01-无人机知识库" / ".trash" / "旧稿.md").write_text("# 旧", encoding="utf-8")
    (tmp_path / "01-无人机知识库" / "templates").mkdir()
    (tmp_path / "01-无人机知识库" / "templates" / "模板.md").write_text("# 模板", encoding="utf-8")
    (tmp_path / "ai-delivery-practice.md").write_text("# 正文", encoding="utf-8")

    names = [p.name for p in vault_markdown_files(tmp_path)]

    assert "目标定位.md" in names
    assert "ai-delivery-practice.md" in names
    assert "旧稿.md" not in names
    assert "模板.md" not in names
    assert "app.json" not in names


def test_vault_slug_uses_relative_path_so_duplicate_stems_do_not_collide() -> None:
    a = Path("01-无人机知识库/03-AI识别与图斑/高点视频AI识别技术方案.md")
    b = Path("孝感空间智管项目/01文档/高点视频AI识别技术方案.md")

    slug_a = vault_slug(a)
    slug_b = vault_slug(b)

    assert slug_a != slug_b
    assert "01-无人机知识库" in slug_a
    assert "高点视频ai识别技术方案" in slug_a
    assert "孝感空间智管项目" in slug_b


def test_vault_slug_handles_vault_root_files() -> None:
    assert vault_slug(Path("欢迎.md")) == "欢迎"


def test_top_category_uses_first_path_segment(tmp_path: Path) -> None:
    path = tmp_path / "03-公众号创作" / "文章" / "第五篇.md"
    path.parent.mkdir(parents=True)
    path.write_text("# x", encoding="utf-8")

    assert _top_category(path, tmp_path) == "03-公众号创作"


def _parsed(tmp_path: Path, rel: str, body: str = "# 正文") -> tuple:
    path = tmp_path / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(body, encoding="utf-8")
    return parse_markdown_note(path, tmp_path), path


def test_sensitive_by_directory_keyword(tmp_path: Path) -> None:
    parsed, path = _parsed(tmp_path, "12合同/招标文件--空间智管.md")
    assert is_sensitive_vault_file(parsed, path, tmp_path) is True


def test_sensitive_by_file_keyword(tmp_path: Path) -> None:
    parsed, path = _parsed(tmp_path, "01-知识库/06/无人机管理平台问题反馈清单.md")
    assert is_sensitive_vault_file(parsed, path, tmp_path) is True


def test_sensitive_by_remediation_keyword(tmp_path: Path) -> None:
    parsed, path = _parsed(tmp_path, "01文档/空间智管服务安全问题整改方案与计划.md")
    assert is_sensitive_vault_file(parsed, path, tmp_path) is True


def test_not_sensitive_by_default(tmp_path: Path) -> None:
    parsed, path = _parsed(tmp_path, "01-知识库/03/高点视频AI识别技术方案.md")
    assert is_sensitive_vault_file(parsed, path, tmp_path) is False


def test_sensitive_by_front_matter_flag(tmp_path: Path) -> None:
    parsed, path = _parsed(
        tmp_path,
        "01-知识库/03/某方案.md",
        body="---\nslug: s\nsensitive: true\n---\n# 正文\n",
    )
    assert parsed.sensitive is True
    assert is_sensitive_vault_file(parsed, path, tmp_path) is True


def test_sensitive_by_privacy_private(tmp_path: Path) -> None:
    parsed, path = _parsed(tmp_path, "01-知识库/03/内部文档.md", body="---\nprivacy: private\n---\n# x\n")
    assert parsed.sensitive is True
    assert is_sensitive_vault_file(parsed, path, tmp_path) is True