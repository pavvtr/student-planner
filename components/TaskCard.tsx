import { CalendarDays, Check, Pencil, Trash2 } from "lucide-react";
import { Task } from "@/types/task";
type Props = { task: Task; onToggle: (id: string, completed: boolean) => void; onEdit: (task: Task) => void; onDelete: (id: string) => void };
const priorityStyle = { High: "bg-red-50 text-red-700", Medium: "bg-amber-50 text-amber-700", Low: "bg-blue-50 text-blue-700" };
export function TaskCard({ task, onToggle, onEdit, onDelete }: Props) {
  const due = new Date(`${task.dueDate}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return <article className={`rounded-xl border p-4 transition ${task.completed ? "border-[#edf0ed] bg-[#fafcfb]" : "border-[#e8eee9] bg-white hover:border-[#c8ddcf]"}`}>
    <div className="flex items-start gap-3">
      <button aria-label={task.completed ? "Mark as pending" : "Mark as completed"} onClick={() => onToggle(task.id, !task.completed)} className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${task.completed ? "border-brand bg-brand text-white" : "border-[#b8c7bd] text-transparent hover:border-brand"}`}><Check size={12}/></button>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2"><h3 className={`text-sm font-semibold ${task.completed ? "text-muted line-through" : "text-ink"}`}>{task.title}</h3><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${priorityStyle[task.priority]}`}>{task.priority}</span></div>
        <p className="mt-1 text-xs text-muted">{task.subject}</p>
        {task.notes && <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#78877e]">{task.notes}</p>}
        <div className="mt-3 flex items-center justify-between"><span className="inline-flex items-center gap-1.5 text-[11px] text-muted"><CalendarDays size={13}/> Due {due}</span><div className="flex gap-1"><button aria-label="Edit task" onClick={() => onEdit(task)} className="rounded-lg p-1.5 text-muted hover:bg-mint hover:text-brand"><Pencil size={14}/></button><button aria-label="Delete task" onClick={() => onDelete(task.id)} className="rounded-lg p-1.5 text-muted hover:bg-red-50 hover:text-red-600"><Trash2 size={14}/></button></div></div>
      </div>
    </div>
  </article>;
}
