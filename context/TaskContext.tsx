"use client";

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";
import { Task, TaskInput } from "@/types/task";

type TaskContextValue = {
  tasks: Task[]; loading: boolean; error: string;
  addTask: (task: TaskInput) => Promise<void>;
  updateTask: (id: string, changes: Partial<TaskInput>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTask: (id: string, completed: boolean) => Promise<void>;
};
const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const request = useCallback(async (url: string, options?: RequestInit) => {
    const response = await fetch(url, { ...options, headers: { "Content-Type": "application/json", ...(options?.headers || {}) } });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed");
    return data;
  }, []);

  const refresh = useCallback(async () => {
    try { setError(""); const data = await request("/api/tasks"); setTasks(data.tasks); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not load tasks."); }
    finally { setLoading(false); }
  }, [request]);

  useEffect(() => { refresh(); }, [refresh]);

  const addTask = async (task: TaskInput) => { const data = await request("/api/tasks", { method: "POST", body: JSON.stringify(task) }); setTasks((prev) => [data.task, ...prev]); };
  const updateTask = async (id: string, changes: Partial<TaskInput>) => { const data = await request(`/api/tasks/${id}`, { method: "PATCH", body: JSON.stringify(changes) }); setTasks((prev) => prev.map((task) => task.id === id ? data.task : task)); };
  const deleteTask = async (id: string) => { await request(`/api/tasks/${id}`, { method: "DELETE" }); setTasks((prev) => prev.filter((task) => task.id !== id)); };
  const toggleTask = async (id: string, completed: boolean) => updateTask(id, { completed });

  return <TaskContext.Provider value={{ tasks, loading, error, addTask, updateTask, deleteTask, toggleTask }}>{children}</TaskContext.Provider>;
}
export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used inside TaskProvider");
  return context;
}
