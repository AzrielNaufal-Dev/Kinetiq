import "./index.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { Check, Clock3, Flag, Plus } from "lucide-react";
import { useTodos } from "./contexts/useTodos";

function App() {
  const { state } = useTodos();
  const completedCount = state.todos.filter((todo) => todo.completed).length;
  const pendingCount = state.todos.length - completedCount;
  const priorityCounts = {
    High: state.todos.filter((todo) => todo.priority === "High").length,
    Medium: state.todos.filter((todo) => todo.priority === "Medium").length,
    Low: state.todos.filter((todo) => todo.priority === "Low").length,
  };

  return (
    <div className="min-h-screen bg-background text-text-primary lg:grid lg:grid-cols-[188px_minmax(0,1fr)]">
      <Sidebar />

      <main className="min-w-0 px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pb-8 xl:px-8">
        <div className="w-full">
          <Header />

          <section
            className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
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

            <article className="stat-card animate-enter min-w-0 flex-1 [animation-delay:240ms]">
              <div className="relative z-10 w-full">
                <div className="mb-3 flex items-center gap-2">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                    <Flag size={17} strokeWidth={2.5} />
                  </div>
                  <p className="text-sm text-text-secondary">Prioritas</p>
                </div>
                <div className="space-y-1.5">
                  {(
                    [
                      ["High", "bg-danger"],
                      ["Medium", "bg-warning"],
                      ["Low", "bg-success"],
                    ] as const
                  ).map(([label, color]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-3 text-xs"
                    >
                      <span className="flex items-center gap-2 text-text-secondary">
                        <span className={`h-2 w-2 rounded-full ${color}`} />
                        {label}
                      </span>
                      <span className="font-semibold text-text-primary">
                        {priorityCounts[label]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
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
    </div>
  );
}

export default App;
