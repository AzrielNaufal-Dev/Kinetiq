import { ChevronDown, PenLine, Plus } from "lucide-react";

export default function TaskForm() {
  return (
    <form className="flex flex-col gap-3 rounded-xl border border-slate-700/80 bg-surface p-4 sm:flex-row sm:items-center relative">
      <input
        className="h-12 w-full flex-1 items-center gap-3 rounded-control border border-border/50 bg-input pl-9 text-text-secondary transition-all duration-300 hover:border-primary/50"
        placeholder="Masukkan judul tugas..."
      />
      <PenLine size={17} className="absolute top-[40%] left-7"/>

      <div className="flex items-center gap-3">
        <div className="flex h-12 flex-1 items-center justify-center gap-2 rounded-control border border-border/50 bg-input px-3 text-xs text-text-secondary transition-all duration-300 hover:border-primary/50 sm:w-40 sm:flex-none">
          <span>Prioritas:</span>
          <span className="flex items-center gap-1 font-medium text-text-primary">
            <span className="h-2 w-2 rounded-full bg-warning" />
            Medium
          </span>
          <ChevronDown size={15} />
        </div>
        <button className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-control bg-primary px-4 text-sm font-medium text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:bg-[#4d7bf8] cursor-pointer">
          <Plus size={18} strokeWidth={2.5} />
          <span>Add Task</span>
        </button>
      </div>
    </form>
  );
}
