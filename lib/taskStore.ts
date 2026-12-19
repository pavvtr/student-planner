import { Task } from "@/types/task";

const today = new Date();
const date = (offset: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

// Simple in-memory demo store. Replace with a database for production.
let tasks: Task[] = [
  { id: "sample-1", title: "Prepare React component notes", subject: "Web Development", dueDate: date(1), priority: "High", completed: false, notes: "Revise props, state and hooks.", createdAt: new Date().toISOString() },
  { id: "sample-2", title: "Solve probability exercises", subject: "Mathematics", dueDate: date(2), priority: "Medium", completed: false, notes: "Complete exercises 1–10.", createdAt: new Date().toISOString() },
  { id: "sample-3", title: "Read database normalization", subject: "DBMS", dueDate: date(4), priority: "Low", completed: true, notes: "", createdAt: new Date().toISOString() },
  { id: "sample-4", title: "Design landing page wireframe", subject: "UI/UX", dueDate: date(6), priority: "Medium", completed: false, notes: "", createdAt: new Date().toISOString() }
];

export const taskStore = {
  getAll: () => [...tasks].sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
  create: (task: Omit<Task, "id" | "createdAt">) => {
    const created: Task = { ...task, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    tasks = [created, ...tasks];
    return created;
  },
  update: (id: string, changes: Partial<Task>) => {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) return null;
    tasks[index] = { ...tasks[index], ...changes, id };
    return tasks[index];
  },
  remove: (id: string) => {
    const before = tasks.length;
    tasks = tasks.filter((task) => task.id !== id);
    return tasks.length !== before;
  }
};
