export type Priority = 'high' | 'medium' | 'low';

export type Category = '일상' | '업무' | '개인' | '건강' | '학습';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate?: string;
  createdAt: string;
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: '높음',
  medium: '보통',
  low: '낮음',
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  high: 'destructive',
  medium: 'secondary',
  low: 'outline',
};

export const CATEGORIES: Category[] = ['일상', '업무', '개인', '건강', '학습'];
