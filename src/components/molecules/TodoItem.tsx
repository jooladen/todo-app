'use client';

import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { PriorityBadge } from '@/components/atoms/PriorityBadge';
import { Todo } from '@/domain/todo';
import { useTodoStore } from '@/application/todoStore';
import { Trash2, CalendarDays } from 'lucide-react';

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const { toggleTodo, deleteTodo } = useTodoStore();
  const today = new Date().toISOString().split('T')[0];
  const isOverdue = todo.dueDate && todo.dueDate < today && !todo.completed;

  return (
    <div className={`flex items-start gap-3 p-4 rounded-lg border bg-card transition-all hover:shadow-sm ${todo.completed ? 'opacity-60' : ''} ${isOverdue ? 'border-red-300 bg-red-50/30 dark:bg-red-950/10' : ''}`}>
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => toggleTodo(todo.id)}
        className="mt-0.5"
      />
      <div className="flex-1 min-w-0">
        <p className={`font-medium truncate ${todo.completed ? 'line-through text-muted-foreground' : ''}`}>
          {todo.title}
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-1.5">
          <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            {todo.category}
          </span>
          <PriorityBadge priority={todo.priority} />
          {todo.dueDate && (
            <span className={`flex items-center gap-1 text-xs ${isOverdue ? 'text-red-500 font-medium' : 'text-muted-foreground'}`}>
              <CalendarDays className="w-3 h-3" />
              {todo.dueDate}
              {isOverdue && ' (기한 초과)'}
            </span>
          )}
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="text-muted-foreground hover:text-destructive shrink-0"
        onClick={() => deleteTodo(todo.id)}
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}
