# ClarkLab

Clark 的个人工具与独立游戏门户。项目采用 Next.js App Router、TypeScript 和 Tailwind CSS，生产环境导出为纯静态文件。

## 本地运行

```bash
npm install
npm run dev
```

访问 `http://localhost:3000`。

## 构建

```bash
npm run lint
npm run build
```

生产构建使用 Next.js standalone 输出。文章列表、文章详情和 sitemap 由 Next Node 服务动态渲染，运行时通过 `CLARKLAB_API_BASE_URL` 访问后端 Article API；工具、游戏、下载包和图片仍作为静态资源由 Nginx 直接分发。

## Ask ClarkLab 知识库

第一版按“Markdown 工作笔记作为原始知识源，PostgreSQL + pgvector 作为检索库，FastAPI 作为自有 Knowledge API”的方式实现。前端 Ask 面板只请求 `/api/knowledge/*`，模型 API Key 只放在服务器环境变量里。LLM 默认接 DeepSeek OpenAI-compatible Chat API；Embedding 默认接 SiliconFlow OpenAI-compatible Embeddings API，当前生产环境使用 `BAAI/bge-m3`。

本地后端初始化：

```bash
cd server
copy .env.example .env
pip install -r requirements.txt
alembic upgrade head
python scripts/sync_notes.py
python scripts/rebuild_index.py
uvicorn app.main:app --reload
```

### 导入 Obsidian 知识库（vault）

`content/knowledge/` 是「公开笔记 + Ask 索引」的**唯一同源**目录。当前只公开两类内容：根目录下已整理的精选笔记、`01-无人机知识库/**`；`README.md`、`欢迎.md`、公众号创作目录、具体项目资料目录默认不公开、不导入 RAG。

- 目录内容由 `server/scripts/sanitize_notes.py` 从原始库（默认 `C:\clark`）清洗生成：
  - 项目名/客户/地名/平台名 → 通用占位符（`某市项目甲`、`某采集平台` 等）；
  - 手机号/证件/银行卡/IP/坐标/密钥/token/本地路径 → 打码；
  - 个人姓名（`PERSON_NAMES`）→ `[姓名已隐藏]`；
  - 命中敏感规则（合同/招标/人力/实证/涉密等）或清洗后变空的整篇文件不产出；
  - 为每篇写入公开 front-matter（含 `slug`，与 RAG 的 `vault_slug` 一致）。
- `content/notes/` 的原精选笔记会在清洗后自动并入 `content/knowledge/` 根目录（保留原 slug 与 URL，RAG 路径级 slug 与公开一致）。
- `ArticleService.sync_vault()` 递归扫描 `content/knowledge/**/*.md`（容器 `VAULT_DIR=content/knowledge`）：
  - 用「相对路径」生成 slug，跨目录同名文件不会互相覆盖；
  - 目录作为分类（如 `01-无人机知识库`）；
  - 只导入根目录精选笔记和 `01-无人机知识库/**`；
  - 自动排除 `README.md`、`欢迎.md`、`.obsidian`、`.trash`、`.git`、`.trae`、`templates`、公众号创作目录、具体项目资料目录；
  - 会删除数据库里 `vault/` 前缀但已不在公开范围中的文章，保持公开页和 RAG 索引一致。
- **敏感过滤**：命中以下任一规则的 md **不会导入**（`sync_vault` 返回 `excluded` 计数，且旧记录会被清理）：
  - 所在目录名含 `合同/招标/采购/财务/薪酬/绩效/人事/人力`；
  - 文件名含 `合同/招标/中标/人力评估/密钥/口令/密码/凭证/身份证/银行卡/手机号/整改/企业注册/接口调用分析/配置说明/配置详解/详细配置/配置清单/问题反馈/问题汇总/问题清单/资产登记`；
  - 笔记 front-matter 带 `sensitive: true`、`privacy: private`，或 `密级: 涉密/机密/秘密`。
  - 规则集中在 `server/app/services/article_service.py` 的 `SENSITIVE_*_KEYWORDS`，可自行增删。
- 公开 `/notes` 列表与 Ask 索引同源于 `content/knowledge`；Ask 结果里引用都能跳转到对应的公开笔记页。

本地清洗并重建索引：

```bash
# 1) 从原始库生成公开脱敏目录（输出到 content/knowledge）
cd server
python scripts/sanitize_notes.py --source "C:\clark" --dest "../content/knowledge"

# 2) 同步 + 建索引（缺省 VAULT_DIR=content/knowledge）
python scripts/import_vault.py
python scripts/rebuild_index.py
```

`--source` 缺省为 `C:\clark`；`sync_directory`/`import_vault` 缺省扫 `content/knowledge`。跨目录同名文件用相对路径生成唯一 slug，保证公开页与 Ask 引用一致。

### 服务器运行手册

服务器（`root@122.51.44.31`，应用 `/clark`）已用 `configure-embedding.ps1` 配好 Embedding 与 DeepSeek。首次导入清洗库：

