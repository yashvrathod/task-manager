# Task Manager

A full-stack task manager with AI-powered suggestions. Built as a take-home assignment.

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| **Framework** | Next.js 16 (App Router) | Full-stack in one project — API routes + frontend, easy deploy |
| **UI** | Tailwind CSS v4 + shadcn/ui | Rapid, consistent, accessible components with a polished look |
| **Database** | PostgreSQL via Prisma ORM + Neon | Type-safe queries, great DX with auto-completion, serverless Postgres |
| **Auth** | NextAuth.js v5 (Credentials) | Battle-tested, JWT sessions, simple setup with credentials provider |
| **AI** | Groq API (Mixtral 8x7b) | Free tier, extremely fast inference, excellent structured JSON output |
| **Drag & Drop** | @hello-pangea/dnd | Maintained fork of react-beautiful-dnd, simple API |
| **Dark Mode** | next-themes | Lightweight, SSR-safe, persists preference |

## Features

- **Full CRUD** — Create, read, update, and delete tasks
- **Task fields** — Title, description, due date, priority (Low/Medium/High), status (To Do/In Progress/Done)
- **Filters** — Filter by status or priority
- **Kanban board** — 3-column layout with drag-and-drop between columns
- **AI Suggest** — Type a title, click "AI Suggest", and get an auto-generated description + priority
- **Authentication** — Signup/Login with email + password
- **Dark mode** — Toggle light/dark/system theme
- **Responsive** — Works on mobile and desktop

## Prerequisites

- Node.js 18+
- A PostgreSQL database (free at [Neon](https://neon.tech))
- A Groq API key (free at [console.groq.com](https://console.groq.com))

## Setup

```bash
# 1. Clone and install
cd task-manager
npm install

# 2. Set up environment variables
# Edit .env with your actual values:
#   DATABASE_URL  — your Neon PostgreSQL connection string
#   NEXTAUTH_SECRET — a random string (at least 32 chars)
#   GROQ_API_KEY  — your Groq API key

# 3. Sync database schema
npx prisma db push

# 4. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign up, then start managing tasks.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create account |
| GET | `/api/tasks` | List tasks (query: `?status=TODO&priority=HIGH`) |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| POST | `/api/ai/suggest` | AI suggestion (sends title, returns description + priority) |

## Project Structure

```
src/
├── app/
│   ├── (auth)/login, signup     — Auth pages
│   ├── (dashboard)/dashboard    — Main app
│   ├── api/
│   │   ├── auth/signup          — Registration endpoint
│   │   ├── auth/[...nextauth]   — NextAuth handler
│   │   ├── tasks                — CRUD endpoints
│   │   └── ai/suggest           — AI suggestion endpoint
├── components/
│   ├── ui/                      — shadcn/ui components
│   ├── Navbar, ThemeToggle      — Navigation & dark mode
│   ├── TaskBoard, TaskCard      — Board & card components
│   ├── TaskForm                 — Create/edit dialog
│   ├── FilterBar                — Status/priority filters
│   └── AISuggestButton          — AI trigger button
└── lib/
    ├── auth.ts                  — NextAuth configuration
    └── prisma.ts                — Prisma client singleton
```

## One Thing to Improve

With more time, I'd add **real-time collaboration** using WebSockets or Server-Sent Events so that when multiple users share a workspace (or the same user opens the app in multiple tabs), task updates sync instantly without manual refresh.

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth.js](https://next-auth.js.org)
- [Groq API](https://console.groq.com)
- [@hello-pangea/dnd](https://github.com/hello-pangea/dnd)
- [next-themes](https://github.com/pacocoursey/next-themes)
