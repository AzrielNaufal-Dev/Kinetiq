import type {
  TodoPriorityFilter,
  TodoSortOption,
  TodoStatus,
} from "../contexts/TodoContext";
import type { Todo } from "../reducers/taskReducer";

const priorityOrder = { High: 3, Medium: 2, Low: 1 };

type GetVisibleTodosOptions = {
  searchQuery: string;
  status: TodoStatus;
  priorityFilter: TodoPriorityFilter;
  sortBy: TodoSortOption;
};

export function formatTaskDate(createdAt: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(createdAt));
}

export function getVisibleTodos(
  todos: Todo[],
  {
    searchQuery,
    status,
    priorityFilter,
    sortBy,
  }: GetVisibleTodosOptions,
) {
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.text
      .toLocaleLowerCase()
      .includes(normalizedQuery);
    const matchesStatus =
      status === "All" ||
      (status === "Active" && !todo.completed) ||
      (status === "Completed" && todo.completed);
    const matchesPriority =
      priorityFilter === "All" || todo.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return [...filteredTodos].sort((a, b) => {
    switch (sortBy) {
      case "Oldest":
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      case "Priority: High - Low":
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case "Priority: Low - High":
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      case "Title: A - Z":
        return a.text.localeCompare(b.text, "id", { sensitivity: "base" });
      case "Title: Z - A":
        return b.text.localeCompare(a.text, "id", { sensitivity: "base" });
      case "Newest":
      default:
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }
  });
}