```bash
# 1) 把清洗后的公开知识库上传到服务器挂载目录
rsync -av 'C:\06code\vibecoding\clarklab\content\knowledge\' root@122.51.44.31:/clark/content/knowledge/

# 2) 全量同步（含删除已移除的文件；VAULT_DIR=content/knowledge）
cd /clark
docker compose run --rm api python scripts/import_vault.py

# 3) 生成向量索引
docker compose run --rm api python -m scripts.rebuild_index

# 4) 校验
curl -s http://127.0.0.1:8000/api/knowledge/status
```

之后 `content/knowledge` 变了，重跑步骤 2、3 即可。也可以在服务器上用带 `INTERNAL_API_TOKEN` 的内部端点免 SSH 刷新：

```bash
curl -s -X POST -H "Authorization: Bearer <INTERNAL_API_TOKEN>" \
  http://127.0.0.1:8000/api/internal/knowledge/vault-sync
curl -s -X POST -H "Authorization: Bearer <INTERNAL_API_TOKEN>" \
  http://127.0.0.1:8000/api/internal/knowledge/rebuild
```

Docker 方式：

```bash
copy server\.env.example server\.env
docker compose up -d postgres
docker compose run --rm api alembic upgrade head
docker compose run --rm api python scripts/sync_notes.py
docker compose run --rm api python scripts/rebuild_index.py
docker compose up -d api
```

生产环境由 Nginx 将 `/api/` 代理到 `127.0.0.1:8000`。PostgreSQL 当前按调试需要暴露公网 `54332 -> 5432`，调试完成后建议在云防火墙中收窄来源 IP 或关闭公网访问。

线上配置 Embedding 并重建索引：

```powershell
powershell -ExecutionPolicy Bypass -File deploy\configure-embedding.ps1 `
  -EmbeddingBaseUrl "https://api.siliconflow.cn/v1" `
  -EmbeddingApiKey "sk-..." `
  -EmbeddingModel "BAAI/bge-m3" `
  -EmbeddingDimension 1024
```

脚本会更新服务器 `/clark/.env` 中的 `EMBEDDING_*` 配置、重建 API 容器，并调用 `scripts/rebuild_index.py` 生成 pgvector 索引。`EMBEDDING_DIMENSION` 必须和模型实际输出维度一致；如果需要只更新配置、不立即重建索引，可加 `-SkipRebuild`。

## 服务器部署

1. 执行 `powershell -ExecutionPolicy Bypass -File deploy\deploy.ps1`。
2. 脚本会运行 `npm run lint`、`npm run build`，打包 `.next/standalone`、`.next/static` 和 `public/`。
3. Next Node 服务部署到 `/clark/web`，静态资源同步到 `/clark/nginx/html`。
4. Nginx 使用 `deploy/nginx.conf`：`/api/` 代理 FastAPI，`/_next/static` 和大资源直出，其余页面代理到 `127.0.0.1:3000`。
5. 服务器通过 Docker Compose 的 `web` 服务运行 Next standalone，挂载 `/clark/web`，容器内启动命令为 `node server.js`，`CLARKLAB_API_BASE_URL=http://api:8000/api`。
6. APK、Godot 安装包、视频和大型 H5 资源后续仍建议迁到对象存储/CDN；当前脚本先保持本机静态分发。

## 待补充资源

在 `data/site-config.ts` 和 `data/projects.ts` 中补充真实 GitHub、公众号、邮箱、在线体验、APK、二维码和下载地址。未配置链接时界面会明确显示“稍后补充”。

## 稳定运营命令

日常 Web 发布只更新 Next.js 运行包与对应 `/_next/static` 资源，不替换 FastAPI 源码、不执行数据库迁移，也不触碰公开知识库：

```powershell
powershell -ExecutionPolicy Bypass -File deploy\deploy.ps1
```

脚本会构建、检查、备份 PostgreSQL、上传带时间戳的版本、同步 Web 与静态资源、强制重建 `web` 容器，并验证主页、笔记、API、Ask 索引和实际引用的 Next 脚本。发布失败时自动恢复上一版 Web 与静态资源。只做本地构建验收可加 `-ValidateOnly`。

线上只读巡检：

```powershell
powershell -ExecutionPolicy Bypass -File deploy\check-production.ps1
```

它会分别报告容器状态、主页、笔记、项目 API、Ask 索引、Dashboard 登录保护、代表性静态游戏与 Next 静态资源；任何失败项都会以名称显示。

公开工作笔记更新先做脱敏，再明确确认发布：

```powershell
powershell -ExecutionPolicy Bypass -File deploy\publish-knowledge.ps1 `
  -Source "C:\clark" -ConfirmPublicContent
```

该命令不修改原始笔记库；它会生成 `content/knowledge`、备份数据库、替换服务器公开知识库、同步文章并重建向量索引。发布前必须人工检查本地 `content/knowledge` 的脱敏结果。

建议每周运行一次巡检并查看 Dashboard 的 7/30 天数据。每月先只读列出保留策略产生的候选项：

```powershell
powershell -ExecutionPolicy Bypass -File deploy\prune-production.ps1
```

确认候选项后再加 `-Apply`。默认保留 5 个 Web 版本与 12 个数据库备份，且只会处理名称格式受限制的 ClarkLab 发布目录和 SQL 备份。