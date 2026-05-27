import type { Collaborator, NodeComment } from "@/types/collaboration";

export const mockCollaborators: Collaborator[] = [
  { id: "u1", name: "张明", avatarColor: "#3B82F6", initials: "张" },
  { id: "u2", name: "李薇", avatarColor: "#8B5CF6", initials: "李" },
  { id: "u3", name: "王浩", avatarColor: "#10B981", initials: "王" },
];

export const mockNodeComments: NodeComment[] = [
  {
    id: "c1",
    nodeId: "section-overview",
    author: "李薇",
    content: "这章建议突出华东区数据",
    createdAt: "2025-05-20 14:30",
  },
  {
    id: "c2",
    nodeId: "section-overview",
    author: "王浩",
    content: "KPI 图表用柱状图更清晰",
    createdAt: "2025-05-20 15:12",
  },
  {
    id: "c3",
    nodeId: "overview-kpi",
    author: "张明",
    content: "补充同比数据",
    createdAt: "2025-05-21 09:00",
  },
  {
    id: "c4",
    nodeId: "section-analysis",
    author: "李薇",
    content: "根因分析需要更具体",
    createdAt: "2025-05-21 10:45",
  },
];

export const MOCK_SHARE_LINK =
  "https://ai-ppt.demo/share/q2-sales-review-abc123";

export function getCommentCountByNode(nodeId: string, comments: NodeComment[]): number {
  return comments.filter((c) => c.nodeId === nodeId).length;
}

export function getCommentsByNode(nodeId: string, comments: NodeComment[]): NodeComment[] {
  return comments.filter((c) => c.nodeId === nodeId);
}
