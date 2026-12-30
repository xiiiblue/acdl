import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

async function readRoute(routePath = 'index.html') {
  return readFile(fileURLToPath(new URL(`../dist/${routePath}`, import.meta.url)), 'utf8');
}

test('renders the public ACDL landing page', async () => {
  const html = await readRoute();
  assert.match(html.replace(/<[^>]*>/g, ''), /和Agent一起\s*从需求到交付/);
  assert.match(html, /<a[^>]*href="\/acdl\/chapters\/01\/"[^>]*>开始阅读/);
  assert.match(html, /<a[^>]*href="\/acdl\/chapters\/04\/"[^>]*>.*?看完整案例/s);
  assert.match(html, /<span>Agent协同研发体系<\/span>/);
  assert.doesNotMatch(html, /# Agent协同研发体系/);
  assert.match(html, /12章正文 · 3篇附录/);
  assert.match(html, /阅读路线/);
  assert.match(html, /<a(?=[^>]*href="#chapters")[^>]*>手册目录<\/a>/);
  assert.match(html, /class="version-badge">V1\.2\.0<\/span>/);
  assert.doesNotMatch(html, /class="blog-link"/);
  assert.doesNotMatch(html, /\/_next\//);
  for (const [stage, chapter] of [['入门指南', '01'], ['需求与设计', '05'], ['协同开发', '08'], ['验证与交付', '10']]) {
    const anchor = html.match(new RegExp(`<a(?=[^>]*class="stage")(?=[^>]*href="#chapter-${chapter}")[^>]*>(.*?)</a>`, 's'));
    assert.ok(anchor?.[1].includes(stage), stage);
    assert.match(html, new RegExp(`<a(?=[^>]*class="chapter-row")(?=[^>]*id="chapter-${chapter}")[^>]*>`));
  }
  assert.doesNotMatch(html, /codex-preview/);
  assert.match(html, /<a(?=[^>]*class="chapter-row")(?=[^>]*href="\/acdl\/chapters\/01\/")[^>]*>/);
  assert.match(html, /property="og:image" content="https:\/\/www\.bluexiii\.com\/acdl\/og\.png"/);
  assert.doesNotMatch(html, /hive-acdl\.evanstessa22\.chatgpt\.site/);
  assert.match(html, /id="busuanzi_container_site_uv"/);
  assert.match(html, /id="busuanzi_container_site_pv"/);
  assert.match(html, /鲁ICP备18050487号-1/);
  assert.match(html, /busuanzi\.ibruce\.info\/busuanzi\/2\.3\/busuanzi\.pure\.mini\.js/);
  assert.match(html, /static\.cloudflareinsights\.com\/beacon\.min\.js/);
});

test('renders a complete handbook chapter', async () => {
  const html = await readRoute('chapters/01/index.html');
  assert.match(html, /员工换组以后还能打开原来的工具/);
  assert.match(html, /按问题找当前依据/);
  assert.match(html, /<span>Agent协同研发体系<\/span>/);
  assert.doesNotMatch(html, /# Agent协同研发体系/);
  assert.match(html, /class="version-badge">V1\.2\.0<\/span>/);
  assert.match(html, /<a(?=[^>]*href="\/acdl\/#chapters")[^>]*>手册目录<\/a>/);
  assert.doesNotMatch(html, /class="blog-link"/);
  assert.match(html, /property="og:title" content="认识ACDL｜ACDL"/);
  assert.match(html, /name="twitter:title" content="认识ACDL｜ACDL"/);
  assert.doesNotMatch(html, /property="og:image"/);
  assert.match(html, /busuanzi\.ibruce\.info\/busuanzi\/2\.3\/busuanzi\.pure\.mini\.js/);
  assert.match(html, /static\.cloudflareinsights\.com\/beacon\.min\.js/);
});

test('renders appendix metadata without the site-wide image', async () => {
  const html = await readRoute('chapters/15/index.html');
  assert.match(html, /property="og:title" content="设计要求与验证追踪｜ACDL"/);
  assert.match(html, /name="twitter:description" content="让稳定要求与验证证据保持一致"/);
  assert.doesNotMatch(html, /property="og:image"/);
});

test('keeps headings inside code examples out of the chapter directory', async () => {
  const html = await readRoute('chapters/08/index.html');
  assert.match(html, /## 协作状态/);
  assert.doesNotMatch(html, /href="#协作状态"/);
  assert.match(html, /href="#同一任务需要多个Agent时-可以串行接棒"/);
});

test('exports every chapter and the GitHub Pages support files', async () => {
  const chapters = Array.from({ length: 15 }, (_, index) => String(index + 1).padStart(2, '0'));
  await Promise.all(chapters.map((id) => readRoute(`chapters/${id}/index.html`)));
  await Promise.all([readRoute('404.html'), readRoute('.nojekyll'), readRoute('tabler-license.txt')]);
});

test('首页、404和15篇正文保持完整页面结构，统计标识不重复', async () => {
  const routes = ['index.html', '404.html', ...Array.from({ length: 15 }, (_, index) => `chapters/${String(index + 1).padStart(2, '0')}/index.html`)];
  for (const route of routes) {
    const html = await readRoute(route);
    for (const tag of ['header', 'main', 'footer']) {
      assert.equal((html.match(new RegExp(`<${tag}(?:\\s|>)`, 'g')) ?? []).length, 1, `${route}的${tag}`);
    }
    for (const id of ['main-content', 'busuanzi_container_site_uv', 'busuanzi_container_site_pv']) {
      assert.equal((html.match(new RegExp(`id="${id}"`, 'g')) ?? []).length, 1, `${route}的${id}`);
    }
    assert.match(html, /href="#main-content"/);
  }
});

test('首页、404与全部章节的本地链接及目录锚点可以解析', async () => {
  const output = fileURLToPath(new URL('../dist/', import.meta.url));
  const routes = ['index.html', '404.html', ...Array.from({ length: 15 }, (_, index) => `chapters/${String(index + 1).padStart(2, '0')}/index.html`)];
  for (const route of routes) {
    const html = await readRoute(route);
    const base = new URL(route.replace(/index\.html$/, ''), 'https://www.bluexiii.com/acdl/');
    for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
      const url = new URL(href.replaceAll('&amp;', '&'), base);
      if (url.origin !== base.origin || !url.pathname.startsWith('/acdl/')) continue;
      let target = decodeURIComponent(url.pathname.slice(6));
      if (target.endsWith('/')) target += 'index.html';
      if (!path.extname(target)) target += '/index.html';
      await access(path.join(output, target));
      if (url.hash && target.endsWith('.html')) {
        const targetHtml = await readFile(path.join(output, target), 'utf8');
        assert.ok(targetHtml.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${route} → ${href}`);
      }
    }
  }
});

test('首页按任务查阅的四个例子分别指向手册中的具体小节', async () => {
  const html = await readRoute();
  const tasks = [...html.matchAll(/<details[^>]*>.*?<summary>(.*?)<\/summary>.*?href="\/acdl\/chapters\/(\d+)\/#([^"]+)".*?<\/details>/gs)];
  assert.deepEqual(tasks.map((match) => match[2]), ['02', '05', '08', '04']);
  for (const [, question, chapter, heading] of tasks) {
    assert.ok(question.includes('？'));
    assert.ok((await readRoute(`chapters/${chapter}/index.html`)).includes(`id="${decodeURIComponent(heading)}"`));
  }
});

test('全文索引覆盖15篇，每个搜索结果都能定位，代码围栏里的示例标题不参与导航', async () => {
  const index = JSON.parse(await readRoute('search.json'));
  assert.deepEqual(index.map((entry) => entry.chapter), Array.from({ length: 15 }, (_, i) => String(i + 1).padStart(2, '0')));
  assert.ok(index[0].sections.some((section) => section.id === '第一次接手蜂巢' && section.body.includes('员工换组')));
  assert.ok(!index[7].sections.some((section) => section.id === '协作状态'));
  for (const { chapter, sections } of index) {
    const html = await readRoute(`chapters/${chapter}/index.html`);
    const ids = sections.slice(1).map((section) => section.id);
    assert.ok(ids.length > 0);
    assert.equal(new Set(ids).size, ids.length);
    for (const id of ids) assert.ok(html.includes(`id="${id}"`), `${chapter} → ${id}`);
    assert.match(html, /aria-current="page"/);
    assert.match(html, /aria-controls="reader-toc"/);
    assert.match(html, /aria-controls="reader-chapters"/);
  }
});

test('所有页面均有搜索和主题切换，封面、图标和分享图随站点导出', async () => {
  const index = JSON.parse(await readRoute('search.json'));
  for (const routePath of ['index.html', '404.html', ...index.map((item) => `chapters/${item.chapter}/index.html`)]) {
    const html = await readRoute(routePath);
    assert.match(html, /id="search-toggle"/);
    assert.match(html, /<dialog aria-label="搜索手册"/);
    assert.match(html, /aria-label="切换明暗主题"/);
  }
  for (const file of ['loop.webp', 'favicon.svg', 'og.png', 'tabler-license.txt']) {
    await access(fileURLToPath(new URL(`../dist/${file}`, import.meta.url)));
  }
});

test('阅读路线提供四个阶段和全部章节，保留所有章节的旧锚点', async () => {
  const html = await readRoute();
  assert.match(html, /<button[^>]*aria-controls="handbook-list"[^>]*>.*?全部章节/s);
  const sets = [...html.matchAll(/<section id="stage-(\d+)" class="chapter-set( inactive)?">(.*?)<\/section>/gs)];
  assert.deepEqual(sets.map(([, id, inactive]) => [id, !inactive]), [['01', true], ['02', false], ['03', false], ['04', false]]);
  assert.deepEqual(
    sets.map(([, , , body]) => [...body.matchAll(/id="chapter-(\d+)"/g)].map((match) => match[1])),
    [['01', '02', '03', '04'], ['05', '06', '07'], ['08', '09'], ['10', '11', '12']]
  );
  assert.equal((html.match(/class="stage-icon"/g) ?? []).length, 4);
  assert.match(html, /id="appendix".*?id="chapter-13".*?id="chapter-14".*?id="chapter-15"/s);
});

test('主图保留WebP透明通道，阅读路线不再使用白底插图', async () => {
  const html = await readRoute();
  const image = await readFile(fileURLToPath(new URL('../dist/loop.webp', import.meta.url)));
  assert.match(html, /<img[^>]*src="\/acdl\/loop\.webp"/);
  assert.equal(image.toString('ascii', 8, 16), 'WEBPVP8X');
  assert.ok(image[20] & 0x10, 'WebP需要保留Alpha通道');
  assert.doesNotMatch(html, /hand-off\.webp|stages\.webp/);
  const nav = html.match(/<nav class="stages".*?<\/nav>/s)?.[0];
  assert.ok(nav && !nav.includes('<img'));
});

test('公开脱敏、长章速览、三级目录与开源模板入口均已就绪', async () => {
  const home = await readRoute();
  assert.match(home, /五分钟在本地跑通一套ACDL示例/);
  assert.match(home, /id="copy-starter-cmd"/);
  assert.match(home, /https:\/\/github\.com\/xiiiblue\/hive-acdl/);

  const forbidden = /\b(?:Orca|Hermes|QueenBee|51\.8|70\.16|50\.213|33\.203)\b|xiiiblue\/hive-os|PRD\/CAP\/ARC|~\/code\/|main_baseline\.py/;
  for (let i = 1; i <= 15; i += 1) {
    const id = String(i).padStart(2, '0');
    const html = await readRoute(`chapters/${id}/index.html`);
    assert.doesNotMatch(html, forbidden, `第${id}章不应包含未脱敏内部信息或旧设计缩写`);
  }

  for (const id of ['02', '03', '05', '06', '08', '09', '10']) {
    const html = await readRoute(`chapters/${id}/index.html`);
    assert.match(html, /本章1分钟速览/, `第${id}章应提供本章1分钟速览`);
  }

  const ch04 = await readRoute('chapters/04/index.html');
  const ch04Toc = ch04.match(/<nav id="reader-toc"[\s\S]*?<\/nav>/)?.[0] ?? '';
  assert.equal((ch04Toc.match(/<a\s/g) ?? []).length, 4, '第4章本章目录应列出4个完整步骤');

  const ch14 = await readRoute('chapters/14/index.html');
  const ch14Toc = ch14.match(/<nav id="reader-toc"[\s\S]*?<\/nav>/)?.[0] ?? '';
  assert.match(ch14Toc, /class="toc-sub"[^>]*>BUG命令|BUG命令<\/a>/);
  assert.match(ch14Toc, /验证和发布前检查命令/);
  assert.match(ch14, /href="https:\/\/github\.com\/xiiiblue\/hive-acdl"[^>]*target="_blank"/);
});
