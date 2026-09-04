from urllib.parse import quote

from app.api.articles import _decode_slug


def test_decode_slug_accepts_plain_encoded_and_double_encoded_values() -> None:
    slug = "01-无人机知识库-03-ai识别与图斑-模型配置与标签一致性-说明文档"
    encoded = quote(slug)
    double_encoded = quote(encoded)

    assert _decode_slug(slug) == slug
    assert _decode_slug(encoded) == slug
    assert _decode_slug(double_encoded) == slug