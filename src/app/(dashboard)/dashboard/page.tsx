"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { DropResult } from "@hello-pangea/dnd";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import FilterBar from "@/components/FilterBar";
import TaskBoard from "@/components/TaskBoard";
import TaskForm from "@/components/TaskForm";

type Task = {
  id: string;
  title: string;
  description: string | null;
  dueDate: string | null;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: "TODO" | "IN_PROGRESS" | "DONE";
  order: number;
};

export default function DashboardPage() {
  const { data: session, status } = useSession();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [createStatus, setCreateStatus] = useState<"TODO" | "IN_PROGRESS" | "DONE">("TODO");

  useEffect(() => {
    if (status === "loading") return;
    if (!session) redirect("/login");
  }, [session, status]);

  const fetchTasks = useCallback(async () => {
    const params = new URLSearchParams();
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (priorityFilter !== "all") params.set("priority", priorityFilter);

    const res = await fetch(`/api/tasks?${params}`);
    if (res.ok) {
      setTasks(await res.json());
    }
    setLoading(false);
  }, [statusFilter, priorityFilter]);

  useEffect(() => {
    if (session) fetchTasks();
  }, [session, fetchTasks]);

  async function handleCreate(data: {
    title: string;
    description: string;
    dueDate: string;
    priority: "LOW" | "MEDIUM" | "HIGH";
    status: "TODO" | "IN_PROGRESS" | "DONE";
  }) {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, status: createStatus }),
    });

    if (res.ok) {
      toast.success("Task created");
      setFormOpen(false);
      fetchTasks();
    } else {
      const err = await res.json();
      toast.error(err.error || "Failed to create task");
    }
  }

  async function handleUpdate(data: {
    title: string;
    description: string;
    dueDate: string;
    priority: "LOW" | "MEDIUM" | "HIGH";
    status: "TODO" | "IN_PROGRESS" | "DONE";
  }) {
    if (!editingTask) return;

    const res = await fetch(`/api/tasks/${editingTask.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      toast.success("Task updated");
      setFormOpen(false);
      setEditingTask(null);
      fetchTasks();
    } else {
      const err = await res.json();
      toast.error(err.error || "Failed to update task");
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Task deleted");
      fetchTasks();
    } else {
      toast.error("Failed to delete task");
    }
  }

  async function handleDragEnd(result: DropResult) {
    if (!result.destination) return;

    const { destination, draggableId } = result;

    const task = tasks.find((t) => t.id === draggableId);
    if (!task) return;

    const newStatus = destination.droppableId as Task["status"];

    const updatedTasks = tasks
      .filter((t) => t.id !== draggableId)
      .concat({ ...task, status: newStatus });

    setTasks(updatedTasks);

    await fetch(`/api/tasks/${draggableId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });

    fetchTasks();
  }

  function openCreateForm(status: "TODO" | "IN_PROGRESS" | "DONE") {
    setCreateStatus(status);
    setEditingTask(null);
    setFormOpen(true);
  }

  function openEditForm(task: Task) {
    setEditingTask(task);
    setCreateStatus(task.status);
    setFormOpen(true);
  }

  if (status === "loading") {
    return (
      <div className="flex min-h-screen flex-col">
        <div className="h-12 border-b bg-background" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-4 sm:px-6 py-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-3">
            <FilterBar
              statusFilter={statusFilter}
              priorityFilter={priorityFilter}
              onStatusChange={(v) => setStatusFilter(v ?? "all")}
              onPriorityChange={(v) => setPriorityFilter(v ?? "all")}
              onClear={() => {
                setStatusFilter("all");
                setPriorityFilter("all");
              }}
            />
          </div>
          {loading ? (
            <div className="text-sm text-muted-foreground py-8">Loading...</div>
          ) : (
            <TaskBoard
              tasks={tasks}
              onDragEnd={handleDragEnd}
              onEdit={openEditForm}
              onDelete={handleDelete}
              onCreateTask={openCreateForm}
            />
          )}
        </div>
      </main>
      <TaskForm
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditingTask(null);
        }}
        task={editingTask}
        onSave={editingTask ? handleUpdate : handleCreate}
      />
    </div>
  );
}
