'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTodoStore } from '@/application/todoStore';
import { CATEGORIES, Category, Priority } from '@/domain/todo';
import { Search } from 'lucide-react';

export function TodoFilter() {
  const { filter, updateFilter, todos } = useTodoStore();
  const total = todos.length;
  const done = todos.filter((t) => t.completed).length;

  return (
    <div className="space-y-3 mb-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>전체 {total}개</span>
        <span>·</span>
        <span>완료 {done}개</span>
        <span>·</span>
        <span>진행 {total - done}개</span>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="검색..."
          value={filter.search}
          onChange={(e) => updateFilter({ search: e.target.value })}
          className="pl-9"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <Select value={filter.category} onValueChange={(v) => updateFilter({ category: v as Category | 'all' })}>
          <SelectTrigger className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체 카테고리</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filter.priority} onValueChange={(v) => updateFilter({ priority: v as Priority | 'all' })}>
          <SelectTrigger className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체 우선순위</SelectItem>
            <SelectItem value="high">높음</SelectItem>
            <SelectItem value="medium">보통</SelectItem>
            <SelectItem value="low">낮음</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex gap-1">
          {(['all', 'active', 'done'] as const).map((v) => (
            <Button
              key={v}
              variant={filter.completed === v ? 'default' : 'outline'}
              size="sm"
              onClick={() => updateFilter({ completed: v })}
            >
              {v === 'all' ? '전체' : v === 'active' ? '진행중' : '완료'}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
