import {
  useEffect,
  useReducer,
  useState,
  type PropsWithChildren,
} from "react";
import { initialState, taskReducer } from "../reducers/taskReducer";
import {
  loadTasksFromStorage,
  saveTasksToStorage,
} from "../utils/taskStorage";
import {
  TodoContext,
  type TodoPriorityFilter,
  type TodoSortOption,
  type TodoStatus,
} from "./TodoContext";

export function TodoProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(
    taskReducer,
    initialState,
    loadTasksFromStorage,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [status, setStatus] = useState<TodoStatus>("All");
  const [sortBy, setSortBy] = useState<TodoSortOption>("Newest");
  const [priorityFilter, setPriorityFilter] =
    useState<TodoPriorityFilter>("All");

  useEffect(() => {
    saveTasksToStorage(state.todos);
  }, [state.todos]);

  return (
    <TodoContext.Provider
      value={{
        state,
        dispatch,
        searchQuery,
        setSearchQuery,
        status,
        setStatus,
        sortBy,
        setSortBy,
        priorityFilter,
        setPriorityFilter,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}
