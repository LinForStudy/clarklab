from pathlib import Path

from app.utils.markdown import parse_markdown_note


def test_parse_markdown_note_front_matter(tmp_path: Path) -> None:
    root = tmp_path
    notes = root / "notes"
    notes.mkdir()
    file_path = notes / "demo.md"
    file_path.write_text(
        """---
title: 测试笔记
slug: demo
category: 无人机
tags:
  - YOLO
  - AI识别
publishedAt: 2026-08-31
public: true
---

## 正文

这是正文。
""",
        encoding="utf-8",
    )

    parsed = parse_markdown_note(file_path, root)

    assert parsed.slug == "demo"
    assert parsed.title == "测试笔记"
    assert parsed.category == "无人机"
    assert parsed.tags == ["YOLO", "AI识别"]
    assert parsed.public is True
    assert parsed.source_path == "notes/demo.md"

def test_parse_markdown_note_inline_array_tags(tmp_path: Path) -> None:
    root = tmp_path
    notes = root / "notes"
    notes.mkdir()
    file_path = notes / "inline.md"
    file_path.write_text(
        """---
title: 行内标签
slug: inline
tags: ["AI识别", "无人机"]
origin: "技术判断"
status: "published"
---

正文。
""",
        encoding="utf-8",
    )

    parsed = parse_markdown_note(file_path, root)

    assert parsed.tags == ["AI识别", "无人机"]
    assert parsed.category == "技术判断"

def test_parse_front_matter_scalar_then_list_key(tmp_path: Path) -> None:
    root = tmp_path
    notes = root / "notes"
    notes.mkdir()
    file_path = notes / "mixed.md"
    file_path.write_text(
        """---
title: 混合写法
slug: mixed
tags: 无人机
  - AI识别
  - 图斑
---

正文。
""",
        encoding="utf-8",
    )

    parsed = parse_markdown_note(file_path, root)

    assert parsed.slug == "mixed"
    assert parsed.tags == ["AI识别", "图斑"]

def test_parse_front_matter_non_python_bracket_list(tmp_path: Path) -> None:
    root = tmp_path
    notes = root / "notes"
    notes.mkdir()
    file_path = notes / "bracket.md"
    file_path.write_text(
        """---
title: 方括号列表
slug: bracket
tags: [ 低空经济, AI识别, 图斑核查 ]
---

正文。
""",
        encoding="utf-8",
    )

    parsed = parse_markdown_note(file_path, root)

    assert parsed.tags == ["低空经济", "AI识别", "图斑核查"]
