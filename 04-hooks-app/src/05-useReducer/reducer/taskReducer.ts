import * as z from 'zod/v4';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TaskState {
  todos: Todo[];
  length: number;
  completed: number;
  pending: number;
}

export type TaskAction =
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: number }
  | { type: 'DELETE_TODO'; payload: number };

const TodoSchema = z.object({
  id: z.number(),
  text: z.string(),
  completed: z.boolean(),
});

const TaskStateScheme = z.object({
  todos: z.array(TodoSchema),
  length: z.number(),
  completed: z.number(),
  pending: z.number(),
});

export const getTasksInitialState = (): TaskState => {
  const localStorageState = localStorage.getItem('tasks-state');

  const initialState = {
    todos: [],
    length: 0,
    completed: 0,
    pending: 0,
  };

  if (!localStorageState) {
    return initialState;
  }

  // Validar con Zod
  const result = TaskStateScheme.safeParse(JSON.parse(localStorageState));

  if (result.error) {
    console.log(result.error);
    return initialState;
  }

  return result.data;
};

export const taskReducer = (
  state: TaskState,
  action: TaskAction,
): TaskState => {
  switch (action.type) {
    case 'ADD_TODO': {
      const newTodo: Todo = {
        id: Date.now(),
        text: action.payload.trim(),
        completed: false,
      };

      return {
        ...state,
        todos: [...state.todos, newTodo],
        length: state.todos.length + 1,
        pending: state.todos.length + 1,
      };
    }
    case 'DELETE_TODO': {
      const currentTodos = state.todos.filter(
        (todo) => todo.id !== action.payload,
      );

      const completedTodos = currentTodos.filter(
        (todo) => todo.completed,
      ).length;
      const pendingTodos = currentTodos.filter(
        (todo) => !todo.completed,
      ).length;

      return {
        ...state,
        todos: currentTodos,
        length: currentTodos.length,
        completed: completedTodos,
        pending: pendingTodos,
      };
    }
    case 'TOGGLE_TODO': {
      const updatedTodos = state.todos.map((todo) => {
        if (todo.id === action.payload) {
          return { ...todo, completed: !todo.completed };
        }

        return todo;
      });
      const completedTodos = updatedTodos.filter(
        (todo) => todo.completed,
      ).length;
      const pendingTodos = updatedTodos.length - completedTodos;

      return {
        ...state,
        todos: updatedTodos,
        completed: completedTodos,
        pending: pendingTodos,
      };
    }

    default:
      return state;
  }
};
