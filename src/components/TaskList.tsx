import TaskFilter from "./TaskFilter";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const tasks = [
    { title: "Belajar React Context dan useReducer", priority: "Medium" as const, date: "hari ini", completed: false },
    { title: "Setup project React Task Manager", priority: "Low" as const, date: "Kemarin", completed: true },
    { title: "Implementasi fitur search dan filter", priority: "High" as const, date: "Besok", completed: false },
    { title: "Perbaiki bug di tampilan mobile", priority: "Low" as const, date: "12 Jun 2025", completed: false },
    { title: "Review dokumentasi project", priority: "Low" as const, date: "11 Jun 2025", completed: true },
    { title: "Deploy ke production", priority: "High" as const, date: "15 Jun 2025", completed: false },
  ];

  return (
    <section className="relative z-20 mt-8 animate-enter [animation-delay:320ms]">
      <TaskFilter />
      <div className="mt-4 flex flex-col gap-3">
        {tasks.map((task) => (
          <TaskItem key={task.title} {...task} />
        ))}
      </div>
    </section>
  );
}
