import "./index.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import RightPanel from "./components/RightPanel";
import { Check, Clock3, Plus } from "lucide-react";
import { useTodos } from "./contexts/useTodos";

function App() {
  const { state } = useTodos();
  const completedCount = state.todos.filter((todo) => todo.completed).length;
  const pendingCount = state.todos.length - completedCount;

  return (
    <div className="min-h-screen bg-background text-text-primary lg:grid lg:grid-cols-[188px_minmax(0,1fr)] xl:grid-cols-[188px_minmax(0,1fr)_240px]">
      <Sidebar />

      <main className="min-w-0 px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pb-8 xl:px-8">
        <div className="mx-auto max-w-7xl">
          <Header />

          <section
            className="mt-8 grid gap-4 md:grid-cols-3"
            aria-label="Task summary"
          >
            <article className="stat-card animate-enter min-w-0 flex-1">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-primary text-white">
                <Check size={21} strokeWidth={3} />
              </div>
              <div className="relative z-10 min-w-0">
                <p className="text-sm text-text-secondary">Total Tasks</p>
                <p className="mt-1 text-2xl font-bold">{state.todos.length}</p>
              </div>
              <svg
                className="chart-line chart-line-blue"
                viewBox="0 0 160 64"
                fill="none"
                aria-hidden="true"
              >
                <path d="M0 54C18 54 25 43 42 45C60 47 64 29 82 31C100 33 105 17 122 20C139 23 145 10 160 8" />
              </svg>
            </article>

            <article className="stat-card animate-enter min-w-0 flex-1 [animation-delay:80ms]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-success text-white">
                <Check size={22} strokeWidth={3} />
              </div>
              <div className="relative z-10 min-w-0">
                <p className="text-sm text-text-secondary">Completed</p>
                <p className="mt-1 text-2xl font-bold">{completedCount}</p>
              </div>
              <svg
                className="chart-line chart-line-cyan"
                viewBox="0 0 160 64"
                fill="none"
                aria-hidden="true"
              >
                <path d="M0 56C15 56 26 48 40 50C55 52 62 40 78 42C94 44 101 28 117 30C133 32 142 17 160 14" />
              </svg>
            </article>

            <article className="stat-card animate-enter min-w-0 flex-1 [animation-delay:160ms]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-warning text-white">
                <Clock3 size={21} strokeWidth={2.5} />
              </div>
              <div className="relative z-10 min-w-0">
                <p className="text-sm text-text-secondary">Pending</p>
                <p className="mt-1 text-2xl font-bold">{pendingCount}</p>
              </div>
              <svg
                className="chart-line chart-line-orange"
                viewBox="0 0 160 64"
                fill="none"
                aria-hidden="true"
              >
                <path d="M0 50C17 52 26 38 43 36C60 34 68 49 85 45C102 41 108 24 125 22C141 20 149 12 160 10" />
              </svg>
            </article>
          </section>

          <section className="animate-enter relative z-30 mt-8 [animation-delay:240ms]">
            <div className="mb-4 flex items-center gap-3 text-base font-medium">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-white shadow-lg shadow-primary/20">
                <Plus size={18} strokeWidth={2.5} />
              </div>
              <h2>Tambah Task Baru</h2>
            </div>
            <TaskForm />
          </section>

          <TaskList />
        </div>
      </main>

      <RightPanel />
    </div>
  );
}

export default App;
