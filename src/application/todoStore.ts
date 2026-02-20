import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Todo, Priority, Category } from '@/domain/todo';
import initialTodos from '../../mocks/todos.json';

interface TodoFilter {
  category: Category | 'all';
  priority: Priority | 'all';
  completed: 'all' | 'active' | 'done';
  search: string;
}

interface TodoStore {
  todos: Todo[];
  filter: TodoFilter;
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt'>) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  updateFilter: (filter: Partial<TodoFilter>) => void;
  getFilteredTodos: () => Todo[];
}

export const useTodoStore = create<TodoStore>()(
  persist(
    (set, get) => ({
      todos: initialTodos as Todo[],
      filter: {
        category: 'all',
        priority: 'all',
        completed: 'all',
        search: '',
      },

      addTodo: (todo) =>
        set((state) => ({
          todos: [
            ...state.todos,
            {
              ...todo,
              id: Date.now().toString(),
              createdAt: new Date().toISOString().split('T')[0],
            },
          ],
        })),

      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),

      deleteTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((t) => t.id !== id),
        })),

      updateFilter: (filter) =>
        set((state) => ({ filter: { ...state.filter, ...filter } })),

      getFilteredTodos: () => {
        const { todos, filter } = get();
        return todos.filter((todo) => {
          if (filter.category !== 'all' && todo.category !== filter.category) return false;
          if (filter.priority !== 'all' && todo.priority !== filter.priority) return false;
          if (filter.completed === 'active' && todo.completed) return false;
          if (filter.completed === 'done' && !todo.completed) return false;
          if (filter.search && !todo.title.toLowerCase().includes(filter.search.toLowerCase())) return false;
          return true;
        });
      },
    }),
    { name: 'todo-storage' }
  )
);
