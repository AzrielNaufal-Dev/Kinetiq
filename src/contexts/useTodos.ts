import { useContext } from "react";
import { TodoContext } from "./TodoContext";
import type { TodoContextValue } from "./TodoContext";

export function useTodos(): TodoContextValue {
  const context = useContext(TodoContext);

  if (context === null) {
    throw new Error("useTodos must be used within a TodoProvider");
  }

  return context;
}
