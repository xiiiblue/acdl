import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chapters, headingId } from './chapters.mjs';

export * from './chapters.mjs';

const contentDirectory = join(process.cwd(), 'content');

export function normalizeMarkdown(source) {
  let markdown = source.replace(/^> (文档状态|上一篇|下一篇)：.*\n(?:>\s*\n)?/gm, '');
  markdown = markdown.replace(/\[([^\]]+)\]\(([^)]+\.md(?:#[^)]+)?)\)/g, (match, label, target) => {
    const [pathPart, hashPart] = target.split('#');
    const file = decodeURIComponent(pathPart.split('/').pop() ?? '');
    const chapter = chapters.find((item) => item.file === file);
    if (!chapter) return `**${label}**`;
    const anchor = hashPart ? `#${headingId(decodeURIComponent(hashPart))}` : '';
    return `[${label}](/acdl/chapters/${chapter.id}/${anchor})`;
  });
  return markdown;
}

export function readChapter(file) {
  if (!chapters.some((chapter) => chapter.file === file)) {
    throw new Error(`Unknown chapter: ${file}`);
  }
  const source = readFileSync(join(contentDirectory, file), 'utf8');
  return normalizeMarkdown(source);
}

export function getMarkdownHeadings(markdown) {
  let fence;
  return markdown.split('\n').flatMap((line, index) => {
    const delimiter = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (delimiter && delimiter[1][0] === fence.marker && delimiter[1].length >= fence.length && !delimiter[2].trim()) {
        fence = undefined;
      }
      return [];
    }
    if (delimiter) {
      fence = { marker: delimiter[1][0], length: delimiter[1].length };
      return [];
    }
    const heading = line.match(/^ {0,3}(#{2,3})\s+(.+)$/);
    return heading ? [{ level: heading[1].length, title: heading[2].replace(/[`*_]/g, ''), index }] : [];
  });
}

export function getSearchIndex() {
  return chapters.map((chapter) => {
    const markdown = readChapter(chapter.file);
    const lines = markdown.split('\n');
    const headings = [{ title: '', index: 0 }, ...getMarkdownHeadings(markdown)];
    const sections = headings.map(({ title, index }, i) => {
      const body = lines
        .slice(index + 1, headings[i + 1]?.index)
        .join(' ')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/[`*|]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      return { id: headingId(title), heading: title, body };
    });
    return { chapter: chapter.id, sections };
  });
}

const arrowsHorizontalSvg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8l-4 4l4 4"/><path d="M17 8l4 4l-4 4"/><path d="M3 12l18 0"/></svg>';

function decodeHtmlEntities(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

export function transformChapterHtml(rawHtml) {
  // 暂存 <pre>...</pre> 避免误伤代码示例中的标签或标题
  const preBlocks = [];
  let html = rawHtml.replace(/<pre\b[\s\S]*?<\/pre>/gi, (match) => {
    const key = `__ACDL_PRE_${preBlocks.length}__`;
    preBlocks.push(match);
    return key;
  });

  // 移除正文内首级标题（页面头部已渲染 chapter.title）及内部元信息引用块
  html = html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>\s*/gi, '');
  html = html.replace(/<blockquote>\s*<p>(?:文档状态|上一篇|下一篇)：[\s\S]*?<\/blockquote>\s*/gi, '');

  // 为 h2 / h3 写入与搜索索引一致的中文锚点 ID
  html = html.replace(/<(h[23])\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, tag, inner) => {
    const plain = decodeHtmlEntities(inner.replace(/<[^>]+>/g, ''));
    return `<${tag} id="${headingId(plain)}">${inner}</${tag}>`;
  });

  // 站内章节 .md 链接（含可选锚点）转为 /acdl/chapters/XX/，仅放行开源仓库白名单外链，其它降级为纯文本
  html = html.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, rawHref, inner) => {
    const href = decodeHtmlEntities(rawHref);
    if (/\.md(?:#.*)?$/i.test(href)) {
      const [pathPart, hashPart] = href.split('#');
      const file = decodeURIComponent(pathPart.split('/').pop() ?? '');
      const target = chapters.find((item) => item.file === file);
      if (!target) return `<strong>${inner}</strong>`;
      const anchor = hashPart ? `#${headingId(decodeURIComponent(hashPart))}` : '';
      return `<a href="/acdl/chapters/${target.id}/${anchor}">${inner}</a>`;
    }
    if (href.startsWith('/acdl/chapters/')) {
      return `<a href="${rawHref}">${inner}</a>`;
    }
    if (/^https:\/\/github\.com\/xiiiblue\/hive-acdl(?:\/.*)?$/i.test(href)) {
      return `<a href="${rawHref}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
    }
    return `<span>${inner}</span>`;
  });

  // 表格套上可横向滚动的 figure 容器
  html = html.replace(/<table\b[\s\S]*?<\/table>/gi, (tableHtml) => {
    return `<figure class="article-table"><figcaption>${arrowsHorizontalSvg}左右滑动查看完整表格</figcaption><div class="table-wrap">${tableHtml}</div></figure>`;
  });

  // 还原 <pre>...</pre>
  html = html.replace(/__ACDL_PRE_(\d+)__/g, (_, index) => preBlocks[Number(index)]);
  return html;
}
