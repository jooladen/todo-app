# Todo App - Claude Code 가이드

## 프로젝트 개요

모던 스타일 할일 관리 앱. Next.js 16 App Router + TypeScript + Tailwind CSS + shadcn/ui + Zustand.

## 패키지 관리

**항상 `pnpm` 사용** (npm, yarn 금지)

```bash
pnpm add {package}        # 의존성 추가
pnpm add -D {package}     # 개발 의존성
pnpm install              # 전체 설치
```

## 개발 순서

1. 변경 사항 작성
2. 타입체크: `pnpm tsc --noEmit`
3. 린트: `pnpm lint`
4. 빌드 확인: `pnpm build`
5. 개발 서버: `pnpm dev`

## 코딩 컨벤션

- `type` 선호, `interface` 자제
- **`enum` 절대 금지** → 문자열 리터럴 유니온 사용
- `'use client'` 최소화 → 서버 컴포넌트 우선
- Tailwind 클래스 `cn()` 유틸리티로 조합

## 프로젝트 구조 (클린 아키텍처 + Atomic Design)

```
src/
├── app/                    # Next.js App Router (페이지, 레이아웃)
├── components/
│   ├── atoms/              # 기본 요소 (PriorityBadge 등)
│   ├── molecules/          # 조합 컴포넌트 (TodoItem, AddTodoForm)
│   ├── organisms/          # 섹션 컴포넌트 (TodoList, TodoFilter)
│   └── ui/                 # shadcn/ui 자동 생성 컴포넌트
├── domain/                 # 비즈니스 타입 (Todo, Priority, Category)
├── application/            # 상태 관리 (todoStore)
└── lib/                    # 유틸리티 (utils.ts)
mocks/                      # 목업 데이터 (todos.json)
```

## 금지 사항

- ❌ `console.log` 사용 (개발 중에는 허용, PR 전 제거)
- ❌ `any` 타입 사용
- ❌ `enum` 사용 → 리터럴 유니온 대체
- ❌ `npm` or `yarn` 사용 → `pnpm` 사용

## UI 컴포넌트 추가

shadcn/ui 컴포넌트 추가:
```bash
pnpm dlx shadcn@latest add {component}
```

## 상태 관리

Zustand store는 `src/application/` 에 위치. persist 미들웨어로 localStorage 자동 저장.
