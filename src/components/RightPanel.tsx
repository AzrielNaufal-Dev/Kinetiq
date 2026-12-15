import { useTodos } from "../contexts/useTodos";

export default function RightPanel() {
  const { state } = useTodos();
  const priorities = [
    {
      label: "High",
      count: state.todos.filter((todo) => todo.priority === "High").length,
      color: "bg-danger",
    },
    {
      label: "Medium",
      count: state.todos.filter((todo) => todo.priority === "Medium").length,
      color: "bg-warning",
    },
    {
      label: "Low",
      count: state.todos.filter((todo) => todo.priority === "Low").length,
      color: "bg-success",
    },
  ];

  return (
    <aside className="border-t border-border/60 bg-background px-6 pt-8 pb-24 md:px-8 xl:border-t-0 xl:border-l xl:px-5 xl:pb-8">
      <section className="animate-enter mt-4 rounded-xl border border-slate-700/80 bg-[#1e293b] p-4 [animation-delay:280ms]">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-surface text-xs text-text-secondary">
            ⚑
          </span>
          Prioritas
        </h2>
        <div className="mt-3 space-y-2.5">
          {priorities.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
              <span className="flex-1 text-text-secondary">{item.label}</span>
              <span className="w-5 text-right text-text-primary">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}
