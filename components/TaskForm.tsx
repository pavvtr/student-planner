import { FormEvent, useEffect, useState } from "react";
import { X } from "lucide-react";
import { Priority, Task, TaskInput } from "@/types/task";
type Props = { initialTask: Task | null; onClose: () => void; onSubmit: (data: TaskInput) => Promise<void> };
const empty: TaskInput = { title: "", subject: "", dueDate: new Date().toISOString().slice(0, 10), priority: "Medium", completed: false, notes: "" };
export function TaskForm({ initialTask, onClose, onSubmit }: Props) {
  const [form, setForm] = useState<TaskInput>(empty);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  useEffect(() => { if (initialTask) setForm({ title: initialTask.title, subject: initialTask.subject, dueDate: initialTask.dueDate, priority: initialTask.priority, completed: initialTask.completed, notes: initialTask.notes || "" }); else setForm(empty); }, [initialTask]);
  const change = (key: keyof TaskInput, value: string | boolean) => setForm((prev) => ({ ...prev, [key]: value }));
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (form.title.trim().length < 3) return setError("Please enter a task title with at least 3 characters.");
    if (!form.subject.trim()) return setError("Please enter a subject.");
    if (!form.dueDate) return setError("Please choose a due date.");
    setError(""); setSaving(true);
    try { await onSubmit({ ...form, title: form.title.trim(), subject: form.subject.trim(), notes: form.notes?.trim() }); }
    catch { setError("Could not save this task. Please try again."); }
    finally { setSaving(false); }
  };
  const field = "mt-1 w-full rounded-xl border border-[#dfe8e1] bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-[#dceee2]";
  return <div className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-[#14251c]/40 p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <form onSubmit={submit} className="my-8 w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
      <div className="mb-5 flex items-center justify-between"><div><h2 className="text-lg font-bold">{initialTask ? "Edit task" : "Add a new task"}</h2><p className="mt-1 text-xs text-muted">A little planning goes a long way.</p></div><button type="button" onClick={onClose} className="rounded-lg p-2 text-muted hover:bg-canvas"><X size={18}/></button></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-[#53645a] sm:col-span-2">Task title<input className={field} value={form.title} onChange={(e) => change("title", e.target.value)} placeholder="e.g. Complete React assignment" maxLength={90}/></label>
        <label className="text-xs font-semibold text-[#53645a]">Subject<input className={field} value={form.subject} onChange={(e) => change("subject", e.target.value)} placeholder="e.g. Web Development" maxLength={50}/></label>
        <label className="text-xs font-semibold text-[#53645a]">Due date<input type="date" className={field} value={form.dueDate} onChange={(e) => change("dueDate", e.target.value)}/></label>
        <label className="text-xs font-semibold text-[#53645a]">Priority<select className={field} value={form.priority} onChange={(e) => change("priority", e.target.value as Priority)}><option>Low</option><option>Medium</option><option>High</option></select></label>
        <label className="text-xs font-semibold text-[#53645a] sm:col-span-2">Notes (optional)<textarea className={field} rows={3} value={form.notes} onChange={(e) => change("notes", e.target.value)} placeholder="Add a few details…"/></label>
      </div>
      {error && <p role="alert" className="mt-3 text-xs text-red-600">{error}</p>}
      <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={onClose} className="rounded-xl px-4 py-2.5 text-sm font-semibold text-muted hover:bg-canvas">Cancel</button><button disabled={saving} className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2d634a] disabled:opacity-60">{saving ? "Saving…" : initialTask ? "Save changes" : "Add task"}</button></div>
    </form>
  </div>;
}
