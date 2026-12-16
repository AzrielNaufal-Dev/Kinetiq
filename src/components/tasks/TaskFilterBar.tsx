import { Plus } from "lucide-react";
import {
  type TodoPriorityFilter,
  type TodoSortOption,
  type TodoStatus,
} from "../../contexts/TodoContext";
import { useTodos } from "../../contexts/useTodos";
import Dropdown, { type DropdownOption } from "../Dropdown";

const sortOptions: DropdownOption<TodoSortOption>[] = [
  { label: "Newest", value: "Newest" },
  { label: "Oldest", value: "Oldest" },
  {
    label: "Priority: High - Low",
    selectedLabel: "High → Low",
    value: "Priority: High - Low",
  },
  {
    label: "Priority: Low - High",
    selectedLabel: "Low → High",
    value: "Priority: Low - High",
  },
  {
    label: "Title: A - Z",
    selectedLabel: "Title: A → Z",
    value: "Title: A - Z",
  },
  {
    label: "Title: Z - A",
    selectedLabel: "Title: Z → A",
    value: "Title: Z - A",
  },
];

const priorityOptions: DropdownOption<TodoPriorityFilter>[] = [
  { label: "All", value: "All" },
  { label: "High", value: "High", dotClassName: "bg-danger" },
  { label: "Medium", value: "Medium", dotClassName: "bg-warning" },
  { label: "Low", value: "Low", dotClassName: "bg-success" },
];

type TaskFilterBarProps = {
  onAddTask: () => void;
};

export default function TaskFilterBar({ onAddTask }: TaskFilterBarProps) {
  const {
    state,
    status,
    setStatus,
    sortBy,
    setSortBy,
    priorityFilter,
    setPriorityFilter,
  } = useTodos();
  const completedCount = state.todos.filter((todo) => todo.completed).length;
  const activeCount = state.todos.length - completedCount;
  const filters: Array<{ label: TodoStatus; count: number }> = [
    { label: "All", count: state.todos.length },
    { label: "Active", count: activeCount },
    { label: "Completed", count: completedCount },
  ];

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border/80 bg-surface p-3 xl:flex-row xl:items-center xl:justify-between">
      <div className="flex flex-wrap items-center gap-1">
        {filters.map((filter) => (
          <button
            key={filter.label}
            type="button"
            aria-pressed={status === filter.label}
            onClick={() => setStatus(filter.label)}
            className={`flex h-9 cursor-pointer items-center gap-2 rounded-[9px] px-3 text-sm transition-all duration-300 ${
              status === filter.label
                ? "bg-primary font-semibold text-white"
                : "text-text-secondary hover:bg-surface-hover"
            }`}
          >
            {filter.label}
            <span>{filter.count}</span>
          </button>
        ))}
      </div>

      <div className="flex w-full flex-wrap items-center gap-2 xl:w-auto xl:justify-end">
        <Dropdown
          ariaLabel="Filter prioritas"
          label="Priority:"
          options={priorityOptions}
          defaultValue="All"
          value={priorityFilter}
          onValueChange={setPriorityFilter}
          compact
          className="w-[min(100%,9rem)] shrink-0"
        />
        <Dropdown
          ariaLabel="Urutkan tugas"
          label="Sort by:"
          options={sortOptions}
          defaultValue="Newest"
          value={sortBy}
          onValueChange={setSortBy}
          compact
          className="w-[min(100%,15rem)] shrink-0"
        />
        <button
          type="button"
          onClick={onAddTask}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-control bg-primary px-4 text-sm font-medium text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:bg-[#4d7bf8]"
        >
          <Plus size={18} />
          Add Task
        </button>
      </div>
    </div>
  );
}
