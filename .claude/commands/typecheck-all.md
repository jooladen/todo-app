# 전체 타입체크

TypeScript 타입 에러를 전체 검사합니다.

## 명령어

```bash
pnpm tsc --noEmit
```

## 에러 해결 우선순위

1. `any` 타입 제거 → 명시적 타입 지정
2. `undefined` 가능성 처리 → 옵셔널 체이닝 또는 타입 가드
3. 타입 불일치 → 도메인 타입 확인 (src/domain/)
