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

首页提供两种读法。刚接触ACDL的读者可以从第1章开始，或直接看第4章的“收藏会话”案例。手头有任务的读者可以按研发阶段查目录，也可以在“按任务查阅”中打开问题，跳到对应小节。12章正文、3篇附录、手册版本V1.2.0和旧章节地址保持不变。

- `lib/content.ts`保存章节标题、摘要和原文件名。修改摘要时保留文件名。`lib/guide.ts`定义阅读路线、目录分组和任务问答，内容取自已公开手册。
- `components/SiteHeader.tsx`和`components/SiteFooter.tsx`用于全站导航。宽屏阅读页左右分别显示章节导航和本章目录，窄屏折叠到正文上方。配色、断点和打印规则在`app/globals.css`中。
- `app/search.json/route.ts`在构建时从公开手册生成全文索引。首次打开搜索时浏览器加载`/acdl/search.json`，关键词在本机匹配。按⌘K或Ctrl+K打开搜索，方向键选中结果，回车打开，Esc关闭。
- 浏览器在本机保存上次打开的章节编号和明暗主题。禁止本地存储时仍可阅读、搜索和切换主题。
- 网站标志和界面图标采用Phosphor Icons，许可见[NOTICE](NOTICE)。封面和阅读路线插图由ImageGen生成，分别保存在`public/hand-off.webp`和`public/stages.webp`。分享预览图为[og.png](public/og.png)。

运行`npm run lint`和`npm test`检查代码和静态导出。测试覆盖首页、404页、15篇正文、站内链接、任务问答、全文索引、元数据和Pages支持文件。浏览器检查见[设计QA报告](design-qa.md)。
