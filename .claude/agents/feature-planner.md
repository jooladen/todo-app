# Feature Planner Agent

새 기능 추가 계획을 수립하는 에이전트.

## 계획 수립 순서

1. **도메인 타입 확인** (`src/domain/todo.ts`)
   - 필요한 타입 추가/수정 여부

2. **Store 변경 확인** (`src/application/todoStore.ts`)
   - 새 액션, 상태 필요 여부

3. **컴포넌트 계획** (Atomic Design)
   - atoms: 새 기본 요소
   - molecules: 새 조합 컴포넌트
   - organisms: 새 섹션

4. **페이지 연동** (`src/app/`)
   - 새 페이지 필요 여부
   - 기존 페이지 수정 범위

## 출력 형식

```
## 기능: {name}

### 변경 파일
- src/domain/todo.ts: {변경 내용}
- src/application/todoStore.ts: {변경 내용}
- src/components/{level}/{Name}.tsx: {신규/수정}

### 예상 작업량
- 소: 1-2개 파일
- 중: 3-5개 파일
- 대: 6개+ 파일
```
