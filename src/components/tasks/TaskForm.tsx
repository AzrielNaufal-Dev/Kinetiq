import { PenLine, Plus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useTodos } from "../../contexts/useTodos";
import type { TodoPriority } from "../../reducers/taskReducer";
import Dropdown, {
  type DropdownOption,
} from "../Dropdown";

const priorityOptions: DropdownOption<TodoPriority>[] = [
  { label: "Low", value: "Low", dotClassName: "bg-success" },
  { label: "Medium", value: "Medium", dotClassName: "bg-warning" },
  { label: "High", value: "High", dotClassName: "bg-danger" },
];

type TaskFormProps = {
  onSubmitted?: () => void;
};

export default function TaskForm({ onSubmitted }: TaskFormProps) {
  const { dispatch } = useTodos();
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TodoPriority>("Medium");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Judul tugas tidak boleh kosong.");
      return;
    }

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: crypto.randomUUID(),
        text: trimmedTitle,
        priority,
      },
    });
    setTitle("");
    setPriority("Medium");
    setError("");
    onSubmitted?.();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex flex-col gap-3 rounded-xl border border-border/80 bg-surface p-4 sm:flex-row sm:items-center"
    >
      <div className="min-w-0 flex-1">
        <div className="relative">
          <input
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (error) setError("");
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "task-title-error" : undefined}
            className="h-12 w-full items-center rounded-control border border-border/50 bg-input pl-9 text-text-secondary transition-all duration-300 hover:border-primary/50"
            placeholder="Masukkan judul tugas..."
          />
          <PenLine
            size={17}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-text-muted"
          />
        </div>
        {error && (
          <p id="task-title-error" className="mt-2 text-xs text-danger">
            {error}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Dropdown
          ariaLabel="Pilih prioritas"
          label="Priority:"
          options={priorityOptions}
          defaultValue="Medium"
          value={priority}
          onValueChange={setPriority}
          className="sm:w-40 sm:flex-none xl:w-42"
        />
        <button
          type="submit"
          className="flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-control bg-primary px-4 text-sm font-medium text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:bg-[#4d7bf8]"
        >
          <Plus size={18} strokeWidth={2.5} />
          <span>Add Task</span>
        </button>
      </div>
    </form>
  );
}
