"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { BezierCurve, CaretRight, Code, Compass, ListBullets, Rows, SealCheck } from "@phosphor-icons/react";
import { groups } from "@/lib/guide";
import type { Chapter } from "@/lib/content";

const stages = groups.filter(group => group.id !== "A");
const appendix = groups.find(group => group.id === "A")!;
const icons = [Compass, BezierCurve, Code, SealCheck];

function ChapterList({ items }: { items: Chapter[] }) {
  return (
    <div className="chapter-list">
      {/* 从带阶段锚点的目录打开静态正文，由浏览器完整恢复返回时的页面。 */}
      {items.map(chapter => (
        <a className="chapter-row" href={`/acdl/chapters/${chapter.id}/`} id={`chapter-${chapter.id}`} key={chapter.id}>
          <span className="chapter-index" aria-label={chapter.label}>{chapter.label.startsWith("附录") ? chapter.label.slice(-1) : chapter.id}</span>
          <span className="chapter-copy"><strong>{chapter.title}</strong><span>{chapter.summary}</span></span>
          <CaretRight size={18} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function ReadingGuide() {
  const [stage, setStage] = useState(stages[0]);
  const [all, setAll] = useState(false);

  // 兼容原先分享出去的章节锚点，即使目标章节不在默认分组中。
  useEffect(() => {
    function revealChapter() {
      const id = window.location.hash.slice(1);
      const group = stages.find(item => item.items.some(chapter => id === `chapter-${chapter.id}`));
      if (!group && id !== "handbook-list") return;
      if (group) setStage(group);
      setAll(!group);
      requestAnimationFrame(() => document.getElementById(group ? id : "chapters")?.scrollIntoView());
    }
    revealChapter();
    window.addEventListener("hashchange", revealChapter);
    return () => window.removeEventListener("hashchange", revealChapter);
  }, []);

  function showChapters(group: typeof stage, expand: boolean) {
    setStage(group);
    setAll(expand);
    window.history.replaceState(null, "", expand ? "#handbook-list" : `#chapter-${group.start}`);
    const list = document.getElementById("handbook-list");
    if (list && list.getBoundingClientRect().top > window.innerHeight - 150) {
      document.getElementById("chapters")?.scrollIntoView();
    }
  }

  function choose(event: MouseEvent<HTMLAnchorElement>, group: typeof stage) {
    if (event.metaKey || event.altKey || event.shiftKey || event.ctrlKey) return;
    event.preventDefault();
    showChapters(group, false);
  }

  return (
    <>
      <section id="chapters" className="reading-guide" aria-labelledby="guide-title">
        <div className="section-title">
          <h2 id="guide-title">阅读路线</h2>
          <button type="button" className="show-all" aria-controls="handbook-list" aria-pressed={all} onClick={() => showChapters(stage, !all)}>
            {all ? <Rows size={18} /> : <ListBullets size={18} />}{all ? "按阶段阅读" : "全部章节"}
          </button>
        </div>
        <nav className="stages" aria-label="按研发阶段选择章节">
          {stages.map((group, index) => {
            const Icon = icons[index];
            return (
              <a key={group.id} className="stage" href={`#chapter-${group.start}`} onClick={event => choose(event, group)}
                aria-current={!all && stage.id === group.id ? "step" : undefined} aria-controls={`stage-${group.id}`}>
                <span className="stage-icon"><Icon weight="duotone" size={27} aria-hidden="true" /></span>
                <span><strong>{group.title}</strong><small>第{Number(group.start)}–{Number(group.end)}章</small></span>
              </a>
            );
          })}
        </nav>
        <div id="handbook-list" aria-live="polite">
          {stages.map(group => (
            <section key={group.id} id={`stage-${group.id}`} className={all || stage.id === group.id ? "chapter-set" : "chapter-set inactive"}>
              <h3 className={all ? "stage-heading" : "sr-only"}>{group.title}</h3>
              <ChapterList items={group.items} />
            </section>
          ))}
        </div>
      </section>
      <section className="appendix" id="appendix" aria-labelledby="appendix-title">
        <h2 id="appendix-title">附录速查</h2>
        <ChapterList items={appendix.items} />
      </section>
    </>
  );
}
