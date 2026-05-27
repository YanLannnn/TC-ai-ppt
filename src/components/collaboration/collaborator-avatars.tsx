"use client";

import { cn } from "@/lib/utils";
import type { Collaborator } from "@/types/collaboration";

interface CollaboratorAvatarsProps {
  collaborators: Collaborator[];
  max?: number;
  className?: string;
}

export function CollaboratorAvatars({
  collaborators,
  max = 3,
  className,
}: CollaboratorAvatarsProps) {
  const visible = collaborators.slice(0, max);
  const overflow = collaborators.length - max;

  return (
    <div className={cn("flex items-center", className)}>
      <div className="flex -space-x-2">
        {visible.map((user) => (
          <div
            key={user.id}
            title={user.name}
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background text-xs font-medium text-white"
            style={{ backgroundColor: user.avatarColor }}
          >
            {user.initials}
          </div>
        ))}
      </div>
      {overflow > 0 ? (
        <span className="ml-2 text-xs text-muted-foreground">+{overflow}</span>
      ) : null}
    </div>
  );
}
