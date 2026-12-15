import { useTodos } from "../contexts/useTodos";
import { useMemo } from "react";
import type { Todo } from "../reducers/taskReducer";
import TaskFilter from "./TaskFilter";
import TaskItem from "./TaskItem";

const priorityOrder = { High: 3, Medium: 2, Low: 1 };

function formatDate(createdAt: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(createdAt));
}

export default function TaskList() {
  const { state, searchQuery, status, sortBy } = useTodos();
  const visibleTodos = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
    const filteredTodos = state.todos.filter((todo) => {
      const matchesSearch = todo.text
        .toLocaleLowerCase()
        .includes(normalizedQuery);
      const matchesStatus =
        status === "All" ||
        (status === "Active" && !todo.completed) ||
        (status === "Completed" && todo.completed);

      return matchesSearch && matchesStatus;
    });

    return [...filteredTodos].sort((a, b) => {
      switch (sortBy) {
        case "Oldest":
          return (
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );
        case "Priority: High - Low":
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case "Priority: Low - High":
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        case "Title: A - Z":
          return a.text.localeCompare(b.text, "id", { sensitivity: "base" });
        case "Title: Z - A":
          return b.text.localeCompare(a.text, "id", { sensitivity: "base" });
        case "Newest":
        default:
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
      }
    });
  }, [searchQuery, sortBy, state.todos, status]);

  return (
    <section className="relative z-20 mt-8 animate-enter [animation-delay:320ms]">
      <TaskFilter />
      <div className="mt-4 flex flex-col gap-3">
        {visibleTodos.length === 0 ? (
          <div className="rounded-xl border border-slate-700/80 bg-surface p-6 text-center">
            <p className="font-medium text-text-primary">
              {state.todos.length === 0
                ? "Belum ada task"
                : "Tidak ada task yang cocok"}
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              {state.todos.length === 0
                ? "Tambahkan task pertama kamu menggunakan form di atas."
                : "Coba ubah pencarian atau filter status."}
            </p>
          </div>
        ) : (
          visibleTodos.map((task: Todo) => (
            <TaskItem
              key={task.id}
              id={task.id}
              title={task.text}
              priority={task.priority}
              date={formatDate(task.createdAt)}
              completed={task.completed}
            />
          ))
        )}
      </div>
    </section>
  );
}
