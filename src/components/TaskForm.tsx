import { PenLine, Plus } from "lucide-react";
import Dropdown, { type DropdownOption } from "./Dropdown";

const priorityOptions: DropdownOption[] = [
  { label: "Low", value: "Low", dotClassName: "bg-success" },
  { label: "Medium", value: "Medium", dotClassName: "bg-warning" },
  { label: "High", value: "High", dotClassName: "bg-danger" },
];

export default function TaskForm() {
  return (
    <form className="relative flex flex-col gap-3 rounded-xl border border-slate-700/80 bg-surface p-4 sm:flex-row sm:items-center">
      <input
        className="h-12 w-full flex-1 items-center rounded-control border border-border/50 bg-input pl-9 text-text-secondary transition-all duration-300 hover:border-primary/50"
        placeholder="Masukkan judul tugas..."
      />
      <PenLine size={17} className="absolute top-[40%] left-7" />

      <div className="flex items-center gap-3">
        <Dropdown
          ariaLabel="Pilih prioritas"
          label="Priority:"
          options={priorityOptions}
          defaultValue="Medium"
          className="xl:w-42 sm:w-40 sm:flex-none "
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
