import {
  CalendarDays,
  Check,
  Circle,
  Pencil,
  Trash2,
} from "lucide-react";
import { useState, type FormEvent, type KeyboardEvent } from "react";
import { useTodos } from "../../contexts/useTodos";
import type { Todo, TodoPriority } from "../../reducers/taskReducer";
import { formatTaskDate } from "../../utils/taskUtils";
import Dropdown, {
  type DropdownOption,
} from "../Dropdown";

const priorityOptions: DropdownOption<TodoPriority>[] = [
  { label: "Low", value: "Low", dotClassName: "bg-success" },
  { label: "Medium", value: "Medium", dotClassName: "bg-warning" },
  { label: "High", value: "High", dotClassName: "bg-danger" },
];

type TaskItemProps = {
  todo: Todo;
};

export default function TaskItem({ todo }: TaskItemProps) {
  const { dispatch } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.text);
  const [editPriority, setEditPriority] =
    useState<TodoPriority>(todo.priority);
  const [editError, setEditError] = useState("");
  const priorityStyle = {
    Low: "bg-success/15 text-success",
    Medium: "bg-warning/20 text-warning",
    High: "bg-danger/20 text-danger",
  }[todo.priority];

  const dotStyle = {
    Low: "bg-success",
    Medium: "bg-warning",
    High: "bg-danger",
  }[todo.priority];

  function beginEdit() {
    setEditTitle(todo.text);
    setEditPriority(todo.priority);
    setEditError("");
    setIsEditing(true);
  }

  function cancelEdit() {
    setEditError("");
    setIsEditing(false);
  }

  function saveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = editTitle.trim();

    if (!trimmedTitle) {
      setEditError("Judul tugas tidak boleh kosong.");
      return;
    }

    dispatch({
      type: "EDIT_TASK",
      payload: {
        id: todo.id,
        text: trimmedTitle,
        priority: editPriority,
      },
    });
    setEditError("");
    setIsEditing(false);
  }

  function handleEditKeyDown(event: KeyboardEvent<HTMLFormElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      cancelEdit();
    }
  }

  return (
    <article
      className={`group flex min-h-17 items-center gap-4 rounded-xl border p-4 transition-all duration-300 ${
        todo.completed
          ? "completed-task-card"
          : "border-border/80 bg-surface hover:border-primary/40 hover:bg-surface-hover/90"
      }`}
    >
      <button
        type="button"
        aria-label={
          todo.completed
            ? `Tandai "${todo.text}" sebagai aktif`
            : `Selesaikan "${todo.text}"`
        }
        aria-pressed={todo.completed}
        onClick={() =>
          dispatch({ type: "TOGGLE_TASK", payload: { id: todo.id } })
        }
        className={`flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all duration-300 ${
          todo.completed
            ? "bg-success text-white hover:bg-success/80"
            : "border-2 border-text-muted/80 text-transparent hover:border-primary"
        }`}
      >
        {todo.completed ? (
          <Check size={15} strokeWidth={3} />
        ) : (
          <Circle size={16} />
        )}
      </button>

      {isEditing ? (
        <form
          onSubmit={saveEdit}
          onKeyDown={handleEditKeyDown}
          className="flex min-w-0 flex-1 flex-col gap-2"
        >
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              autoFocus
              value={editTitle}
              onChange={(event) => {
                setEditTitle(event.target.value);
                if (editError) setEditError("");
              }}
              aria-invalid={Boolean(editError)}
              aria-label="Judul tugas"
              className="h-10 min-w-0 flex-1 rounded-control border border-border/50 bg-input px-3 text-sm text-text-primary"
            />
            <Dropdown
              ariaLabel="Ubah prioritas"
              options={priorityOptions}
              defaultValue={todo.priority}
              value={editPriority}
              onValueChange={setEditPriority}
              compact
              className="w-full sm:w-36"
            />
          </div>
          {editError && <p className="text-xs text-danger">{editError}</p>}
          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded-control bg-primary px-3 py-1.5 text-xs font-medium text-white transition-all duration-300 hover:bg-[#4d7bf8]"
            >
              Simpan
            </button>
            <button
              type="button"
              onClick={cancelEdit}
              className="rounded-control border border-border/50 px-3 py-1.5 text-xs text-text-secondary transition-all duration-300 hover:bg-surface-hover"
            >
              Batal
            </button>
          </div>
        </form>
      ) : (
        <p
          className={`min-w-0 flex-1 truncate text-sm ${
            todo.completed
              ? "text-text-muted line-through"
              : "text-text-primary"
          }`}
        >
          {todo.text}
        </p>
      )}

      {!isEditing && (
        <div
          className={`hidden h-7 items-center gap-1.5 rounded-full px-3 text-xs sm:flex ${priorityStyle}`}
        >
          <span className={`h-2 w-2 rounded-full ${dotStyle}`} />
          {todo.priority}
        </div>
      )}

      <div className="hidden min-w-23 items-center gap-2 text-xs text-text-secondary md:flex">
        <CalendarDays size={15} />
        {formatTaskDate(todo.createdAt)}
      </div>

      {!isEditing && (
        <button
          type="button"
          aria-label={`Edit "${todo.text}"`}
          onClick={beginEdit}
          className="shrink-0 cursor-pointer text-text-muted transition-all duration-300 hover:text-primary"
        >
          <Pencil size={16} />
        </button>
      )}

      {!isEditing && (
        <button
          type="button"
          aria-label={`Hapus "${todo.text}"`}
          onClick={() =>
            dispatch({ type: "DELETE_TASK", payload: { id: todo.id } })
          }
          className="shrink-0 cursor-pointer text-text-muted transition-all duration-300 hover:text-danger"
        >
          <Trash2 size={16} />
        </button>
      )}
    </article>
  );
}
