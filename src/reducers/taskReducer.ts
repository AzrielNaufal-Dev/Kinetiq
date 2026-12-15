export type TodoPriority = "Low" | "Medium" | "High";

export type Todo = {
  id: string;
  text: string;
  priority: TodoPriority;
  completed: boolean;
  createdAt: string;
};

export type TodoState = {
  todos: Todo[];
};

export type TodoAction =
  | {
      type: "ADD_TASK";
      payload: Pick<Todo, "id" | "text" | "priority">;
    }
  | {
      type: "EDIT_TASK";
      payload: Pick<Todo, "id"> & Partial<Pick<Todo, "text" | "priority">>;
    }
  | { type: "DELETE_TASK"; payload: { id: string } }
  | { type: "TOGGLE_TASK"; payload: { id: string } }
  | { type: "DELETE_ALL" };

export const initialState: TodoState = {
  todos: [],
};

export function taskReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case "ADD_TASK": {
      const newTodo: Todo = {
        ...action.payload,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      return { ...state, todos: [...state.todos, newTodo] };
    }

    case "EDIT_TASK":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id ? { ...todo, ...action.payload } : todo,
        ),
      };

    case "DELETE_TASK":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload.id),
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };

    case "DELETE_ALL":
      return { ...state, todos: [] };

    default:
      return state;
  }
}
