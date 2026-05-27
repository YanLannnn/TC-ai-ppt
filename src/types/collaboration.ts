export type SharePermission = "edit" | "comment" | "view";

export interface Collaborator {
  id: string;
  name: string;
  avatarColor: string;
  initials: string;
}

export interface NodeComment {
  id: string;
  nodeId: string;
  author: string;
  content: string;
  createdAt: string;
}

export const SHARE_PERMISSION_LABELS: Record<SharePermission, string> = {
  edit: "可编辑",
  comment: "可评论",
  view: "仅查看",
};
