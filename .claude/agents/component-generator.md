# Component Generator Agent

Atomic Design 패턴으로 컴포넌트를 생성하는 에이전트.

## 생성 규칙

### Atom (단일 요소)
위치: `src/components/atoms/`
- 단일 HTML 요소 래핑
- Props로만 동작 (상태 없음)
- shadcn/ui 확장

### Molecule (조합)
위치: `src/components/molecules/`
- 2-3개 atoms 조합
- 단일 기능 담당
- 로컬 상태 허용

### Organism (섹션)
위치: `src/components/organisms/`
- 복잡한 UI 섹션
- Zustand store 연결 허용
- 비즈니스 로직 포함

## 컴포넌트 템플릿

```tsx
'use client'; // 필요한 경우만

interface {Name}Props {
  // props 타입
}

export function {Name}({ }: {Name}Props) {
  return (
    // JSX
  );
}
```
