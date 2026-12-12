# 蜂巢ACDL公开站点

本项目将蜂巢已经通过评审的《Agent协同研发体系》手册发布为公开网站：

https://www.bluexiii.com/acdl/

## 本地运行

```bash
npm install
npm run dev
```

打开终端输出地址下的`/acdl/`。运行`npm test`会静态导出完整站点，并检查首页、全部章节、元数据和GitHub Pages支持文件。

## 内容结构

- `content/`保存公开手册的Markdown源文件；
- `app/`保存首页、章节阅读页和全站样式；
- `components/`保存搜索等交互组件；
- `public/`保存站点图标和分享预览图。

站点只公开手册内容。手册中指向蜂巢私有仓库其它材料的链接会显示为普通文字，不会生成外部地址。

本仓库acdl的网站实现与经授权分发的手册内容采用[Apache-2.0](LICENSE)，来源和分发声明见[NOTICE](NOTICE)。独立项目[hive-acdl](https://github.com/xiiiblue/hive-acdl)同样采用Apache-2.0，提供通用规范、模板和可运行示例，官网页脚保留项目与网站许可入口。第三方组件和引用材料保留各自许可与声明；许可不覆盖私有HiveOS未分发材料或真实业务访问权。

公开手册上次核对日期为2026-12-01，取材自HiveOS提交`559058fb6781dbe25fb9dc7acf26350c07d7d4bd`的研发流程手册，并同步对齐重构后的五项通用ACDL规范（STD-001至STD-005）及可读性速览增强。

## 发布方式

推送到`main`分支后，[GitHub Actions](https://github.com/xiiiblue/acdl/actions)会运行测试，将`out/`中的静态文件部署到GitHub Pages。站点以`/acdl/`为基础路径，不需要单独修改`www.bluexiii.com`的DNS配置。

## 视觉与阅读体验

第一次接触ACDL，可以从第1章开始，也可以直接看第4章的“收藏会话”案例。读过其他章节后，首页的主按钮会带你回到上次打开的那一章。

- “阅读路线”把12章正文分为入门指南、需求与设计、协同开发、验证与交付四个阶段。点选阶段就能切换下方目录，点“全部章节”可以浏览完整目录。3篇附录始终可见。原有章节地址和手册版本V1.2.0不变。
- “按任务查阅”列出研发中的常见问题。展开问题就能看到建议和对应小节。分组和问答见`lib/guide.ts`，标题、摘要和原文件名见`lib/content.ts`。修改摘要时保留文件名。
- `components/ReadingGuide.tsx`负责切换目录和打开章节。手机上四个阶段横排，正文页的章节导航和本章目录折叠到正文上方。宽屏正文两侧分别显示这两份目录。配色、断点和打印规则见`app/globals.css`。
- `app/search.json/route.ts`在构建时从公开手册生成全文索引。首次打开搜索时浏览器加载`/acdl/search.json`，关键词在本机匹配。按⌘K或Ctrl+K打开搜索，方向键选中结果，回车打开，Esc关闭。
- 浏览器在本机保存上次打开的章节编号和明暗主题。禁止本地存储时仍可阅读、搜索和切换主题。
- 蓝色双环标志和界面图标采用Phosphor Icons，许可见[NOTICE](NOTICE)。[封面双环](public/loop.webp)由ImageGen生成。替换主图时请保留外缘和双环内部的透明区域，在两种主题下核对，并同步更新[分享图](public/og.png)。

运行`npm run lint`和`npm test`检查代码和静态导出。测试覆盖首页、404页、15篇正文、目录分组、图片透明通道、站内链接、任务问答、全文索引、元数据和Pages支持文件。浏览器检查见[设计QA报告](design-qa.md)。
