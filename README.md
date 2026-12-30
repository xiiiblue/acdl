# 蜂巢ACDL公开站点

本项目将蜂巢已经通过评审的《Agent协同研发体系》手册发布为公开静态网站：

https://www.bluexiii.com/acdl/

## 本地运行与验证

需 Node.js 24.18.0+（见 `.nvmrc`）。macOS 下运行前建议设置 `TMPDIR=/tmp`：

```bash
export TMPDIR=/tmp
npm ci --ignore-scripts
npm test
npm run preview
```

打开终端输出地址下的 `/acdl/`。运行 `npm test` 会依次执行 `astro build`（输出至 `dist/`）与 `node --test tests/site.test.mjs`，检查首页、404 页、全部 15 篇章节、目录分组与锚点、全文索引、图片透明通道、元数据和 GitHub Pages 支持文件。

## 内容与代码结构

- `content/` 保存公开手册的 Markdown 源文件（12 章正文与 3 篇附录）；
- `src/data/handbook.mjs` 保存章节元数据、四阶段阅读路线、按任务查阅问答与全文索引生成逻辑；
- `src/layouts/` 与 `src/components/` 保存全站壳层、顶栏搜索弹窗、明暗主题切换、四阶段阅读路线与页脚；
- `src/pages/` 保存首页、章节阅读页（`/acdl/chapters/01/`–`15/`）、404 页与静态 `/acdl/search.json` 端点；
- `src/styles/site.css` 保存全站原生 CSS 样式、明暗主题变量、响应式断点与打印规则；
- `public/` 保存站点图标、封面图（`loop.webp`）、分享预览图（`og.png`）、`.nojekyll` 与图标许可文本（`tabler-license.txt`）。

站点只公开手册内容。手册中指向蜂巢私有仓库其它材料的链接会显示为普通文字，不会生成外部地址。

本仓库 `acdl` 的网站实现与经授权分发的手册内容采用 [Apache-2.0](LICENSE)，来源和分发声明见 [NOTICE](NOTICE)。独立项目 [hive-acdl](https://github.com/xiiiblue/hive-acdl) 同样采用 Apache-2.0，提供通用规范、模板和可运行示例，官网页脚保留项目与网站许可入口。第三方组件和引用材料保留各自许可与声明；许可不覆盖私有 HiveOS 未分发材料或真实业务访问权。

公开手册上次核对日期为 2026-12-30，取材自 HiveOS 提交 `4d4b151db6a6edf67028543f7c82c88c871a759a` 的研发流程手册，已完成公开脱敏、长章可读性润色与新版设计体系（SYS/CAP/CRS/ADR）对齐。

## 发布方式

推送到 `main` 分支后，[GitHub Actions](https://github.com/xiiiblue/acdl/actions) 会运行 `npm ci --ignore-scripts` 与 `npm test`，并将 `dist/` 中的静态文件部署到 GitHub Pages。站点以 `/acdl/` 为基础路径，不需要单独修改 `www.bluexiii.com` 的 DNS 配置。

## 视觉与阅读体验

第一次接触 ACDL，可以从第 1 章开始，也可以直接看第 4 章的“收藏会话”案例。读过其他章节后，首页的主按钮会带你回到上次打开的那一章。

- “阅读路线”把 12 章正文分为入门指南、需求与设计、协同开发、验证与交付四个阶段。点选阶段就能切换下方目录，点“全部章节”可以浏览完整目录。3 篇附录始终可见。原有章节地址和手册版本 V1.2.0 不变。
- “按任务查阅”列出研发中的常见问题，下方提供开源工具库 `hive-acdl` 五分钟本地试跑入口。展开问题就能看到建议和对应小节。修改摘要时保留 `content/` 原文件名。
- 手机上四个阶段横排，正文页的章节导航和本章目录折叠到正文上方；宽屏正文两侧分别显示章节导航和二级/三级本章目录，正文代码块提供一键复制。
- `src/pages/search.json.ts` 在构建时从公开手册生成全文索引。首次打开搜索时浏览器加载 `/acdl/search.json`，关键词在本机匹配。按 `⌘K` 或 `Ctrl+K` 打开搜索，方向键选中结果，回车打开，Esc 关闭。
- 浏览器在本机保存上次打开的章节编号和明暗主题。禁止本地存储时仍可阅读、搜索和切换主题。
- 蓝色双环标志和界面图标采用 Tabler Icons（MIT 许可，见 [public/tabler-license.txt](public/tabler-license.txt) 与 [NOTICE](NOTICE)）。[封面双环](public/loop.webp) 由 ImageGen 生成。替换主图时请保留外缘和双环内部的透明区域，在两种主题下核对，并同步更新 [分享图](public/og.png)。
