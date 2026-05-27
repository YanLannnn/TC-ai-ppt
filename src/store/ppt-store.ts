import { create } from "zustand";
import {
  addChildNode,
  removeNodeFromTree,
  reorderChildNodes,
  reorderTopLevelNodes,
  updateNodeInTree,
} from "@/lib/outline-utils";
import { expandOutlineToSlides, reorderSlides as reorderSlidesUtil } from "@/lib/slide-utils";
import { mockQ2Outline } from "@/mocks/outline";
import type { OutlineNode, PageType } from "@/types/outline";
import type { GlobalImageStrategy, SlidePage } from "@/types/slide";

export type WorkflowStep = "create" | "outline" | "design" | "preview";

export type StyleOption = "default" | "business-blue" | "tech" | "custom-a";

export const WORKFLOW_STEPS: { key: WorkflowStep; label: string; path: string }[] = [
  { key: "create", label: "输入需求", path: "/" },
  { key: "outline", label: "编辑大纲", path: "/outline" },
  { key: "design", label: "分页设计", path: "/design" },
  { key: "preview", label: "生成预览", path: "/preview" },
];

const STEP_INDEX: Record<WorkflowStep, number> = {
  create: 0,
  outline: 1,
  design: 2,
  preview: 3,
};

interface PptStore {
  requirementText: string;
  style: StyleOption;
  imageStrategy: GlobalImageStrategy;
  contentDensity: number;
  estimatedPages: number;

  outline: OutlineNode[];
  slides: SlidePage[];

  currentStep: WorkflowStep;
  maxReachedStep: number;

  setRequirementText: (text: string) => void;
  setStyle: (style: StyleOption) => void;
  setImageStrategy: (strategy: GlobalImageStrategy) => void;
  setContentDensity: (density: number) => void;
  setEstimatedPages: (pages: number) => void;

  setCurrentStep: (step: WorkflowStep) => void;
  advanceToStep: (step: WorkflowStep) => void;

  generateOutline: () => void;
  setOutline: (outline: OutlineNode[]) => void;
  updateOutlineNode: (id: string, patch: Partial<OutlineNode>) => void;
  adjustOutlinePageCount: (id: string, delta: number) => void;
  removeOutlineNode: (id: string) => void;
  addOutlineChild: (parentId: string, child: OutlineNode) => void;
  addOutlineSection: (section: OutlineNode) => void;
  reorderOutlineTopLevel: (activeId: string, overId: string) => void;
  reorderOutlineChildren: (
    parentId: string,
    activeId: string,
    overId: string
  ) => void;

  syncSlidesFromOutline: () => void;
  setSlides: (slides: SlidePage[]) => void;
  updateSlide: (id: string, patch: Partial<SlidePage>) => void;
  reorderSlides: (activeId: string, overId: string) => void;
  addSlide: (slide: SlidePage) => void;
}

export const usePptStore = create<PptStore>((set, get) => ({
  requirementText: "",
  style: "default",
  imageStrategy: "ai",
  contentDensity: 50,
  estimatedPages: 15,

  outline: [],
  slides: [],

  currentStep: "create",
  maxReachedStep: 0,

  setRequirementText: (text) => set({ requirementText: text }),
  setStyle: (style) => set({ style }),
  setImageStrategy: (imageStrategy) => set({ imageStrategy }),
  setContentDensity: (contentDensity) => set({ contentDensity }),
  setEstimatedPages: (estimatedPages) => set({ estimatedPages: Math.max(1, estimatedPages) }),

  setCurrentStep: (step) => set({ currentStep: step }),

  advanceToStep: (step) => {
    const index = STEP_INDEX[step];
    set({
      currentStep: step,
      maxReachedStep: Math.max(get().maxReachedStep, index),
    });
  },

  generateOutline: () => {
    set({
      outline: structuredClone(mockQ2Outline),
      currentStep: "outline",
      maxReachedStep: Math.max(get().maxReachedStep, STEP_INDEX.outline),
    });
  },

  setOutline: (outline) => set({ outline }),

  updateOutlineNode: (id, patch) =>
    set((state) => ({
      outline: updateNodeInTree(state.outline, id, (node) => ({ ...node, ...patch })),
    })),

  adjustOutlinePageCount: (id, delta) =>
    set((state) => ({
      outline: updateNodeInTree(state.outline, id, (node) => ({
        ...node,
        pageCount: Math.max(1, node.pageCount + delta),
      })),
    })),

  removeOutlineNode: (id) =>
    set((state) => ({
      outline: removeNodeFromTree(state.outline, id),
    })),

  addOutlineChild: (parentId, child) =>
    set((state) => ({
      outline: addChildNode(state.outline, parentId, child),
    })),

  addOutlineSection: (section) =>
    set((state) => ({
      outline: [...state.outline, section],
    })),

  reorderOutlineTopLevel: (activeId, overId) =>
    set((state) => ({
      outline: reorderTopLevelNodes(state.outline, activeId, overId),
    })),

  reorderOutlineChildren: (parentId, activeId, overId) =>
    set((state) => ({
      outline: reorderChildNodes(state.outline, parentId, activeId, overId),
    })),

  syncSlidesFromOutline: () => {
    const { outline, imageStrategy } = get();
    const slides = expandOutlineToSlides(outline, imageStrategy);
    set({
      slides,
      currentStep: "design",
      maxReachedStep: Math.max(get().maxReachedStep, STEP_INDEX.design),
    });
  },

  setSlides: (slides) => set({ slides }),

  updateSlide: (id, patch) =>
    set((state) => ({
      slides: state.slides.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    })),

  reorderSlides: (activeId, overId) =>
    set((state) => ({
      slides: reorderSlidesUtil(state.slides, activeId, overId),
    })),

  addSlide: (slide) =>
    set((state) => ({
      slides: [...state.slides, slide],
    })),
}));

export function getStepIndex(step: WorkflowStep): number {
  return STEP_INDEX[step];
}

export function getProjectTitle(requirementText: string): string {
  const trimmed = requirementText.trim();
  if (!trimmed) return "Q2 销售复盘";
  return trimmed.length > 24 ? `${trimmed.slice(0, 24)}...` : trimmed;
}

// Re-export PageType helper for store consumers
export type { PageType };
