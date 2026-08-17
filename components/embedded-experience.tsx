"use client";

import { useEffect, useRef, useState } from "react";

type LoadingMessage = {
  source: "clarklab-loading";
  type: "loading" | "ready" | "error";
  progress?: number;
  label?: string;
};

export function EmbeddedExperience({ src, title }: { src: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const fallbackTimer = useRef<number | undefined>(undefined);
  const protocolSeen = useRef(false);
  const [key, setKey] = useState(0);
  const [progress, setProgress] = useState(5);
  const [label, setLabel] = useState("正在连接体验…");
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const receive = (event: MessageEvent<LoadingMessage>) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      const message = event.data;
      if (!message || message.source !== "clarklab-loading") return;
      protocolSeen.current = true;
      window.clearTimeout(fallbackTimer.current);
      if (message.type === "error") { setFailed(true); setLabel(message.label || "加载失败，请重试"); return; }
      if (message.type === "ready") { setProgress(100); setLabel(message.label || "准备完成"); window.setTimeout(() => setVisible(false), 180); return; }
      setProgress(value => Math.max(value, Math.min(95, Math.max(0, message.progress ?? value))));
      if (message.label) setLabel(message.label);
    };
    window.addEventListener("message", receive);
    return () => { window.removeEventListener("message", receive); window.clearTimeout(fallbackTimer.current); };
  }, [key]);

  useEffect(() => {
    let timer = 0;
    let attempts = 0;
    const finishLegacyLoad = () => {
      setProgress(value => Math.max(value, 20));
      setLabel("正在启动应用…");
      fallbackTimer.current = window.setTimeout(() => {
        setProgress(100);
        setLabel("准备完成");
        window.setTimeout(() => setVisible(false), 180);
      }, 900);
    };
    const check = () => {
      if (protocolSeen.current) return;
      try {
        if (frame.current?.contentDocument?.readyState === "complete" || attempts >= 12) { finishLegacyLoad(); return; }
      } catch { if (attempts >= 12) { finishLegacyLoad(); return; } }
      attempts += 1;
      timer = window.setTimeout(check, 250);
    };
    timer = window.setTimeout(check, 0);
    return () => window.clearTimeout(timer);
  }, [key]);
  const retry = () => { protocolSeen.current = false; setKey(value => value + 1); setProgress(5); setLabel("正在重新加载…"); setFailed(false); setVisible(true); };
  return <div className="game-frame-device embedded-experience">
    <iframe key={key} ref={frame} src={src} title={title} allow="fullscreen" onLoad={() => { if (visible) { setProgress(value => Math.max(value, 20)); setLabel("正在启动应用…"); fallbackTimer.current = window.setTimeout(() => { setProgress(100); setLabel("准备完成"); window.setTimeout(() => setVisible(false), 180); }, 1800); } }} />
    {visible && <div className="experience-loader" role="status" aria-live="polite">
      <div className="experience-loader__card">
        <span className="experience-loader__spinner" aria-hidden="true" />
        <strong>{failed ? "暂时无法加载" : "正在加载"}</strong>
        <p>{label}</p>
        {!failed && <div className="experience-loader__track"><i style={{ width: `${progress}%` }} /></div>}
        {!failed && <small>{progress}%</small>}
        {failed && <button className="secondary small" type="button" onClick={retry}>重新加载</button>}
      </div>
    </div>}
  </div>;
}