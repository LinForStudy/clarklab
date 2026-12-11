"use client";

import Link from "next/link";
import { ArrowRight, Loader2, Sparkles, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type AskReference = {
  articleId: string | null;
  title: string;
  slug: string;
  score: number;
};

type AskResponse = {
  answer: string;
  conversationId: string;
  messageId: string;
  references: AskReference[];
};

type ConversationHistoryResponse = {
  conversationId: string | null;
  updatedAt: string | null;
  messages: ChatMessage[];
  nextCursor: string | null;
};

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  references?: AskReference[];
};

type QuickQuestion = {
  label: string;
  question: string;
};

const QUICK_QUESTIONS: QuickQuestion[] = [
  { label: "YOLO漏检", question: "YOLO 为什么容易漏检小目标？" },
  { label: "OSD时间对齐", question: "无人机照片和 OSD 为什么要对时间？" },
  { label: "GIS目标定位", question: "GIS 目标定位到底要怎么算？" },
];

const FOLLOW_UPS = ["目标坐标到底怎么算？", "为什么需要相机内外参？", "DEM 在这里有什么作用？"];
const LEGACY_SESSION_KEY = "clarklab-ask-session-id";

type KnowledgeStatus = {
  articles: number;
  indexedArticles: number;
  chunks: number;
  llmProvider: string;
  llmModel: string;
  llmConfigured: boolean;
  embeddingProvider: string;
  embeddingModel: string;
  embeddingConfigured: boolean;
};

const newMessageId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `message-${Date.now()}-${Math.random().toString(16).slice(2)}`;

function normalizeHistoryMessages(messages: ChatMessage[]): ChatMessage[] {
  return messages.filter((message) => {
    return (message.role === "user" || message.role === "assistant") && typeof message.text === "string" && message.text.trim();
  });
}

function readApiError(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== "object") return fallback;
  const detail = (payload as { detail?: unknown }).detail;
  if (typeof detail === "string") return detail;
  if (detail && typeof detail === "object") {
    const message = (detail as { message?: unknown }).message;
    if (typeof message === "string") return message;
  }
  return fallback;
}

