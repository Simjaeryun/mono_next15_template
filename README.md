# Next.js 15 + Tailwind v4 모노레포 템플릿

Next.js 15와 Tailwind v4를 사용한 모노레포 구조의 프로젝트 템플릿입니다.

## 🏗️ 프로젝트 구조

```
mono_next15_template/
├── apps/
│   ├── web/          # 메인 웹 애플리케이션 (포트 3000)
│   └── admin/        # 관리자 대시보드 (포트 3001)
├── packages/
│   ├── ui/           # 공통 UI 컴포넌트
│   ├── utils/        # 유틸리티 함수들
│   ├── config/       # 공통 설정 (TypeScript, ESLint 등)
│   └── eslint-config/ # ESLint 설정
└── pnpm-workspace.yaml
```

## 🚀 시작하기

### 의존성 설치
```bash
pnpm install
```

### 개발 서버 실행
```bash
# 모든 앱 동시 실행
pnpm dev

# 특정 앱만 실행
pnpm --filter @repo/web dev
pnpm --filter @repo/admin dev
```

### 빌드
```bash
# 모든 패키지 빌드
pnpm build

# 특정 패키지만 빌드
pnpm --filter @repo/ui build
```

## 📦 패키지 설명

### Apps
- **@repo/web**: 메인 웹 애플리케이션 (http://localhost:3000)
- **@repo/admin**: 관리자 대시보드 (http://localhost:3001)

### Packages
- **@repo/ui**: 재사용 가능한 React 컴포넌트
- **@repo/utils**: 공통 유틸리티 함수
- **@repo/config**: TypeScript, ESLint 등 공통 설정
- **@repo/eslint-config**: ESLint 설정

## 🎨 Tailwind v4

이 프로젝트는 Tailwind CSS v4를 사용합니다:
- `@import "tailwindcss"`로 간단한 임포트
- Next.js Turbo와 통합
- 각 앱별 독립적인 설정

## 🛠️ 사용 가능한 스크립트

```bash
pnpm dev          # 모든 앱 개발 서버 실행
pnpm build        # 모든 패키지 빌드
pnpm lint         # 모든 패키지 린트
pnpm type-check   # 모든 패키지 타입 체크
pnpm clean        # 모든 빌드 파일 정리
```

## 🔧 개발 팁

1. **새 컴포넌트 추가**: `packages/ui/src/`에 추가하고 `index.ts`에서 export
2. **새 앱 추가**: `apps/` 폴더에 새 디렉토리 생성
3. **의존성 추가**: `pnpm --filter <package-name> add <dependency>`
4. **패키지 간 의존성**: `workspace:*` 사용

## 📝 주요 특징

- ✅ Next.js 15 (App Router)
- ✅ Tailwind CSS v4
- ✅ TypeScript
- ✅ pnpm workspaces
- ✅ 공통 UI 컴포넌트 라이브러리
- ✅ ESLint + Prettier
- ✅ 모노레포 구조
