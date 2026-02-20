'use client';

import { useTodoStore } from '@/application/todoStore';
import { TodoItem } from '@/components/molecules/TodoItem';
import { ClipboardList } from 'lucide-react';

export function TodoList() {
  const { getFilteredTodos } = useTodoStore();
  const todos = getFilteredTodos();

  const activeTodos = todos.filter((t) => !t.completed);
  const doneTodos = todos.filter((t) => t.completed);

  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
        <ClipboardList className="w-12 h-12 mb-3 opacity-30" />
        <p className="text-sm">할일이 없습니다</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {activeTodos.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3">
            남은 할일 ({activeTodos.length})
          </h2>
          <div className="space-y-2">
            {activeTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </div>
        </section>
      )}
      {doneTodos.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3">
            완료 ({doneTodos.length})
          </h2>
          <div className="space-y-2">
            {doneTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
