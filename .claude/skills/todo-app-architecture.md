---
name: todo-app-architecture
description: 프로젝트 전체 아키텍처 이해. Use when working with project structure, adding new features, or understanding code organization.
---

# Todo App Architecture

## 아키텍처 원칙

클린 아키텍처 + Atomic Design 혼합 방식.

```
Domain → Application → Components → App
```

의존성은 항상 위에서 아래 방향만 허용.

## 레이어 역할

| 레이어 | 위치 | 역할 |
|--------|------|------|
| Domain | `src/domain/` | 비즈니스 타입, 상수 |
| Application | `src/application/` | Zustand 스토어, 상태 로직 |
| Atoms | `src/components/atoms/` | 단일 UI 요소 |
| Molecules | `src/components/molecules/` | 조합 컴포넌트 |
| Organisms | `src/components/organisms/` | 섹션 컴포넌트 |
| App | `src/app/` | Next.js 페이지, 레이아웃 |

## 핵심 데이터 흐름

```
mocks/todos.json
    ↓ (초기 데이터)
todoStore (Zustand + persist)
    ↓ (상태 구독)
Organisms (TodoList, TodoFilter)
    ↓ (props)
Molecules (TodoItem, AddTodoForm)
    ↓ (props)
Atoms (PriorityBadge) + shadcn/ui
```

## 새 기능 추가 체크리스트

- [ ] `src/domain/todo.ts` 타입 확인/추가
- [ ] `src/application/todoStore.ts` 액션 추가
- [ ] 컴포넌트 레벨 결정 (atom/molecule/organism)
- [ ] `src/app/page.tsx` 연동
