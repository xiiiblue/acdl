import { chapters } from "./content";

const stages = [
  { id: "01", title: "认识ACDL", detail: "从一个想法到完整案例", start: "01", end: "04" },
  { id: "02", title: "需求与设计", detail: "定目标，拆解开发任务", start: "05", end: "07" },
  { id: "03", title: "协同开发", detail: "分工、合并与交接", start: "08", end: "09" },
  { id: "04", title: "验证与交付", detail: "试用、评审与版本验收", start: "10", end: "12" },
  { id: "A", title: "附录速查", detail: "术语、命令与验证追踪", start: "13", end: "15" },
];

export const groups = stages.map(stage => ({
  ...stage,
  items: chapters.filter(({ id }) => id >= stage.start && id <= stage.end),
}));

export const tasks = [
  {
    title: "只有一个想法，怎么让Agent先试一试？",
    detail: "先找出最不确定的一件事。比如想让员工更快找回会话，可以先用几条样例做个能操作的列表，看看他们能不能找到昨天看过的内容。确认方向后再投入开发。",
    chapter: "02", section: "从PoC到MVP-再到项目骨架",
  },
  {
    title: "收到一条反馈，该修缺陷还是改需求？",
    detail: "先找现行规则。比如员工换组后还能用原来的工具，如果规则要求取消旧权限，就按缺陷修复。如果团队希望保留旧权限，先请负责人决定新规则。",
    chapter: "05", section: "第二步-判断是否需要BUG或REQ-Requirement",
  },
  {
    title: "多个Agent同时改代码，怎么避免互相覆盖？",
    detail: "列出每项任务要改的文件、依赖和检查方法。能独立验收的任务可以分开开发。如果都要改同一份核心文件，先约定顺序，每次交接写清提交号、剩余改动和验证结果。",
    chapter: "08", section: "第一步-先确认这些任务能否并行",
  },
  {
    title: "测试都通过了，怎么判断可以交付？",
    detail: "回到最初的任务。以收藏会话为例，除了按钮能用，还要验证重新登录后能找回会话、其他人看不到收藏、失去权限后无法再打开。涉及权限的改动还需要独立评审。",
    chapter: "04", section: "实现后-检查三件不同的事",
  },
];
