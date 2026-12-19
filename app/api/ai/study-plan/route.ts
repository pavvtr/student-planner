import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { tasks, availableHours } = await request.json();
    if (!Array.isArray(tasks) || tasks.length === 0) return NextResponse.json({ error: "Add at least one pending task before generating a plan." }, { status: 400 });
    const hours = Math.min(12, Math.max(1, Number(availableHours) || 2));
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Gemini API key is missing. Add GEMINI_API_KEY to .env.local and restart the server." }, { status: 503 });

    const taskSummary = tasks.slice(0, 20).map((t: { title: string; subject: string; dueDate: string; priority: string }) =>
      `- ${t.title} | Subject: ${t.subject} | Due: ${t.dueDate} | Priority: ${t.priority}`).join("\n");

    const prompt = `You are a supportive academic study coach. Create a practical study schedule for a student with ${hours} available study hours today. Use the tasks below. Prioritize high priority and nearest deadlines. Include short breaks, a clear time allocation, and one realistic tip. Do not invent task details. Format with headings and bullet points.\n\nPending tasks:\n${taskSummary}`;
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + apiKey, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.4, maxOutputTokens: 900 } })
    });
    const result = await response.json();
    if (!response.ok) return NextResponse.json({ error: result.error?.message || "Gemini request failed. Check your API key and try again." }, { status: 502 });
    const plan = result.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("\n").trim();
    if (!plan) return NextResponse.json({ error: "Gemini returned an empty response. Please try again." }, { status: 502 });
    return NextResponse.json({ plan });
  } catch {
    return NextResponse.json({ error: "Could not generate a study plan. Please try again." }, { status: 500 });
  }
}
