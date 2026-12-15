import Dropdown, { type DropdownOption } from "./Dropdown";
import { useTodos } from "../contexts/useTodos";
import type {
  TodoSortOption,
  TodoStatus,
} from "../contexts/TodoContext";

const sortOptions: DropdownOption<TodoSortOption>[] = [
  { label: "Newest", value: "Newest" },
  { label: "Oldest", value: "Oldest" },
  { label: "Priority: High - Low", value: "Priority: High - Low" },
  { label: "Priority: Low - High", value: "Priority: Low - High" },
  { label: "Title: A - Z", value: "Title: A - Z" },
  { label: "Title: Z - A", value: "Title: Z - A" },
];

export default function TaskFilter() {
  const { state, status, setStatus, sortBy, setSortBy } = useTodos();
  const completedCount = state.todos.filter((todo) => todo.completed).length;
  const activeCount = state.todos.length - completedCount;
  const filters: Array<{ label: TodoStatus; count: number }> = [
    { label: "All", count: state.todos.length },
    { label: "Active", count: activeCount },
    { label: "Completed", count: completedCount },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-1 rounded-xl border border-border/40 bg-surface p-1.5">
        {filters.map((filter) => (
          <div
            key={filter.label}
            className={`flex h-9 items-center gap-2 rounded-[9px] text-sm transition-all duration-300 ${
              status === filter.label
                ? "bg-primary font-semibold text-white"
                : "text-text-secondary hover:bg-surface-hover"
            }`}
          >
            <button
              type="button"
              aria-pressed={status === filter.label}
              onClick={() => setStatus(filter.label)}
              className="flex cursor-pointer gap-2 px-3 py-1"
            >
              {filter.label}
              <span>{filter.count}</span>  
            </button>
          </div>
        ))}
      </div>

      <div className="flex h-10 items-center gap-2 text-xs text-text-secondary">
        <span>Sort by:</span>
        <Dropdown
          ariaLabel="Urutkan tugas"
          options={sortOptions}
          defaultValue="Newest"
          value={sortBy}
          onValueChange={setSortBy}
          compact
          className="w-[min(170px,calc(100vw-8rem))]"
        />
      </div>
    </div>
  );
}
