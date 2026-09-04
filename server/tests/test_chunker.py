from app.services.chunker import chunk_markdown


def test_chunk_markdown_keeps_heading_path() -> None:
    chunks = chunk_markdown("# Root\n\n## 飞行高度\n\n高度会影响小目标像素。\n\n### 误差来源\n\n云台角度也会影响投影。", "无人机笔记")

    assert len(chunks) == 2
    assert chunks[0].heading_path == "Root > 飞行高度"
    assert chunks[1].heading_path == "Root > 飞行高度 > 误差来源"
    assert "无人机笔记" in chunks[0].content


def test_chunk_markdown_splits_long_section_without_losing_overlap() -> None:
    content = "## 长段落\n\n" + "\n\n".join([f"段落{i} " + "内容" * 180 for i in range(4)])
    chunks = chunk_markdown(content, "测试", max_chars=500, overlap_chars=20)

    assert len(chunks) > 1
    assert all(chunk.heading_path == "长段落" for chunk in chunks)
    assert all(chunk.content_hash for chunk in chunks)

