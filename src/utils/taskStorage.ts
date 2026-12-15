import type { Todo, TodoState } from "../reducers/taskReducer";

export const TASK_STORAGE_KEY = "kinetiq_tasks";

function isTodo(value: unknown): value is Todo {
  if (!value || typeof value !== "object") return false;

  const todo = value as Partial<Todo>;
  return (
    typeof todo.id === "string" &&
    typeof todo.text === "string" &&
    (todo.priority === "Low" ||
      todo.priority === "Medium" ||
      todo.priority === "High") &&
    typeof todo.completed === "boolean" &&
    typeof todo.createdAt === "string"
  );
}

export function loadTasksFromStorage(): TodoState {
  try {
    const storedTasks = window.localStorage.getItem(TASK_STORAGE_KEY);
    if (!storedTasks) return { todos: [] };

    const parsedTasks: unknown = JSON.parse(storedTasks);
    if (!Array.isArray(parsedTasks) || !parsedTasks.every(isTodo)) {
      throw new Error("Stored tasks have an invalid structure");
    }

    return { todos: parsedTasks };
  } catch (error) {
    console.warn("Kinetiq could not load tasks from localStorage.", error);
    try {
      window.localStorage.removeItem(TASK_STORAGE_KEY);
    } catch (removeError) {
      console.warn(
        "Kinetiq could not remove invalid task data from localStorage.",
        removeError,
      );
    }
    return { todos: [] };
  }
}

export function saveTasksToStorage(todos: Todo[]) {
  try {
    window.localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.warn("Kinetiq could not save tasks to localStorage.", error);
  }
}
