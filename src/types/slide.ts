export type SlideFunctionType =
  | "cover"
  | "toc"
  | "intro"
  | "bullet-points"
  | "comparison"
  | "timeline"
  | "flow"
  | "summary"
  | "chart"
  | "ranking"
  | "profile"
  | "quote";

export type ImageStrategy = "inherit" | "ai" | "placeholder" | "text-only" | "library";

export type GlobalImageStrategy = Exclude<ImageStrategy, "inherit">;

export interface SlidePage {
  id: string;
  title: string;
  functionType: SlideFunctionType;
  layoutTemplateId: string;
  imageStrategy: ImageStrategy;
  note?: string;
  sourceNodeId?: string;
}

export interface SlideTypeDefinition {
  type: SlideFunctionType;
  label: string;
  description: string;
  icon: string;
}

export interface LayoutTemplate {
  id: string;
  name: string;
  forTypes: SlideFunctionType[];
  preview: "center-title" | "split-left" | "split-right" | "grid-2x2" | "chart-full" | "timeline-h" | "flow-v";
}

export const SLIDE_TYPE_DEFINITIONS: SlideTypeDefinition[] = [
  { type: "cover", label: "封面页", description: "标题、副标题与品牌视觉", icon: "LayoutTemplate" },
  { type: "toc", label: "目录页", description: "章节导航与页码索引", icon: "List" },
  { type: "intro", label: "简介页", description: "背景介绍与核心观点", icon: "FileText" },
  { type: "bullet-points", label: "要点罗列页", description: "结构化要点与说明", icon: "ListOrdered" },
  { type: "comparison", label: "对比页", description: "左右或多项对比分析", icon: "Columns2" },
  { type: "timeline", label: "时间线页", description: "按时间顺序展示事件", icon: "CalendarRange" },
  { type: "flow", label: "流程页", description: "步骤流程与逻辑关系", icon: "GitBranch" },
  { type: "summary", label: "总结页", description: "核心结论与行动建议", icon: "CheckCircle2" },
  { type: "chart", label: "数据图表页", description: "图表可视化数据洞察", icon: "BarChart3" },
  { type: "ranking", label: "排名页", description: "排行榜与名次展示", icon: "Trophy" },
  { type: "profile", label: "人物介绍页", description: "人物信息与成就展示", icon: "UserCircle" },
  { type: "quote", label: "引用金句页", description: "突出引用与观点强调", icon: "Quote" },
];

export const SLIDE_TYPE_LABELS: Record<SlideFunctionType, string> =
  Object.fromEntries(
    SLIDE_TYPE_DEFINITIONS.map((d) => [d.type, d.label])
  ) as Record<SlideFunctionType, string>;

export const IMAGE_STRATEGY_LABELS: Record<ImageStrategy, string> = {
  inherit: "继承全局（AI智能配图）",
  ai: "AI智能配图",
  placeholder: "占位框模式",
  "text-only": "纯排版无图",
  library: "使用我的图库",
};

export const LAYOUT_TEMPLATES: LayoutTemplate[] = [
  { id: "cover-center", name: "居中标题", forTypes: ["cover"], preview: "center-title" },
  { id: "cover-split", name: "左文右图", forTypes: ["cover"], preview: "split-right" },
  { id: "cover-minimal", name: "极简留白", forTypes: ["cover"], preview: "center-title" },
  { id: "toc-list", name: "列表目录", forTypes: ["toc"], preview: "split-left" },
  { id: "toc-grid", name: "网格目录", forTypes: ["toc"], preview: "grid-2x2" },
  { id: "intro-split", name: "左图右文", forTypes: ["intro"], preview: "split-left" },
  { id: "intro-full", name: "全幅图文", forTypes: ["intro"], preview: "split-right" },
  { id: "intro-minimal", name: "简洁引言", forTypes: ["intro"], preview: "center-title" },
  { id: "bullet-list", name: "纵向要点", forTypes: ["bullet-points"], preview: "split-left" },
  { id: "bullet-grid", name: "卡片要点", forTypes: ["bullet-points"], preview: "grid-2x2" },
  { id: "bullet-icon", name: "图标要点", forTypes: ["bullet-points"], preview: "split-right" },
  { id: "compare-2col", name: "双栏对比", forTypes: ["comparison"], preview: "split-left" },
  { id: "compare-table", name: "表格对比", forTypes: ["comparison"], preview: "grid-2x2" },
  { id: "compare-vs", name: "VS 对比", forTypes: ["comparison"], preview: "split-right" },
  { id: "timeline-h", name: "横向时间线", forTypes: ["timeline"], preview: "timeline-h" },
  { id: "timeline-v", name: "纵向时间线", forTypes: ["timeline"], preview: "flow-v" },
  { id: "timeline-milestone", name: "里程碑式", forTypes: ["timeline"], preview: "timeline-h" },
  { id: "flow-h", name: "横向流程", forTypes: ["flow"], preview: "timeline-h" },
  { id: "flow-v", name: "纵向流程", forTypes: ["flow"], preview: "flow-v" },
  { id: "flow-cycle", name: "循环流程", forTypes: ["flow"], preview: "grid-2x2" },
  { id: "summary-3pt", name: "三点总结", forTypes: ["summary"], preview: "grid-2x2" },
  { id: "summary-callout", name: "重点强调", forTypes: ["summary"], preview: "center-title" },
  { id: "summary-action", name: "行动清单", forTypes: ["summary"], preview: "split-left" },
  { id: "chart-bar", name: "柱状图", forTypes: ["chart"], preview: "chart-full" },
  { id: "chart-line", name: "折线图", forTypes: ["chart"], preview: "chart-full" },
  { id: "chart-mixed", name: "组合图表", forTypes: ["chart"], preview: "chart-full" },
  { id: "ranking-list", name: "列表排名", forTypes: ["ranking"], preview: "split-left" },
  { id: "ranking-podium", name: "领奖台式", forTypes: ["ranking"], preview: "grid-2x2" },
  { id: "ranking-bar", name: "条形排名", forTypes: ["ranking"], preview: "chart-full" },
  { id: "profile-card", name: "人物卡片", forTypes: ["profile"], preview: "split-left" },
  { id: "profile-team", name: "团队介绍", forTypes: ["profile"], preview: "grid-2x2" },
  { id: "quote-center", name: "居中引用", forTypes: ["quote"], preview: "center-title" },
  { id: "quote-split", name: "图文引用", forTypes: ["quote"], preview: "split-right" },
];

export function getLayoutsForType(type: SlideFunctionType): LayoutTemplate[] {
  return LAYOUT_TEMPLATES.filter((t) => t.forTypes.includes(type));
}

export function getDefaultLayoutId(type: SlideFunctionType): string {
  return getLayoutsForType(type)[0]?.id ?? "bullet-list";
}
