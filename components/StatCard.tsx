import { ReactNode } from "react";
type StatCardProps = { label: string; value: string | number; detail: string; icon: ReactNode };
export function StatCard({ label, value, detail, icon }: StatCardProps) {
  return <div className="rounded-2xl border border-[#e8eee9] bg-white p-4 shadow-soft"><div className="mb-4 flex items-center justify-between"><p className="text-xs font-medium text-muted">{label}</p><span className="rounded-xl bg-mint p-2 text-brand">{icon}</span></div><p className="text-2xl font-bold">{value}</p><p className="mt-1 text-xs text-muted">{detail}</p></div>;
}
