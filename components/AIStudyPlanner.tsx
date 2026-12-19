import { useState } from "react";
import { Loader2, Sparkles, X } from "lucide-react";
import { Task } from "@/types/task";
type Props = { tasks: Task[]; onClose: () => void };
export function AIStudyPlanner({ tasks, onClose }: Props) {
  const [hours, setHours] = useState("2");
  const [plan, setPlan] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const generate = async () => {
    setLoading(true); setError(""); setPlan("");
    try {
      const response = await fetch("/api/ai/study-plan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tasks, availableHours: Number(hours) }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to generate a plan.");
      setPlan(data.plan);
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); }
    finally { setLoading(false); }
  };
  return <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#14251c]/45 p-4">
    <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
      <div className="mb-5 flex items-start justify-between"><div className="flex gap-3"><span className="rounded-xl bg-mint p-3 text-brand"><Sparkles size={21}/></span><div><h2 className="text-lg font-bold">AI study planner</h2><p className="mt-1 text-xs text-muted">Create a realistic plan from your pending assignments.</p></div></div><button onClick={onClose} className="rounded-lg p-2 text-muted hover:bg-canvas"><X size={18}/></button></div>
      <label className="block text-xs font-semibold text-[#53645a]">How many hours can you study today?<select value={hours} onChange={(e) => setHours(e.target.value)} className="mt-2 w-full rounded-xl border border-[#dfe8e1] bg-white px-3 py-3 text-sm outline-none focus:border-brand sm:w-56"><option value="1">1 hour</option><option value="2">2 hours</option><option value="3">3 hours</option><option value="4">4 hours</option><option value="5">5 hours</option><option value="6">6 hours</option></select></label>
      <div className="mt-4 rounded-xl bg-canvas p-4"><p className="mb-2 text-xs font-bold text-[#53645a]">Pending tasks included ({tasks.length})</p>{tasks.length ? <ul className="space-y-1.5">{tasks.slice(0, 6).map((task) => <li key={task.id} className="flex justify-between gap-3 text-xs text-muted"><span>{task.title} · {task.subject}</span><span className="shrink-0">{task.priority}</span></li>)}</ul> : <p className="text-xs text-muted">No pending tasks yet. Add tasks to get a personalized plan.</p>}</div>
      <button onClick={generate} disabled={loading || tasks.length === 0} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-[#2d634a] disabled:cursor-not-allowed disabled:opacity-50">{loading && <Loader2 size={16} className="animate-spin"/>}{loading ? "Creating your plan…" : "Generate study plan"}</button>
      {error && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-xs text-red-700">{error}</p>}
      {plan && <div className="mt-5 rounded-xl border border-[#dcebe0] bg-[#fbfdfb] p-4"><h3 className="mb-3 font-bold">Your study plan</h3><div className="whitespace-pre-wrap text-sm leading-7 text-[#53645a]">{plan}</div></div>}
      <p className="mt-4 text-[10px] leading-5 text-muted">AI-generated suggestions are a starting point. Adjust the schedule to suit your energy and deadlines.</p>
    </div>
  </div>;
}
