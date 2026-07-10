"use client";

import { Draggable } from "@hello-pangea/dnd";
import { format } from "date-fns";
import { Pencil, Trash2, GripVertical } from "lucide-react";
import { useState } from "react";

type Task = {
  id: string;
  title: string;
  description: string | null;
  dueDate: string | null;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: "TODO" | "IN_PROGRESS" | "DONE";
  order: number;
};

const priorityColor: Record<string, string> = {
  LOW: "bg-green-500",
  MEDIUM: "bg-amber-500",
  HIGH: "bg-red-500",
};

interface TaskCardProps {
  task: Task;
  index: number;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, index, onEdit, onDelete }: TaskCardProps) {
  const [hovering, setHovering] = useState(false);

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className={`border-b border-border py-2.5 px-1 transition-colors ${
            snapshot.isDragging ? "bg-muted" : "hover:bg-muted/50"
          }`}
        >
          <div className="flex items-start gap-2">
            <div
              {...provided.dragHandleProps}
              className="mt-0.5 shrink-0 cursor-grab active:cursor-grabbing text-muted-foreground/30 hover:text-muted-foreground transition-colors"
            >
              <GripVertical className="h-3.5 w-3.5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-2">
                <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${priorityColor[task.priority]}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <span className={`text-sm ${task.status === "DONE" ? "line-through text-muted-foreground" : "text-foreground"}`}>
                      {task.title}
                    </span>
                    <div className={`flex shrink-0 gap-1 transition-opacity ${hovering || snapshot.isDragging ? "opacity-100" : "opacity-0"}`}>
                      <button className="h-6 w-6 flex items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors" onClick={() => onEdit(task)}>
                        <Pencil className="h-3 w-3" />
                      </button>
                      <button className="h-6 w-6 flex items-center justify-center rounded text-muted-foreground hover:text-destructive hover:bg-muted transition-colors" onClick={() => onDelete(task.id)}>
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  {task.description && (
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{task.description}</p>
                  )}
                  {task.dueDate && (
                    <p className="text-xs text-muted-foreground/70 mt-0.5">
                      {format(new Date(task.dueDate), "MMM d")}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
