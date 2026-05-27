import type { OutlineNode } from "@/types/outline";

export const mockQ2Outline: OutlineNode[] = [
  {
    id: "section-cover",
    title: "封面",
    pageCount: 1,
    pageType: "cover",
    note: "突出 Q2 销售复盘主题，使用商务蓝风格",
  },
  {
    id: "section-toc",
    title: "目录",
    pageCount: 1,
    pageType: "toc",
  },
  {
    id: "section-overview",
    title: "业绩总览",
    pageCount: 5,
    pageType: "overview",
    note: "突出数据对比，展示核心 KPI",
    children: [
      {
        id: "overview-kpi",
        title: "核心 KPI 达成情况",
        pageCount: 2,
        pageType: "chart",
        note: "用柱状图展示各区域销售完成率",
      },
      {
        id: "overview-trend",
        title: "月度销售趋势",
        pageCount: 2,
        pageType: "chart",
        note: "折线图展示 4-6 月趋势变化",
      },
      {
        id: "overview-ranking",
        title: "团队业绩排名",
        pageCount: 1,
        pageType: "comparison",
        note: "横向对比各团队业绩",
      },
    ],
  },
  {
    id: "section-analysis",
    title: "问题分析",
    pageCount: 3,
    pageType: "content",
    note: "分析未达标原因，突出数据支撑",
    children: [
      {
        id: "analysis-gap",
        title: "目标差距分析",
        pageCount: 2,
        pageType: "comparison",
      },
      {
        id: "analysis-root",
        title: "根因与改进方向",
        pageCount: 1,
        pageType: "content",
      },
    ],
  },
  {
    id: "section-plan",
    title: "下季度计划",
    pageCount: 6,
    pageType: "plan",
    note: "分阶段展示 Q3 行动计划",
    children: [
      {
        id: "plan-target",
        title: "Q3 目标设定",
        pageCount: 2,
        pageType: "overview",
      },
      {
        id: "plan-action",
        title: "关键行动项",
        pageCount: 2,
        pageType: "content",
      },
      {
        id: "plan-timeline",
        title: "执行时间表",
        pageCount: 2,
        pageType: "plan",
      },
    ],
  },
  {
    id: "section-summary",
    title: "总结",
    pageCount: 2,
    pageType: "summary",
    note: "提炼 3 个核心结论",
  },
];
