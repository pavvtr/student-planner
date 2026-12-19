"use client";

import { useMemo, useState } from "react";
import { BookOpen, CalendarDays, CheckCircle2, CircleHelp, ClipboardList, Plus, Sparkles, Target } from "lucide-react";
import { useTasks } from "@/context/TaskContext";
import { Task, TaskInput } from "@/types/task";
import { StatCard } from "@/components/StatCard";
import { TaskCard } from "@/components/TaskCard";
import { TaskForm } from "@/components/TaskForm";
import { AIStudyPlanner } from "@/components/AIStudyPlanner";

type Filter = "All" | "Pending" | "Completed";

export default function HomePage() {
  const { tasks, loading, error, addTask, updateTask, deleteTask, toggleTask } = useTasks();
  const [filter, setFilter] = useState<Filter>("All");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [showAI, setShowAI] = useState(false);

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const visibleTasks = useMemo(() => tasks.filter((task) => filter === "All" || (filter === "Pending" ? !task.completed : task.completed)), [tasks, filter]);

  const submitTask = async (data: TaskInput) => {
    if (editing) await updateTask(editing.id, data);
    else await addTask(data);
    setShowForm(false);
    setEditing(null);
  };

  const editTask = (task: Task) => { setEditing(task); setShowForm(true); };

  return (
    <main className="min-h-screen">
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <aside className="hidden w-60 shrink-0 flex-col rounded-3xl bg-[#193d2d] p-5 text-white shadow-soft lg:flex">
          <div className="mb-10 flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-2"><BookOpen size={22} /></div>
            <div><p className="text-lg font-bold">StudyNest</p><p className="text-xs text-white/60">Your study companion</p></div>
          </div>
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-white/45">Workspace</p>
          <div className="flex items-center gap-3 rounded-xl bg-white/12 px-3 py-3 text-sm font-medium"><ClipboardList size={17}/> My dashboard</div>
          <div className="mt-3 flex items-center gap-3 px-3 py-3 text-sm text-white/65"><CalendarDays size={17}/> Assignments</div>
          <div className="mt-1 flex items-center gap-3 px-3 py-3 text-sm text-white/65"><Target size={17}/> Study goals</div>
          <div className="mt-auto rounded-2xl bg-white/10 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold"><Sparkles size={16}/> Small steps add up</div>
            <p className="text-xs leading-5 text-white/65">A focused 25-minute session is a great place to start.</p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="mb-1 text-sm text-muted">Your personal learning space</p>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Good day, student <span>✦</span></h1>
              <p className="mt-2 text-sm text-muted">Let&apos;s make today productive, one task at a time.</p>
            </div>
            <button onClick={() => { setEditing(null); setShowForm(true); }} className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2d634a]"><Plus size={17}/> Add task</button>
          </header>

          {error && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

          <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total tasks" value={tasks.length} detail="Across all subjects" icon={<ClipboardList size={19}/>} />
            <StatCard label="Pending" value={pending} detail="Ready for your focus" icon={<CalendarDays size={19}/>} />
            <StatCard label="Completed" value={completed} detail="Nice work so far" icon={<CheckCircle2 size={19}/>} />
            <StatCard label="Your progress" value={`${progress}%`} detail="Tasks completed" icon={<Target size={19}/>} />
          </div>

          <div className="mb-6 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
            <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 shadow-soft sm:p-6">
              <div className="mb-4 flex items-center justify-between"><div><h2 className="font-bold">Weekly progress</h2><p className="mt-1 text-xs text-muted">Your task completion snapshot</p></div><span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-brand">This week</span></div>
              <div className="mb-2 flex items-end justify-between"><span className="text-3xl font-bold">{progress}%</span><span className="text-xs text-muted">{completed} of {tasks.length} completed</span></div>
              <div className="h-3 overflow-hidden rounded-full bg-[#edf2ee]"><div className="h-full rounded-full bg-brand transition-all" style={{ width: `${progress}%` }}/></div>
              <p className="mt-4 text-xs text-muted">{pending === 0 ? "Everything is complete. Enjoy your free time!" : `You have ${pending} task${pending === 1 ? "" : "s"} left. Keep going!`}</p>
            </div>
            <button onClick={() => setShowAI(true)} className="group rounded-2xl bg-[#e9f3ec] p-5 text-left transition hover:bg-[#deeee3] sm:p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand shadow-sm"><Sparkles size={20}/></div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand">AI study assistant</p>
              <h2 className="mt-2 text-lg font-bold">Build a study plan that works for you</h2>
              <p className="mt-2 text-sm leading-6 text-[#61756a]">Turn your pending tasks into a realistic, organized study schedule.</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">Create my plan <span className="transition group-hover:translate-x-1">→</span></span>
            </button>
          </div>

          <section className="rounded-2xl border border-[#e8eee9] bg-white p-5 shadow-soft sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div><h2 className="font-bold">Your tasks</h2><p className="mt-1 text-xs text-muted">Keep track of what needs to get done.</p></div>
              <div className="flex rounded-xl bg-canvas p-1">{(["All", "Pending", "Completed"] as Filter[]).map((item) => <button key={item} onClick={() => setFilter(item)} className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${filter === item ? "bg-white text-brand shadow-sm" : "text-muted hover:text-ink"}`}>{item}</button>)}</div>
            </div>
            {loading ? <div className="py-12 text-center text-sm text-muted">Loading your tasks…</div> : visibleTasks.length === 0 ? <div className="py-12 text-center"><CircleHelp className="mx-auto mb-3 text-[#9aaba0]" size={30}/><p className="font-semibold">No tasks in this view</p><p className="mt-1 text-sm text-muted">Add a task to get your planner started.</p></div> : <div className="grid gap-3 md:grid-cols-2">{visibleTasks.map((task) => <TaskCard key={task.id} task={task} onToggle={toggleTask} onEdit={editTask} onDelete={deleteTask}/>)}</div>}
          </section>
          <p className="mt-5 text-center text-xs text-muted">StudyNest · Plan with purpose, learn with confidence.</p>
        </section>
      </div>

      {showForm && <TaskForm initialTask={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSubmit={submitTask}/>}
      {showAI && <AIStudyPlanner tasks={tasks.filter((task) => !task.completed)} onClose={() => setShowAI(false)}/>}
    </main>
  );
}
