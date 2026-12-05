import { CalendarDays, Circle, Trash2 } from "lucide-react";

type TaskItemProps = {
  title: string;
  priority: "Low" | "Medium" | "High";
  date: string;
  completed?: boolean;
};

export default function TaskItem({ title, priority, date, completed = false }: TaskItemProps) {
  const priorityStyle = {
    Low: "bg-success/15 text-success",
    Medium: "bg-warning/20 text-warning",
    High: "bg-danger/20 text-danger",
  }[priority];

  const dotStyle = {
    Low: "bg-success",
    Medium: "bg-warning",
    High: "bg-danger",
  }[priority];

  return (
    <article className="group flex min-h-17 items-center gap-4 rounded-xl border border-slate-700/80 bg-[#1e293b] p-4 transition-all duration-300 hover:border-primary/40 hover:bg-surface-hover/90">
      <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${completed ? "bg-primary text-white" : "border-2 border-text-muted/80 text-transparent"}`}>
        {completed ? <span className="text-[11px]">✓</span> : <Circle size={16} />}
      </div>

      <p className={`min-w-0 flex-1 truncate text-sm ${completed ? "text-slate-500 line-through" : "text-text-primary"}`}>{title}</p>

      <div className={`hidden h-7 items-center gap-1.5 rounded-full px-3 text-xs sm:flex ${priorityStyle}`}>
        <span className={`h-2 w-2 rounded-full ${dotStyle}`} />
        {priority}
      </div>

      <div className="hidden min-w-23 items-center gap-2 text-xs text-text-secondary md:flex">
        <CalendarDays size={15} />
        {date}
      </div>

      <Trash2 size={16} className="shrink-0 text-text-muted transition-all duration-300 group-hover:text-danger" />
    </article>
  );
}
