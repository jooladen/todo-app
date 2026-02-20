# 커밋 → 푸시 → PR

변경사항을 커밋하고 PR을 생성합니다.

## 실행 순서

1. `git status` → 변경 파일 확인
2. `pnpm tsc --noEmit` → 타입 에러 확인
3. `pnpm lint` → 린트 에러 확인
4. 에러 없으면: `git add -A && git commit -m "{message}"`
5. `git push origin {branch}`
6. PR 생성 (선택)

## 커밋 메시지 규칙

- `feat:` 새 기능
- `fix:` 버그 수정
- `refactor:` 리팩토링
- `style:` UI/스타일 변경
- `docs:` 문서 수정
