# 工作笔记发布检查清单

> 私有沉淀层。每篇草稿从 `content/notes-drafts/` 移动到 `content/notes/` 前，先过这一页。

## 1. 文章定位

- 这篇写的是一个我自己想明白的项目判断，不是资料搬运。
- 文章能说清它来自哪类工作场景，但不暴露具体客户和项目。
- 标题能让读者知道要解决的具体误区或问题。
- 正文格式按文章自己的材料来，不强行套固定模板。

## 2. 公开风险

公开前全文搜索这些内容：

- 客户名、项目名、区县街道、具体业务部门。
- 内网地址、真实接口地址、MQTT topic、token、账号、密码、服务器、数据库连接信息。
- 设备 SN、任务 ID、航线 ID、文件原名、现场坐标。
- 安全漏洞路径、攻击步骤、真实系统弱点。

可以保留通用技术词，例如 `EXIF`、`XMP`、`OSD`、`MQTT`、`PTS`、`DEM`、`payload_index`、`horizontalAbs`、`verticalAbs`、`zoomValue`、`taskId`、`missionId`、`safeRoute`。

## 3. 记忆恢复

frontmatter 至少检查这些字段：

```yaml
title: ""
summary: ""
tags: []
publishedAt: ""
updatedAt: ""
readingMinutes: 8
author: "Clark"
origin: "项目复盘 | 工具经验 | 技术判断 | 现场记录"
projectArea: "无人机 | GIS | AI识别 | 高点视频 | 图斑核查 | 正射成果 | 项目交付"
sourceType: "知识库归纳 | 项目文档提炼 | 公众号转写 | AI开发复盘"
series: ""
memoryKeys: []
sourceRefs: []
status: "published"
related: []
seoDescription: ""
```

检查点：

- `series` 能把文章放到一个轻量阅读路径里。
- `memoryKeys` 写以后能搜回上下文的词。
- `sourceRefs` 只写脱敏来源标题，不写本地敏感路径。
- `related` 不要超过 3 篇，优先放真正有上下文关系的文章。

## 4. 阅读质量

- 开头尽快进入事情或判断，不先摆概念定义。
- 每一节都增加新信息，不重复解释同一句话。
- 技术词出现时，要说明它解决什么问题。
- 表格只在能减少解释成本时使用。
- 结尾停在可复用判断上，不强行升华。

## 5. 发布动作

1. 把草稿从 `content/notes-drafts/` 移动到 `content/notes/`。
2. 把 `status` 改成 `published`。
3. 更新 `content/note-sources/uav-article-backlog.md` 的状态和路径。
4. 运行 `npm run lint`。
5. 运行 `npm run build`。
6. 确认 `out/sitemap.xml` 包含新文章，不包含 draft。
7. 上传 `out` 到线上。
8. 服务器侧检查文章 HTML、sitemap 和 HTTP 状态。

## 6. 不急着发布的情况

- 文章主要是项目需求摘抄。
- 里面还有客户、现场、接口、设备或安全细节。
- 主题和已发布文章高度重复，但没有新的判断角度。
- 读完只知道资料里有什么，不知道我为什么这样判断。