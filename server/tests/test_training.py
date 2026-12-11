import asyncio
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock

import pytest

from app.services.article_service import CATEGORY_NAME_MAP, is_public_vault_path, vault_markdown_files, vault_slug
from app.services.chunker import chunk_markdown
from app.services.knowledge_service import ADMISSIONS_PROMPT, KnowledgeService, is_admissions_question
from app.services.retrieval_service import RetrievedChunk, RetrievalService
from app.utils.markdown import parse_markdown_note

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "content/knowledge"
NOTE = PUBLIC / "02-招生项目/low-altitude-training.md"


@pytest.mark.parametrize("question", ["是否完全免费？", "是否保证就业？", "我是否符合条件？", "培训多久？", "980元包含什么？", "退费怎么处理？"])
def test_admissions_intent(question):
    assert is_admissions_question(question)


@pytest.mark.parametrize("question", ["怎么对齐照片与OSD？", "工具免费吗？", "游戏是否完全免费？", "GIS接口鉴权"])
def test_existing_technical_questions_are_unchanged(question):
    assert not is_admissions_question(question)


def test_public_training_note_and_reference_slug():
    parsed = parse_markdown_note(NOTE, PUBLIC)
    assert parsed.public and parsed.status == "published" and not parsed.sensitive
    assert parsed.category == "招生项目"
    assert parsed.slug == vault_slug(NOTE.relative_to(PUBLIC))
    assert NOTE in vault_markdown_files(PUBLIC)
    assert CATEGORY_NAME_MAP["02-招生项目"] == "招生项目"
    assert is_public_vault_path(Path("01-无人机知识库/基础.md"))
    assert not is_public_vault_path(Path("内部资料/原文.md"))
    assert not is_public_vault_path(Path("资料整理/原文.md"))
    assert "980 元" in parsed.content
    assert "200 元" not in parsed.content and "100 元/天" not in parsed.content
    assert "请咨询确认" in parsed.content
    assert "不作上述保证" in parsed.content
    assert "按班型和当期安排确定" in parsed.content
    assert chunk_markdown(parsed.content, parsed.title)


def test_training_retrieval_is_scoped_and_public_only():
    db = Mock()
    db.execute.return_value.all.return_value = []
    retrieval = RetrievalService(db)
    retrieval.search([0.0] * 1024, admissions=True)
    statement = db.execute.call_args.args[0]
    assert "source_path LIKE" in str(statement)
    assert "vault/02-招生项目/" in statement.compile().params.values()
    assert "is_public IS true" in str(statement)
    retrieval.search([0.0] * 1024)
    assert "source_path LIKE" not in str(db.execute.call_args.args[0])


def service_with(chunks):
    db = Mock()
    embeddings = SimpleNamespace(embed_text=AsyncMock(return_value=[0.0] * 1024))
    llm = SimpleNamespace(chat=AsyncMock(return_value={"answer": "请咨询确认。", "usage": {}}))
    service = KnowledgeService(db, embeddings, llm)
    service.retrieval.search = Mock(return_value=chunks)
    service._get_or_create_conversation = Mock(return_value=SimpleNamespace(id="conversation"))
    return service, llm


def test_missing_training_context_abstains_without_model_call():
    service, llm = service_with([])
    result = asyncio.run(service.ask("session", "是否完全免费？"))
    assert "咨询确认" in result["answer"]
    assert result["references"] == []
    llm.chat.assert_not_called()
    assert service.retrieval.search.call_args.kwargs == {"admissions": True}


@pytest.mark.parametrize("question", ["是否完全免费？", "是否保证就业？", "我是否符合条件？", "这个项目是什么？"])
def test_training_answers_include_guardrails_and_real_reference(question):
    note = parse_markdown_note(NOTE, PUBLIC)
    chunk = RetrievedChunk("chunk", "article", note.title, note.slug, "费用明细", note.content, .99, 1)
    service, llm = service_with([chunk])
    result = asyncio.run(service.ask("session", question))
    messages = llm.chat.call_args.args[0]
    assert ADMISSIONS_PROMPT in messages[0]["content"]
    assert note.content in messages[1]["content"]
    assert result["references"][0]["slug"] == note.slug
    assert "980" not in ADMISSIONS_PROMPT  # Amount is maintained only in the shared document.

def test_explicit_training_scope_handles_short_follow_up():
    service, llm = service_with([])
    result = asyncio.run(service.ask("session", "需要多久？", scope="admissions"))
    assert service.retrieval.search.call_args.kwargs == {"admissions": True}
    assert "咨询确认" in result["answer"]
    llm.chat.assert_not_called()


def test_ask_request_scope_is_optional_and_rejects_unknown_values():
    from app.schemas.knowledge import AskRequest
    from pydantic import ValidationError
    assert AskRequest(question="OSD").scope is None
    assert AskRequest(question="多久？", scope="admissions").scope == "admissions"
    with pytest.raises(ValidationError):
        AskRequest(question="多久？", scope="private")

@pytest.mark.parametrize("question", ["培训期间有工资吗？", "学完能拿两万吗？", "是否保证进入指定企业？"])
def test_salary_questions_keep_stage_and_source_constraints(question):
    note = parse_markdown_note(NOTE, PUBLIC)
    chunk = RetrievedChunk("salary", "article", note.title, note.slug, "职业方向", note.content, .99, 1)
    service, llm = service_with([chunk])
    result = asyncio.run(service.ask("session", question, scope="admissions"))
    prompt = llm.chat.call_args.args[0][0]["content"]
    assert "来源页码" in prompt
    assert "研学报酬不等于集中培训工资" in prompt
    assert "机长带班收入不等于零基础学员结业起薪" in prompt
    assert "资料所列参考，实际以岗位为准" in prompt
    assert result["references"][0]["slug"] == note.slug


def test_salary_cards_match_ppt_and_keep_units_and_order():
    note = parse_markdown_note(NOTE, PUBLIC)
    import re
    sections = dict(re.findall(r"(?ms)^## ([^\r\n]+)\r?\n(.*?)(?=^## |\Z)", note.content))
    assert list(sections).index("职业方向") < list(sections).index("费用明细")
    careers = re.findall(r"(?ms)^### ([^\r\n]+)\r?\n(.*?)(?=^### |\Z)", sections["职业方向"])
    assert len(careers) == 4
    for title, body in careers:
        assert "能力重点" in body
        assert "资料所列参考，实际以岗位为准" in body
        assert "PPT 第 17" in body
    for salary in ("6,000–10,000 元/月", "10–15 万元/年", "6,000–9,000 元/月", "6,000–12,000 元/月", "12,000–20,000 元/月", "5,000–12,000 元/月"):
        assert salary in sections["职业方向"]
    assert "4,000–6,000 元/月" in sections["培养过程"]
    assert "不是集中培训工资" in sections["培养过程"]
    assert "不代表培训后的必然结果" in sections["职业成长路径"]
    assert "不作为本项目当前实景" in sections["学习与生活环境"]