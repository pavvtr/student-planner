export type Priority = "Low" | "Medium" | "High";
export type Task = {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  priority: Priority;
  completed: boolean;
  notes?: string;
  createdAt: string;
};
export type TaskInput = Omit<Task, "id" | "createdAt">;
