---
name: todo-app-components
description: 컴포넌트 패턴과 shadcn/ui 사용법. Use when creating new components, adding UI elements, or styling.
---

# Todo App Components

## 현재 컴포넌트 구조

```
atoms/
  PriorityBadge.tsx     # 우선순위 배지

molecules/
  TodoItem.tsx          # 단일 할일 항목 (체크박스 + 배지 + 삭제)
  AddTodoForm.tsx       # 할일 추가 폼 (토글 + 입력 + 셀렉트)

organisms/
  TodoList.tsx          # 전체 목록 (진행중/완료 섹션 분리)
  TodoFilter.tsx        # 필터 바 (검색 + 카테고리 + 우선순위 + 상태)

ui/ (shadcn/ui 자동 생성)
  button, input, checkbox, badge, select, card, dialog
```

## 새 컴포넌트 추가 패턴

### Atom 예시
```tsx
// src/components/atoms/CategoryTag.tsx
interface CategoryTagProps {
  category: Category;
}

export function CategoryTag({ category }: CategoryTagProps) {
  return (
    <span className="text-xs bg-muted px-2 py-0.5 rounded-full">
      {category}
    </span>
  );
}
```

### cn() 유틸리티 사용
```tsx
import { cn } from '@/lib/utils';

className={cn(
  "base-classes",
  condition && "conditional-classes",
  className  // 외부 주입 허용
)}
```

## shadcn/ui 컴포넌트 추가

```bash
pnpm dlx shadcn@latest add {component}
```

생성 위치: `src/components/ui/`
