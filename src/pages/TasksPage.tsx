import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import Header from "../components/layout/Header";
import TaskFilterBar from "../components/tasks/TaskFilterBar";
import TaskForm from "../components/tasks/TaskForm";
import TaskList from "../components/tasks/TaskList";
import { useTodos } from "../contexts/useTodos";
import { getVisibleTodos } from "../utils/taskUtils";

const PAGE_SIZE = 10;

export default function TasksPage() {
  const {
    state,
    searchQuery,
    status,
    sortBy,
    priorityFilter,
  } = useTodos();
  const [isAdding, setIsAdding] = useState(false);
  const [pagination, setPagination] = useState({
    filterKey: "",
    page: 1,
  });
  const visibleTodos = useMemo(
    () =>
      getVisibleTodos(state.todos, {
        searchQuery,
        status,
        priorityFilter,
        sortBy,
      }),
    [priorityFilter, searchQuery, sortBy, state.todos, status],
  );
  const totalPages = Math.max(1, Math.ceil(visibleTodos.length / PAGE_SIZE));
  const filterKey = `${status}|${priorityFilter}|${sortBy}|${searchQuery}`;
  const currentPage =
    pagination.filterKey === filterKey
      ? Math.min(pagination.page, totalPages)
      : 1;
  const paginatedTodos = visibleTodos.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const startItem =
    visibleTodos.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(currentPage * PAGE_SIZE, visibleTodos.length);

  function setPage(nextPage: number) {
    setPagination({ filterKey, page: nextPage });
  }

  return (
    <div className="w-full">
      <Header
        title="All Tasks"
        subtitle="Kelola semua tugasmu secara mendalam"
      />

      <section className="mt-8 animate-enter [animation-delay:120ms]">
        <TaskFilterBar onAddTask={() => setIsAdding(true)} />

        {isAdding && (
          <div className="mt-4">
            <TaskForm onSubmitted={() => setIsAdding(false)} />
          </div>
        )}

        <TaskList
          todos={paginatedTodos}
          emptyTitle={
            state.todos.length === 0
              ? "Belum ada task"
              : "Tidak ada task yang cocok"
          }
          emptyDescription={
            state.todos.length === 0
              ? "Tambahkan task pertama kamu menggunakan tombol Add Task."
              : "Coba ubah pencarian, status, atau filter prioritas."
          }
        />

        <div className="mt-4 flex flex-col items-center justify-between gap-3 text-sm text-text-secondary sm:flex-row">
          <p>
            Showing {startItem}-{endItem} of {visibleTodos.length} tasks
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage(Math.max(1, currentPage - 1))}
              className="flex h-9 cursor-pointer items-center gap-1 rounded-control border border-border/60 px-3 transition-all duration-300 hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Prev
            </button>
            <span className="min-w-16 text-center">
              {currentPage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
              className="flex h-9 cursor-pointer items-center gap-1 rounded-control border border-border/60 px-3 transition-all duration-300 hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
