import type { OutlineNode } from "@/types/outline";

export function countTotalPages(nodes: OutlineNode[]): number {
  return nodes.reduce((sum, node) => {
    const childPages = node.children?.length
      ? countTotalPages(node.children)
      : 0;
    return sum + (node.children?.length ? childPages : node.pageCount);
  }, 0);
}

export function findNodeById(nodes: OutlineNode[], id: string): OutlineNode | null {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children?.length) {
      const found = findNodeById(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

export function updateNodeInTree(
  nodes: OutlineNode[],
  id: string,
  updater: (node: OutlineNode) => OutlineNode
): OutlineNode[] {
  return nodes.map((node) => {
    if (node.id === id) {
      return updater(node);
    }
    if (node.children?.length) {
      return {
        ...node,
        children: updateNodeInTree(node.children, id, updater),
      };
    }
    return node;
  });
}

export function removeNodeFromTree(nodes: OutlineNode[], id: string): OutlineNode[] {
  return nodes
    .filter((node) => node.id !== id)
    .map((node) => ({
      ...node,
      children: node.children?.length
        ? removeNodeFromTree(node.children, id)
        : undefined,
    }));
}

export function addChildNode(
  nodes: OutlineNode[],
  parentId: string,
  child: OutlineNode
): OutlineNode[] {
  return nodes.map((node) => {
    if (node.id === parentId) {
      return {
        ...node,
        children: [...(node.children ?? []), child],
      };
    }
    if (node.children?.length) {
      return {
        ...node,
        children: addChildNode(node.children, parentId, child),
      };
    }
    return node;
  });
}

export function reorderTopLevelNodes(
  nodes: OutlineNode[],
  activeId: string,
  overId: string
): OutlineNode[] {
  const oldIndex = nodes.findIndex((n) => n.id === activeId);
  const newIndex = nodes.findIndex((n) => n.id === overId);
  if (oldIndex === -1 || newIndex === -1) return nodes;

  const result = [...nodes];
  const [removed] = result.splice(oldIndex, 1);
  result.splice(newIndex, 0, removed);
  return result;
}

export function reorderChildNodes(
  nodes: OutlineNode[],
  parentId: string,
  activeId: string,
  overId: string
): OutlineNode[] {
  return nodes.map((node) => {
    if (node.id === parentId && node.children?.length) {
      const oldIndex = node.children.findIndex((n) => n.id === activeId);
      const newIndex = node.children.findIndex((n) => n.id === overId);
      if (oldIndex === -1 || newIndex === -1) return node;

      const children = [...node.children];
      const [removed] = children.splice(oldIndex, 1);
      children.splice(newIndex, 0, removed);
      return { ...node, children };
    }
    if (node.children?.length) {
      return {
        ...node,
        children: reorderChildNodes(node.children, parentId, activeId, overId),
      };
    }
    return node;
  });
}

export function getDisplayPageCount(node: OutlineNode): number {
  if (node.children?.length) {
    return countTotalPages(node.children);
  }
  return node.pageCount;
}
