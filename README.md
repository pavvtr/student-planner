# StudyNest

A personal study planner to track assignments, monitor weekly progress, and generate an AI-powered study plan from your pending tasks.

## Features

- Dashboard with total, pending, and completed task stats
- Weekly progress bar showing completion percentage
- Add, edit, delete, and complete tasks
- Task details: subject, description, priority (High / Medium / Low), due date
- Filter tasks by All / Pending / Completed
- AI study assistant (Gemini) that turns pending tasks into an organized study schedule
- Sidebar sections: My dashboard, Assignments, Study goals

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS
- Google Gemini API

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/pavvtr/student-planner.git
cd student-planner
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example file and add your own Gemini API key:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Then edit `.env.local`:

```
GEMINI_API_KEY=your_key_here
```

Get a key from [Google AI Studio](https://aistudio.google.com/apikey). Never commit `.env.local`.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/          Pages and routes
components/   Reusable UI components
context/      Shared app state
lib/          Helpers and utilities
types/        TypeScript types
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Create production build  |
| `npm start`     | Run production build     |
| `npm run lint`  | Run linter               |

## Environment Variables

| Variable         | Description                    |
| ---------------- | ------------------------------ |
| `GEMINI_API_KEY` | Gemini API key (server-side only) |

## Author

[pavvtr](https://github.com/pavvtr)
