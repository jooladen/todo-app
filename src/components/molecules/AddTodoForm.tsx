'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTodoStore } from '@/application/todoStore';
import { Priority, Category, CATEGORIES } from '@/domain/todo';
import { Plus } from 'lucide-react';

export function AddTodoForm() {
  const { addTodo } = useTodoStore();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<Category>('일상');
  const [dueDate, setDueDate] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTodo({ title: title.trim(), priority, category, dueDate: dueDate || undefined, completed: false });
    setTitle('');
    setDueDate('');
    setIsOpen(false);
  };

  return (
    <div className="mb-6">
      {!isOpen ? (
        <Button onClick={() => setIsOpen(true)} className="w-full" variant="outline">
          <Plus className="w-4 h-4 mr-2" />
          새 할일 추가
        </Button>
      ) : (
        <form onSubmit={handleSubmit} className="p-4 border rounded-lg bg-card space-y-3">
          <Input
            placeholder="할일을 입력하세요..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
              <SelectTrigger>
                <SelectValue placeholder="우선순위" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">높음</SelectItem>
                <SelectItem value="medium">보통</SelectItem>
                <SelectItem value="low">낮음</SelectItem>
              </SelectContent>
            </Select>
            <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
              <SelectTrigger>
                <SelectValue placeholder="카테고리" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="col-span-2 sm:col-span-1"
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" className="flex-1">추가</Button>
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>취소</Button>
          </div>
        </form>
      )}
    </div>
  );
}
