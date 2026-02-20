import { AddTodoForm } from '@/components/molecules/AddTodoForm';
import { TodoFilter } from '@/components/organisms/TodoFilter';
import { TodoList } from '@/components/organisms/TodoList';
import { CheckSquare } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2 rounded-xl bg-primary/10">
              <CheckSquare className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">할일 관리</h1>
          </div>
          <p className="text-sm text-muted-foreground ml-1">
            오늘도 하나씩 해나가요
          </p>
        </header>
        <main>
          <AddTodoForm />
          <TodoFilter />
          <TodoList />
        </main>
      </div>
    </div>
  );
}
