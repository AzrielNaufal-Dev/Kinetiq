import type { Todo } from "../../reducers/taskReducer";
import TaskItem from "./TaskItem";

type TaskListProps = {
  todos: Todo[];
  emptyTitle: string;
  emptyDescription: string;
};

export default function TaskList({
  todos,
  emptyTitle,
  emptyDescription,
}: TaskListProps) {
  return (
    <div className="mt-4 flex flex-col gap-3">
      {todos.length === 0 ? (
        <div className="rounded-xl border border-border/80 bg-surface p-6 text-center">
          <p className="font-medium text-text-primary">{emptyTitle}</p>
          <p className="mt-1 text-sm text-text-secondary">{emptyDescription}</p>
        </div>
      ) : (
        todos.map((todo) => <TaskItem key={todo.id} todo={todo} />)
      )}
    </div>
  );
}
