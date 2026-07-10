"use client";

import { DragDropContext, Droppable, DropResult } from "@hello-pangea/dnd";
import { Plus } from "lucide-react";
import TaskCard from "@/components/TaskCard";

type Task = {
  id: string;
  title: string;
  description: string | null;
  dueDate: string | null;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: "TODO" | "IN_PROGRESS" | "DONE";
  order: number;
};

const columns = [
  { id: "TODO", title: "To do" },
  { id: "IN_PROGRESS", title: "In progress" },
  { id: "DONE", title: "Done" },
];

interface TaskBoardProps {
  tasks: Task[];
  onDragEnd: (result: DropResult) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onCreateTask: (status: "TODO" | "IN_PROGRESS" | "DONE") => void;
}

export default function TaskBoard({
  tasks,
  onDragEnd,
  onEdit,
  onDelete,
  onCreateTask,
}: TaskBoardProps) {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 gap-0 md:grid-cols-3 md:gap-4">
        {columns.map((col) => {
          const columnTasks = tasks
            .filter((t) => t.status === col.id)
            .sort((a, b) => a.order - b.order);

          return (
            <div key={col.id} className="flex flex-col">
              <div className="px-1 py-2 border-b border-border md:border-b-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {col.title}
                  </h3>
                  <span className="text-xs text-muted-foreground">{columnTasks.length}</span>
                </div>
              </div>
              <Droppable droppableId={col.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`flex-1 min-h-[120px] transition-colors ${
                      snapshot.isDraggingOver ? "bg-muted/50" : ""
                    }`}
                  >
                    {columnTasks.length === 0 && !snapshot.isDraggingOver && (
                      <div className="flex items-center justify-center py-8">
                        <p className="text-xs text-muted-foreground">No tasks</p>
                      </div>
                    )}
                    {columnTasks.map((task, index) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        index={index}
                        onEdit={onEdit}
                        onDelete={onDelete}
                      />
                    ))}
                    {provided.placeholder}
                    <button
                      onClick={() => onCreateTask(col.id as "TODO" | "IN_PROGRESS" | "DONE")}
                      className="flex items-center gap-1 px-1 py-2 w-full text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Plus className="h-3 w-3" />
                      Add task
                    </button>
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
}
