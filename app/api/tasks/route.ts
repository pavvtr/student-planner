import { NextResponse } from "next/server";
import { taskStore } from "@/lib/taskStore";

export async function GET() {
  return NextResponse.json({ tasks: taskStore.getAll() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title?.trim() || !body.subject?.trim() || !body.dueDate) return NextResponse.json({ error: "Title, subject and due date are required." }, { status: 400 });
    const task = taskStore.create({ title: String(body.title).trim(), subject: String(body.subject).trim(), dueDate: String(body.dueDate), priority: ["Low", "Medium", "High"].includes(body.priority) ? body.priority : "Medium", completed: Boolean(body.completed), notes: String(body.notes || "") });
    return NextResponse.json({ task }, { status: 201 });
  } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }
}
