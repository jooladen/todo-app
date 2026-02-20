---
name: todo-app-state
description: 상태 관리 패턴. Use when working with Zustand store, adding new state, or managing todo data.
---

# Todo App State Management

## Zustand Store 구조

파일: `src/application/todoStore.ts`

```ts
interface TodoStore {
  todos: Todo[]           // 전체 할일 목록
  filter: TodoFilter      // 현재 필터 상태
  addTodo()               // 할일 추가
  toggleTodo()            // 완료 토글
  deleteTodo()            // 할일 삭제
  updateFilter()          // 필터 업데이트
  getFilteredTodos()      // 필터 적용된 목록 반환
}
```

## 사용 방법

```tsx
// 컴포넌트에서 사용
const { todos, addTodo, toggleTodo } = useTodoStore();
const filteredTodos = useTodoStore((state) => state.getFilteredTodos());
```

## persist 미들웨어

`localStorage`에 `'todo-storage'` 키로 자동 저장.
페이지 새로고침 후에도 데이터 유지.

## 새 상태 추가 패턴

```ts
// 1. interface에 추가
newField: string;
setNewField: (value: string) => void;

// 2. create() 내부에 구현
newField: 'default',
setNewField: (value) => set({ newField: value }),
```

## 초기 데이터

`mocks/todos.json`에서 로드. 첫 실행 후 localStorage로 전환.
