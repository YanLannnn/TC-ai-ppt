import type { OutlineNode, PageType } from "@/types/outline";
import {
  getDefaultLayoutId,
  type GlobalImageStrategy,
  type ImageStrategy,
  type SlideFunctionType,
  type SlidePage,
} from "@/types/slide";

const OUTLINE_TO_SLIDE_TYPE: Record<PageType, SlideFunctionType> = {
  cover: "cover",
  toc: "toc",
  overview: "intro",
  comparison: "comparison",
  chart: "chart",
  summary: "summary",
  content: "bullet-points",
  plan: "timeline",
};

function mapOutlineType(pageType: PageType, title: string): SlideFunctionType {
  if (pageType === "comparison" && title.includes("排名")) {
    return "ranking";
  }
  if (pageType === "plan" && title.includes("行动")) {
    return "flow";
  }
  return OUTLINE_TO_SLIDE_TYPE[pageType];
}

function expandNode(
  node: OutlineNode,
  globalImageStrategy: GlobalImageStrategy
): SlidePage[] {
  if (node.children?.length) {
    return node.children.flatMap((child) => expandNode(child, globalImageStrategy));
  }

  const functionType = mapOutlineType(node.pageType, node.title);
  const slides: SlidePage[] = [];

  for (let i = 0; i < node.pageCount; i++) {
    const title =
      node.pageCount > 1
        ? `${node.title}（${i + 1}/${node.pageCount}）`
        : node.title;

    slides.push({
      id: `${node.id}-p${i + 1}`,
      title,
      functionType,
      layoutTemplateId: getDefaultLayoutId(functionType),
      imageStrategy: "inherit" as ImageStrategy,
      note: node.note,
      sourceNodeId: node.id,
    });
  }

  return slides;
}

export function expandOutlineToSlides(
  outline: OutlineNode[],
  _globalImageStrategy: GlobalImageStrategy = "ai"
): SlidePage[] {
  return outline.flatMap((node) => expandNode(node, _globalImageStrategy));
}

export function reorderSlides(
  slides: SlidePage[],
  activeId: string,
  overId: string
): SlidePage[] {
  const oldIndex = slides.findIndex((s) => s.id === activeId);
  const newIndex = slides.findIndex((s) => s.id === overId);
  if (oldIndex === -1 || newIndex === -1) return slides;

  const result = [...slides];
  const [removed] = result.splice(oldIndex, 1);
  result.splice(newIndex, 0, removed);
  return result;
}