export function AskClarkLab({scope}:{scope?: "admissions"} = {}) {
  const admissions = scope === "admissions";
  const quickQuestions = admissions ? [
    {label: "职业与薪资", question: "有哪些职业方向？不同岗位的薪资区间如何理解？"},
    {label: "报名条件", question: "我符合报名条件吗？"},
    {label: "就业推荐", question: "是否保证就业或进入指定企业？"},
  ] : QUICK_QUESTIONS;
  const followUps = admissions ? ["集中培训需要多久？", "工具耗材费是多少？", "考试费用包含吗？"] : FOLLOW_UPS;
  const [draftQuestion, setDraftQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [error, setError] = useState("");
  const [historyError, setHistoryError] = useState("");
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [status, setStatus] = useState<KnowledgeStatus | null>(null);
  const [statusError, setStatusError] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [hasBootstrapped, setHasBootstrapped] = useState(false);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [clearConfirm, setClearConfirm] = useState(false);
  const [retryAfter, setRetryAfter] = useState(0);
  const [lastQuestion, setLastQuestion] = useState("");
  const [shouldFocusInput, setShouldFocusInput] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDrawerOpen || !shouldFocusInput) return;
    const id = window.setTimeout(() => {
      inputRef.current?.focus();
      setShouldFocusInput(false);
    }, 80);
    return () => window.clearTimeout(id);
  }, [isDrawerOpen, shouldFocusInput]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isDrawerOpen, loading, historyLoading]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsDrawerOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    if (retryAfter <= 0) return;
    const id = window.setInterval(() => setRetryAfter((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(id);
  }, [retryAfter]);

  async function ensureSession() {
    const legacySessionId = window.localStorage.getItem(LEGACY_SESSION_KEY);
    const response = await fetch("/api/knowledge/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      cache: "no-store",
      body: JSON.stringify({ legacySessionId }),
    });
    if (!response.ok) throw new Error("Ask 会话初始化失败。");
    if (legacySessionId) window.localStorage.removeItem(LEGACY_SESSION_KEY);
  }

  async function loadStatus() {
    const response = await fetch("/api/knowledge/status", { cache: "no-store" });
    if (!response.ok) throw new Error("Knowledge API 状态不可用。");
    const nextStatus = (await response.json()) as KnowledgeStatus;
    setStatus(nextStatus);
    setStatusError("");
    return nextStatus;
  }

  async function loadHistory(cursor?: string) {
    setHistoryLoading(true);
    try {
      const url = new URL("/api/knowledge/conversations/current", window.location.origin);
      if (cursor) url.searchParams.set("cursor", cursor);
      const response = await fetch(url, { credentials: "include", cache: "no-store" });
      if (!response.ok) throw new Error("聊天记录加载失败。");
      const data = (await response.json()) as ConversationHistoryResponse;
      const normalized = normalizeHistoryMessages(data.messages ?? []);
      setMessages((prev) => (cursor ? [...normalized, ...prev] : normalized));
      setNextCursor(data.nextCursor);
      setHistoryError("");
    } catch (err) {
      setHistoryError(err instanceof Error ? err.message : "聊天记录加载失败。");
    } finally {
      setHistoryLoading(false);
    }
  }

  async function bootstrapDrawer() {
    if (hasBootstrapped) return status;
    setHasBootstrapped(true);
    setHistoryLoading(true);
    try {
      await ensureSession();
      const [nextStatus] = await Promise.all([loadStatus(), loadHistory()]);
      return nextStatus;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Ask ClarkLab 暂时不可用。";
      setStatusError(message);
      setHistoryError(message);
      setHistoryLoading(false);
      return null;
    }
  }

  function openDrawer({ focus = true }: { focus?: boolean } = {}) {
    setIsDrawerOpen(true);
    setClearConfirm(false);
    void bootstrapDrawer();
    if (focus) setShouldFocusInput(true);
  }

  async function submitQuestion(rawQuestion?: string) {
    const trimmed = (rawQuestion ?? draftQuestion).trim();
    openDrawer({ focus: false });
    setDraftQuestion("");

    if (!trimmed) {
      setShouldFocusInput(true);
      return;
    }

    const readyStatus = hasBootstrapped ? status : await bootstrapDrawer();
    const readyToAsk = !!readyStatus?.llmConfigured && !!readyStatus?.embeddingConfigured && readyStatus.chunks > 0;

    if (loading || retryAfter > 0 || !readyToAsk) {
      setError(statusError || (retryAfter > 0 ? `提问太频繁，请 ${retryAfter} 秒后再试。` : "知识库正在准备中，请稍后再试。"));
      setShouldFocusInput(true);
      return;
    }

    setLoading(true);
    setError("");
    setLastQuestion(trimmed);
    setMessages((prev) => [...prev, { id: newMessageId(), role: "user", text: trimmed }]);

    try {
      const response = await fetch("/api/knowledge/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ question: trimmed, ...(scope ? {scope} : {}) }),
      });

      if (!response.ok) {
        const retry = Number(response.headers.get("Retry-After") || "0");
        if (response.status === 429 && Number.isFinite(retry)) setRetryAfter(Math.max(1, retry));
        const payload = await response.json().catch(() => null);
        throw new Error(readApiError(payload, response.status === 404 ? "Knowledge API 尚未接入当前站点。" : "Ask ClarkLab 暂时不可用。"));
      }

      const payload = (await response.json()) as AskResponse;
      setMessages((prev) => [
        ...prev,
        {
          id: payload.messageId || newMessageId(),
          role: "assistant",
          text: payload.answer,
          references: payload.references.slice(0, 3),
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ask ClarkLab 暂时不可用。");
    } finally {
      setLoading(false);
      setShouldFocusInput(true);
    }
  }

  async function clearHistory() {
    if (!clearConfirm) {
      setClearConfirm(true);
      return;
    }
    setHistoryLoading(true);
    try {
      const response = await fetch("/api/knowledge/conversations/current", { method: "DELETE", credentials: "include" });
      if (!response.ok) throw new Error("清空失败，请稍后再试。");
      setMessages([]);
      setNextCursor(null);
      setClearConfirm(false);
      setHistoryError("");
    } catch (err) {
      setHistoryError(err instanceof Error ? err.message : "清空失败，请稍后再试。");
    } finally {
      setHistoryLoading(false);
    }
  }

  function submitDraft() {
    void submitQuestion(draftQuestion);
  }

  function askQuick(question: string) {
    void submitQuestion(question);
  }

  return (
    <>
      {!isDrawerOpen && (
        <button type="button" className="ask-clarklab-fab" onClick={() => openDrawer()}>
          <Sparkles size={17} />
          Ask ClarkLab
        </button>
      )}

      <aside className={`ask-drawer${isDrawerOpen ? " open" : ""}`} aria-hidden={!isDrawerOpen} aria-label="Ask ClarkLab 聊天抽屉">
        <div className="ask-drawer__header">
          <div>
            <span>
              <Sparkles size={16} />
              Ask ClarkLab
            </span>
            <p>{admissions ? "基于招生项目公开说明回答" : "基于我的工作笔记回答"}</p>
            <small>{admissions ? "未确认的报名条件、费用和安排，请咨询项目方。聊天会长期保留，可随时清空。" : status ? `${status.indexedArticles} 篇工作笔记已索引。聊天会长期保留，可随时清空。` : statusError || "打开后检查知识库状态"}</small>
          </div>
          <button type="button" onClick={() => setIsDrawerOpen(false)} aria-label="关闭 Ask ClarkLab">
            <X size={20} />
          </button>
        </div>

        <div className="ask-drawer__messages" ref={messagesRef}>
          {nextCursor && (
            <button type="button" className="ask-drawer__load-more" onClick={() => void loadHistory(nextCursor)} disabled={historyLoading}>
              {historyLoading ? "加载中..." : "加载更早记录"}
            </button>
          )}

          {historyLoading && messages.length === 0 && (
            <div className="ask-message ask-message--assistant ask-message--loading">
              <Loader2 className="ask-clarklab__spin" size={17} />
              <span>正在读取聊天记录...</span>
            </div>
          )}

          {!historyLoading && messages.length === 0 && (
            <div className="ask-drawer__empty">
              <Sparkles size={22} />
              <p>{admissions ? "可以询问培养流程、费用和报名条件。回答依据公开说明，具体安排请咨询确认。请不要输入手机号、身份证等个人资料。" : "问一个和无人机、GIS、AI 或项目经验有关的问题，我会优先从工作笔记里找依据。请不要输入密码、密钥、手机号等敏感信息。"}</p>
              <div className="ask-drawer__quick" aria-label="快捷问题">
                {quickQuestions.map((item) => (
                  <button type="button" key={item.label} onClick={() => askQuick(item.question)}>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message) => (
            <article className={`ask-message ask-message--${message.role}`} key={message.id}>
              <p>{message.text}</p>
              {message.role === "assistant" && message.references?.length ? (
                <div className="ask-sources">
                  <h3>参考来源 {message.references.length}</h3>
                  <div className="ask-sources__list">
                    {message.references.map((item, index) => (
                      <Link href={`/notes/${item.slug}/`} className="ask-source-card" key={`${message.id}-${item.articleId ?? "snapshot"}-${item.slug}`}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <strong>{item.title}</strong>
                        <small>{item.slug.startsWith("02-招生项目-") ? "招生项目说明" : "工作笔记"}</small>
                        <em>相关度 {item.score.toFixed(2)}</em>
                        <b>
                          查看原文
                          <ArrowRight size={13} />
                        </b>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
              {message.role === "assistant" && (
                <div className="ask-followups">
                  <span>你还可以继续问</span>
                  {followUps.map((item) => (
                    <button type="button" key={item} onClick={() => askQuick(item)}>
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </article>
          ))}

          {loading && (
            <div className="ask-message ask-message--assistant ask-message--loading">
              <Loader2 className="ask-clarklab__spin" size={17} />
              <span>{admissions ? "正在从招生说明里找答案..." : "正在从工作笔记里找答案..."}</span>
            </div>
          )}

          {historyError && <p className="ask-drawer__error">{historyError}</p>}
          {error && (
            <p className="ask-drawer__error">
              {error}
              {lastQuestion && !loading ? (
                <button type="button" onClick={() => void submitQuestion(lastQuestion)} disabled={retryAfter > 0}>
                  {retryAfter > 0 ? `${retryAfter} 秒后重试` : "重试"}
                </button>
              ) : null}
            </p>
          )}
        </div>

        <div className="ask-drawer__composer">
          <p className="ask-drawer__notice">聊天会长期保存到当前匿名会话，请避免输入敏感信息。</p>
          <input
            ref={inputRef}
            type="text"
            value={draftQuestion}
            onChange={(event) => setDraftQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.nativeEvent.isComposing) submitDraft();
            }}
            maxLength={500}
            placeholder={retryAfter > 0 ? `${retryAfter} 秒后可继续提问` : "继续提问..."}
            aria-label={admissions ? "继续向招生项目提问" : "继续向 ClarkLab 工作笔记提问"}
          />
          <button type="button" onClick={submitDraft} disabled={!draftQuestion.trim() || loading || retryAfter > 0} aria-label="发送问题">
            {loading ? <Loader2 className="ask-clarklab__spin" size={17} /> : <ArrowRight size={17} />}
          </button>
          <button type="button" className="ask-drawer__clear" onClick={() => void clearHistory()} disabled={historyLoading || messages.length === 0} aria-label="清空当前聊天记录">
            <Trash2 size={16} />
            {clearConfirm ? "确认清空" : "清空"}
          </button>
        </div>
      </aside>
    </>
  );
}