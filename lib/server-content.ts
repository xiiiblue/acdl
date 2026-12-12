import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { chapters } from "./content";
import { headingId, type SearchEntry } from "./search";

const contentDirectory = join(process.cwd(), "content");

export function readChapter(file: string) {
  if (!chapters.some((chapter) => chapter.file === file)) throw new Error(`Unknown chapter: ${file}`);
  const source = readFileSync(join(contentDirectory, file), "utf8");
  return normalizeMarkdown(source);
}

export function normalizeMarkdown(source: string) {
  let markdown = source.replace(/^> (文档状态|上一篇|下一篇)：.*\n(?:>\s*\n)?/gm, "");
  markdown = markdown.replace(/\[([^\]]+)\]\(([^)]+\.md)\)/g, (match, label, target) => {
    const file = decodeURIComponent(target.split("/").pop() ?? "");
    const chapter = chapters.find((item) => item.file === file);
    return chapter ? `[${label}](/chapters/${chapter.id})` : `**${label}**`;
  });
  return markdown;
}

export function getMarkdownHeadings(markdown: string) {
  let fence: { marker: string; length: number } | undefined;
  return markdown.split("\n").flatMap((line, index) => {
    const delimiter = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (delimiter && delimiter[1][0] === fence.marker && delimiter[1].length >= fence.length && !delimiter[2].trim()) fence = undefined;
      return [];
    }
    if (delimiter) {
      fence = { marker: delimiter[1][0], length: delimiter[1].length };
      return [];
    }
    const heading = line.match(/^ {0,3}(#{2,3})\s+(.+)$/);
    return heading ? [{ level: heading[1].length, title: heading[2].replace(/[`*_]/g, ""), index }] : [];
  });
}

export function getSearchIndex(): SearchEntry[] {
  return chapters.map(chapter => {
    const markdown = readChapter(chapter.file);
    const lines = markdown.split("\n");
    const headings = [{ title: "", index: 0 }, ...getMarkdownHeadings(markdown)];
    const sections = headings.map(({ title, index }, i) => {
      const body = lines.slice(index + 1, headings[i + 1]?.index).join(" ")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[`*|]/g, " ").replace(/\s+/g, " ").trim();
      return { id: headingId(title), heading: title, body };
    });
    return { chapter: chapter.id, sections };
  });
}
