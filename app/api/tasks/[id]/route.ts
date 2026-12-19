import { NextResponse } from "next/server";
import { taskStore } from "@/lib/taskStore";

type Context = { params: { id: string } };
export async function PATCH(request: Request, { params }: Context) {
  try {
    const body = await request.json();
    const allowed: Record<string, unknown> = {};
    for (const key of ["title", "subject", "dueDate", "priority", "completed", "notes"]) if (key in body) allowed[key] = body[key];
    const task = taskStore.update(params.id, allowed);
    if (!task) return NextResponse.json({ error: "Task not found." }, { status: 404 });
    return NextResponse.json({ task });
  } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }
}
export async function DELETE(_request: Request, { params }: Context) {
  if (!taskStore.remove(params.id)) return NextResponse.json({ error: "Task not found." }, { status: 404 });
  return NextResponse.json({ success: true });
}
