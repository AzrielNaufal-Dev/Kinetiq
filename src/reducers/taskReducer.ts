export type Todo = {
  id: string;
  text: string;
  priority: string;
  completed: boolean;
};

export type TodoState = {
  todos: Todo[];
};

export type TodoAction =
  | { type: "ADD_TASK"; playload: string }
  | { type: "EDIT_TASK"; playload: string }
  | { type: "DELETE_TASK"; playload: string }
  | { type: "TOGGLE_TASK"; playload: string }
  | { type: "DELETE_ALL"; playload: string };

export const initialState: TodoState = {
  todos: [],
};

export const useReduder = (state: TodoState, action: TodoAction) => {
  switch (action.type) {
    case "ADD_TASK": {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: action.playload,
        priority: action.playload,
        completed: false,
      };
      return { ...state, todos: [...state.todos, newTodo] };
    }

    case "EDIT_TASK":
      return {};

    case "DELETE_TASK":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.playload),
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.playload
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };

    case "DELETE_ALL":
      return {};

    default:
      return state.todos;
  }
};
