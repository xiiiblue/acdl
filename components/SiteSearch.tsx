"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { ArrowRight, MagnifyingGlass, X } from "@phosphor-icons/react";
import { chapters } from "@/lib/content";
import type { SearchEntry } from "@/lib/search";

function search(entries: SearchEntry[], query: string) {
  const term = query.trim().toLowerCase();
  return chapters.flatMap(chapter => {
    const { id, title, label, summary } = chapter;
    const href = `/chapters/${id}`;
    if (!term) return ["01", "04", "08", "12", "13"].includes(id) ? [{ title, label, href, detail: summary }] : [];
    if ([id, title, label, summary].some(value => value.toLowerCase().includes(term))) {
      return [{ title, label, href, detail: summary }];
    }
    const sections = entries.find(entry => entry.chapter === id)?.sections ?? [];
    const section = sections.find(item => item.heading.toLowerCase().includes(term))
      ?? sections.find(item => item.body.toLowerCase().includes(term));
    if (!section) return [];
    const index = section.body.toLowerCase().indexOf(term);
    const start = Math.max(0, index - 18);
    const snippet = (start ? "…" : "") + section.body.slice(start, start + 56) + (section.body.length > start + 56 ? "…" : "");
    return [{
      title, label, href: section.id ? href + "#" + section.id : href,
      detail: section.heading.toLowerCase().includes(term) ? section.heading : snippet,
    }];
  });
}

function highlight(text: string, query: string) {
  const term = query.trim().toLowerCase();
  const index = text.toLowerCase().indexOf(term);
  if (!term || index < 0) return text;
  const end = index + term.length;
  return <>{text.slice(0, index)}<mark>{text.slice(index, end)}</mark>{text.slice(end)}</>;
}

const subscribePlatform = () => () => {};
const shortcutLabel = () => /Mac|iPad|iPhone/.test(navigator.platform) ? "⌘ K" : "Ctrl K";

export function SiteSearch() {
  const shortcutHint = useSyncExternalStore(subscribePlatform, shortcutLabel, () => "⌘ K");
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<SearchEntry[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  const results = search(entries, query);

  async function loadIndex() {
    if (status === "loading" || status === "ready") return;
    setStatus("loading");
    try {
      const response = await fetch("/acdl/search.json");
      if (!response.ok) throw new Error();
      setEntries(await response.json());
      setStatus("ready");
    } catch {
      setStatus("failed");
    }
  }

  useEffect(() => {
    function shortcut(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else trigger.current?.click();
      }
    }
    const panel = dialog.current;
    function dismiss(event: MouseEvent) {
      if (event.target === panel) panel?.close();
    }
    panel?.addEventListener("click", dismiss);
    document.addEventListener("keydown", shortcut);
    return () => {
      panel?.removeEventListener("click", dismiss);
      document.removeEventListener("keydown", shortcut);
    };
  }, []);

  function show() {
    setQuery("");
    dialog.current?.querySelector(".results")?.scrollTo(0, 0);
    dialog.current?.showModal();
    input.current?.focus();
    void loadIndex();
  }

  function handleKey(event: KeyboardEvent) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.current?.close();
      return;
    }
    const links = Array.from(dialog.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
    if (event.key === "Enter" && event.target === input.current) {
      links[0]?.click();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const current = links.findIndex(link => link === event.target);
      const next = event.key === "ArrowDown" ? current + 1 : current === -1 ? links.length - 1 : current - 1;
      (links[next] ?? input.current)?.focus();
    }
  }

  return (
    <>
      <button type="button" ref={trigger} id="search-toggle" onClick={show} aria-label="搜索手册" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k">
        <MagnifyingGlass size={18} /><span>搜索手册</span><kbd>{shortcutHint}</kbd>
      </button>
      <dialog aria-label="搜索手册" ref={dialog} className="search-panel">
        <div className="search-inner">
          <div className="search-field">
            <MagnifyingGlass size={22} />
            <input type="search" onKeyDown={handleKey} ref={input} aria-label="搜索章节和正文" value={query} onChange={event => {
              setQuery(event.target.value);
              dialog.current?.querySelector(".results")?.scrollTo(0, 0);
            }} placeholder="搜索章节、术语或正文…" autoComplete="off" />
            <button type="button" className="icon-button" aria-label="关闭搜索" onClick={() => dialog.current?.close()}><X size={20} /></button>
          </div>
          <div className="results">
            {status === "failed" && <p>全文索引加载失败，仍可查章节。<button type="button" onClick={loadIndex}>重试</button></p>}
            <p role="status">{!query.trim() ? "推荐阅读" : status === "loading" ? "正在搜索…" : results.length ? `找到${results.length}篇` : "没有找到匹配内容，试试更短的关键词。"}</p>
            {results.map(item => (
              <Link prefetch={false} onKeyDown={handleKey} key={item.href} href={item.href} onClick={() => dialog.current?.close()}>
                <div>
                  <span>{item.label}</span><strong>{highlight(item.title, query)}</strong>
                  <p>{highlight(item.detail, query)}</p>
                </div>
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
