export type PageType =
  | "cover"
  | "toc"
  | "overview"
  | "comparison"
  | "chart"
  | "summary"
  | "content"
  | "plan";

export interface OutlineNode {
  id: string;
  title: string;
  pageCount: number;
  pageType: PageType;
  note?: string;
  children?: OutlineNode[];
}

export const PAGE_TYPE_LABELS: Record<PageType, string> = {
  cover: "封面页",
  toc: "目录页",
  overview: "总览页",
  comparison: "对比页",
  chart: "数据图表页",
  summary: "总结页",
  content: "内容页",
  plan: "计划页",
};

export const PAGE_TYPE_OPTIONS: PageType[] = [
  "cover",
  "toc",
  "overview",
  "comparison",
  "chart",
  "content",
  "plan",
  "summary",
];
