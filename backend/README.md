# Hubert ERP v2 - Backend

> **Tech Stack**: Node.js 20 + Express.js + TypeScript + Prisma + PostgreSQL
> **Architecture**: Layered Architecture (레이어드 아키텍처)
> **Tenancy**: Row-level Multi-tenancy (hospital_id 기반)

---

## 📋 Quick Start

### Prerequisites
- Node.js 20 LTS
- PostgreSQL 15+
- Redis 7+ (선택)

### Installation

```bash
# 1. 의존성 설치
npm install

# 2. 환경 변수 설정
cp .env.example .env
# .env 파일 수정 (DATABASE_URL 등)

# 3. 데이터베이스 마이그레이션
npx prisma migrate dev

# 4. 개발 서버 실행
npm run dev
```

---

## 📁 Folder Structure

```
backend/
├── src/
│   ├── config/                 # 설정
│   ├── prisma/                 # Prisma ORM
│   │   ├── schema.prisma       # ⭐ DB 스키마
│   │   └── migrations/
│   ├── middlewares/            # 미들웨어
│   │   ├── auth.ts             # 인증
│   │   └── tenancy.ts          # ⭐ 멀티테넌시
│   ├── modules/                # 기능별 모듈
│   │   ├── daily-closing/      # 일일마감
│   │   ├── excel-upload/       # ⭐ 엑셀 업로드
│   │   ├── statistics/         # ⭐ 통계
│   │   ├── staff/              # 직원 관리
│   │   └── auth/               # 인증
│   ├── shared/                 # 공통 유틸
│   │   ├── utils/
│   │   │   └── parser.util.ts  # ⭐ 주석 파싱
│   │   └── constants/
│   ├── app.ts
│   └── server.ts
└── tests/
```

---

## 🎯 Phase 1 MVP 핵심 모듈

### 1. excel-upload (엑셀 업로드)
- `excel-parser.service.ts`: 의사랑 4개 파일 파싱
- `excel-validator.service.ts`: 데이터 검증

### 2. daily-closing (일일마감)
- 엑셀 업로드 후 자동 집계
- 매출/환자 통계 생성

### 3. statistics (통계)
- `revenue.service.ts`: 매출 통계
- `patient.service.ts`: 환자 통계
- Redis 캐싱 적용 (TTL: 10분)

### 4. staff (직원 관리)
- CRUD 기본 기능

---

## 🗄️ Database Schema (Prisma)

### 핵심 테이블 (Phase 1)

1. **hospitals** - 병원 정보
2. **users** - 사용자 (데스크/부장급/원장)
3. **daily_closing** - 일일마감 헤더
4. **daily_closing_details** - 환자별 진료 상세
5. **patients** - 환자 마스터
6. **staff** - 직원 정보

### 멀티테넌시 구현

모든 테이블에 `hospital_id` 컬럼 포함:
```prisma
model DailyClosing {
  id         BigInt   @id @default(autoincrement())
  hospitalId BigInt   // ⭐ 멀티테넌시 키
  // ...

  @@index([hospitalId, closingDate])
}
```

Prisma 미들웨어로 자동 필터링:
```typescript
// 모든 쿼리에 hospital_id 자동 추가
prisma.$use(async (params, next) => {
  if (params.action === 'findMany') {
    params.args.where = {
      ...params.args.where,
      hospitalId: req.hospitalId
    };
  }
  return next(params);
});
```

---

## 🔐 Authentication & Authorization

### JWT 기반 인증

```typescript
// 토큰 페이로드
{
  userId: number,
  hospitalId: number,
  role: 'DESK' | 'MANAGER' | 'CEO'
}
```

### 역할별 권한

| Role | 권한 |
|------|------|
| DESK | 엑셀 업로드, 일일마감 |
| MANAGER | 직원 관리, 통계 조회 |
| CEO | 모든 통계 조회 (읽기 전용) |

---

## 🚀 API Endpoints

### Daily Closing

```
POST   /api/desk/daily-closing/upload        # 엑셀 업로드
GET    /api/desk/daily-closing/:id           # 업로드 결과 확인
POST   /api/desk/daily-closing/:id/complete  # 마감 완료
POST   /api/desk/daily-closing/:id/hold      # 마감 보류
```

### Statistics

```
GET    /api/statistics/dashboard/ceo         # 원장 대시보드
GET    /api/statistics/revenue                # 매출 분석
GET    /api/statistics/patients               # 환자 분석
```

### Staff

```
GET    /api/staff                             # 직원 목록
POST   /api/staff                             # 직원 등록
PUT    /api/staff/:id                         # 직원 수정
DELETE /api/staff/:id                         # 직원 삭제
```

---

## 📊 Performance Optimization

### 1. Redis Caching

```typescript
// 대시보드 통계 캐싱 (TTL: 10분)
const cacheKey = `stats:daily:${hospitalId}:${date}`;
await redis.setex(cacheKey, 600, JSON.stringify(stats));
```

### 2. Database Indexing

```sql
-- 복합 인덱스
CREATE INDEX idx_closing_hospital_date
ON daily_closing(hospital_id, closing_date DESC);
```

### 3. Query Optimization

```typescript
// Prisma include로 N+1 쿼리 방지
const closings = await prisma.dailyClosing.findMany({
  include: {
    details: true,  // JOIN으로 한 번에 조회
  }
});
```

---

## 🧪 Testing

### Test Structure

```
tests/
├── unit/              # Service, Util 로직
├── integration/       # API + DB
└── e2e/              # 전체 플로우
```

### Run Tests

```bash
npm test                # 전체 테스트
npm run test:unit       # 단위 테스트
npm run test:e2e        # E2E 테스트
npm run test:coverage   # 커버리지 리포트
```

---

## 📦 Deployment

### Docker Compose

```bash
docker-compose up -d
```

### Environment Variables

필수 환경 변수:
```
DATABASE_URL=postgresql://user:password@localhost:5432/hubert_erp
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
NODE_ENV=production
```

---

## 📚 Documentation

- [백엔드 아키텍처 설계](../docs/design/백엔드_아키텍처_설계.md)
- [DB 스키마 설계](../docs/design/DB_스키마_설계.md)
- [API 명세](../docs/api/)
- [엑셀 파싱 로직](../docs/design/엑셀_파싱_로직.md)

---

## 🔧 Development

### Scripts

```json
{
  "dev": "ts-node-dev --respawn src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js",
  "prisma:generate": "prisma generate",
  "prisma:migrate": "prisma migrate dev",
  "prisma:studio": "prisma studio",
  "test": "jest",
  "lint": "eslint src/**/*.ts",
  "format": "prettier --write src/**/*.ts"
}
```

---

## 📝 Code Style

- **Linter**: ESLint
- **Formatter**: Prettier
- **Convention**: Airbnb TypeScript Style Guide

---

**Created**: 2026-04-05
**Tech Stack**: Node.js 20 + Express + TypeScript + Prisma + PostgreSQL
