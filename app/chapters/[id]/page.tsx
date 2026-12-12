import type { Metadata } from "next";
import Link from "next/link";
import { ArrowsHorizontal } from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { SiteHeader } from "@/components/SiteHeader";
import { ChapterNavigation } from "@/components/ChapterNavigation";
import { ReadingProgress } from "@/components/ReadingProgress";
import { headingId } from "@/lib/search";
import { chapters, findChapter } from "@/lib/content";
import { getMarkdownHeadings, readChapter } from "@/lib/server-content";

type PageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() { return chapters.map(({ id }) => ({ id })); }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const chapter = findChapter((await params).id);
  return chapter ? {
    title: chapter.title,
    description: chapter.summary,
    openGraph: { title: `${chapter.title}｜ACDL`, description: chapter.summary, images: [] },
    twitter: { title: `${chapter.title}｜ACDL`, description: chapter.summary, images: [] },
  } : {};
}

export default async function ChapterPage({ params }: PageProps) {
  const chapter = findChapter((await params).id);
  if (!chapter) notFound();
  const markdown = readChapter(chapter.file);
  const current = chapters.findIndex((item) => item.id === chapter.id);
  const previous = chapters[current - 1];
  const next = chapters[current + 1];
  const toc = getMarkdownHeadings(markdown).filter(({ level }) => level === 2).map(({ title }) => ({ title, id: headingId(title) }));

  return (
    <div className="reader-shell">
      <ReadingProgress />
      <SiteHeader reader />
      <div className="reader-layout site-container">
        <ChapterNavigation currentId={chapter.id} toc={toc} />
        <main className="reader-main" id="main-content">
          <div className="chapter-topline"><div className="chapter-kicker"><Link href="/#chapters">手册目录</Link><span>/</span>{chapter.label}</div><span className="chapter-position">{chapter.id} / {chapters.length}</span></div>
          <h1 className="chapter-title">{chapter.title}</h1>
          <p className="chapter-summary">{chapter.summary}</p>
          <article className="markdown-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
              h1: () => null,
              table: ({ children }) => (
                <figure className="article-table">
                  <figcaption><ArrowsHorizontal size={16} />左右滑动查看完整表格</figcaption>
                  <div className="table-wrap"><table>{children}</table></div>
                </figure>
              ),
              h2: ({ children }) => <h2 id={headingId(String(children))}>{children}</h2>,
              h3: ({ children }) => <h3 id={headingId(String(children))}>{children}</h3>,
              a: ({ href, children }) => href?.startsWith("/chapters/") ? <Link href={href}>{children}</Link> : <span>{children}</span>,
            }}>{markdown}</ReactMarkdown>
          </article>
          <nav className="page-nav" aria-label="前后章节">
            {previous ? <Link href={`/chapters/${previous.id}`}><span>上一篇</span><strong>{previous.title}</strong></Link> : <span />}
            {next ? <Link href={`/chapters/${next.id}`} className="next"><span>下一篇</span><strong>{next.title}</strong></Link> : <Link href="/" className="next"><span>阅读完成</span><strong>返回首页</strong></Link>}
          </nav>
        </main>
      </div>
    </div>
  );
}
