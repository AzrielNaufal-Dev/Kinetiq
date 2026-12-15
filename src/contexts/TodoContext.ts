import {
  createContext,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { TodoAction, TodoState } from "../reducers/taskReducer";
import type { TodoPriority } from "../reducers/taskReducer";

export type TodoStatus = "All" | "Active" | "Completed";

export type TodoSortOption =
  | "Newest"
  | "Oldest"
  | "Priority: High - Low"
  | "Priority: Low - High"
  | "Title: A - Z"
  | "Title: Z - A";

export type TodoPriorityFilter = "All" | TodoPriority;

export type TodoContextValue = {
  state: TodoState;
  dispatch: Dispatch<TodoAction>;
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  status: TodoStatus;
  setStatus: Dispatch<SetStateAction<TodoStatus>>;
  sortBy: TodoSortOption;
  setSortBy: Dispatch<SetStateAction<TodoSortOption>>;
  priorityFilter: TodoPriorityFilter;
  setPriorityFilter: Dispatch<SetStateAction<TodoPriorityFilter>>;
};

export const TodoContext = createContext<TodoContextValue | null>(null);
