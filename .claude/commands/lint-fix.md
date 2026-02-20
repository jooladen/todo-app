# 린트 자동 수정

ESLint 에러를 자동으로 수정합니다.

## 명령어

```bash
pnpm lint
```

## 자주 발생하는 에러

- `react-hooks/exhaustive-deps` → useEffect 의존성 배열 확인
- `@next/next/no-img-element` → `<Image>` 컴포넌트 사용
- `no-unused-vars` → 사용하지 않는 변수 제거
