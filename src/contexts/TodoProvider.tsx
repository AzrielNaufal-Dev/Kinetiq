import { useReducer, useState, type PropsWithChildren } from "react";
import { initialState, taskReducer } from "../reducers/taskReducer";
import {
  TodoContext,
  type TodoSortOption,
  type TodoStatus,
} from "./TodoContext";

export function TodoProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(taskReducer, initialState);
  const [searchQuery, setSearchQuery] = useState("");
  const [status, setStatus] = useState<TodoStatus>("All");
  const [sortBy, setSortBy] = useState<TodoSortOption>("Newest");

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
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}
