import { ArrowDown, ArrowRight, ArrowUpRight, BookOpenText, Plus } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { ResumeReading } from "@/components/ResumeReading";
import { findChapter } from "@/lib/content";
import { groups, tasks } from "@/lib/guide";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="site-container">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-text">
            <p className="eyebrow">Agent Collaborative Development Lifecycle</p>
            <h1 id="hero-title">和<span lang="en">Agent</span>一起，<br />从需求到交付<span className="period">。</span></h1>
            <p className="intro">ACDL是一套开源的Agent协同研发方法。你定目标和边界，AI助手负责实现和验证。换人接手时，每个决定都有据可查。</p>
            <div className="hero-actions">
              <Link className="primary" href="/chapters/01">开始阅读<ArrowRight size={19} weight="bold" /></Link>
              <Link className="secondary" href="/chapters/04"><BookOpenText size={20} />看完整案例</Link>
            </div>
          </div>
          <figure className="hero-art">
            <Image className="print-art" src="/acdl/hand-off.webp" alt="人手把橙色方块交给机械手" width={1536} height={1024} unoptimized preload />
            <figcaption>
              <span className="director">Director</span>
              <span className="agent">Agent</span>
            </figcaption>
          </figure>
        </section>

        <section className="roadmap" aria-labelledby="roadmap-title">
          <div className="section-title">
            <h2 id="roadmap-title">阅读路线</h2>
            <a href="#chapters">全部章节<ArrowDown size={15} /></a>
          </div>
          <div className="stages">
            {groups.slice(0, 4).map(group => (
              <a key={group.id} href={`#chapter-${group.start}`} className="stage">
                <span className="stage-graphic print-art" aria-hidden="true" />
                <span className="stage-info">
                  <span className="stage-number">{group.id}</span>
                  <strong>{group.title}</strong>
                  <span>{group.detail}</span>
                </span>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </section>

        <section className="guide-block" id="chapters" aria-labelledby="guide-title">
          <div className="section-title">
            <h2 id="guide-title">手册目录</h2>
            <ResumeReading />
          </div>
          {groups.map(group => (
            <section key={group.start} className="group" id={group.id === "A" ? "appendix" : undefined}>
              <h3><span>{group.id === "A" ? "A–C" : group.id}</span>{group.title}</h3>
              <div className="chapter-list">
                {group.items.map(chapter => (
                  <Link prefetch={false} className="chapter-row" href={`/chapters/${chapter.id}`} id={`chapter-${chapter.id}`} key={chapter.id}>
                    <span>{chapter.label}</span>
                    <strong>{chapter.title}</strong>
                    <span>{chapter.summary}</span>
                    <ArrowRight size={17} />
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </section>

        <section className="tasks" id="tasks" aria-labelledby="tasks-title">
          <div>
            <h2 id="tasks-title">按任务查阅</h2>
            <Link href="/chapters/12">查看流程选择指南<ArrowRight size={16} /></Link>
          </div>
          <div>
            {tasks.map(task => (
              <details key={task.chapter} name="task">
                <summary>{task.title}<Plus size={21} /></summary>
                <p>{task.detail}</p>
                <Link href={`/chapters/${task.chapter}#${task.section}`}>{findChapter(task.chapter)?.label} · {findChapter(task.chapter)?.title}<ArrowRight size={16} /></Link>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
