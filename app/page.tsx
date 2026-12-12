import { ArrowRight, BookOpenText, Plus, Sparkle } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { ResumeReading } from "@/components/ResumeReading";
import { ReadingGuide } from "@/components/ReadingGuide";
import { findChapter } from "@/lib/content";
import { tasks } from "@/lib/guide";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner site-container">
            <div className="hero-text">
              <p className="eyebrow"><Sparkle size={17} weight="fill" />开源研发手册<span>12章正文 · 3篇附录</span></p>
              <h1 id="hero-title">和<span lang="en">Agent</span>一起<br /><span className="headline-accent">从需求到交付</span></h1>
              <p className="intro">ACDL是一套人与AI协作的软件研发方法。<br />你决定目标与边界，Agent负责实现和验证。</p>
              <div className="hero-actions">
                <ResumeReading />
                <Link className="secondary" href="/chapters/04"><BookOpenText size={20} />看完整案例</Link>
              </div>
            </div>
            <Image className="hero-art" src="/acdl/loop.webp" alt="" width={1536} height={1024} unoptimized preload />
          </div>
        </section>
        <div className="site-container handbook">
          <ReadingGuide />
          <section className="tasks" id="tasks" aria-labelledby="tasks-title">
            <div>
              <h2 id="tasks-title">按任务查阅</h2>
              <Link href="/chapters/12">查看流程选择指南<ArrowRight size={16} /></Link>
            </div>
            <div>
              {tasks.map(task => {
                const chapter = findChapter(task.chapter)!;
                return (
                  <details key={task.chapter} name="task">
                    <summary>{task.title}<Plus size={21} /></summary>
                    <p>{task.detail}</p>
                    <Link href={`/chapters/${chapter.id}#${task.section}`}>{chapter.label} · {chapter.title}<ArrowRight size={16} /></Link>
                  </details>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
