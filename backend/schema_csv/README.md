# DB 스키마 CSV 파일

> **작성일**: 2026-04-05
> **총 테이블**: 9개
> **형식**: CSV (Comma-Separated Values)

---

## 📋 파일 목록

### 테이블 스키마 (9개)

| 파일명 | 테이블명 | 설명 | Phase |
|--------|----------|------|-------|
| `1_hospitals.csv` | hospitals | 병원 정보 | Phase 1 |
| `2_users.csv` | users | 사용자 (DESK/MANAGER/CEO) | Phase 1 |
| `3_daily_closing.csv` | daily_closing | 일일마감 헤더 | Phase 1 |
| `4_daily_closing_details.csv` | daily_closing_details | 환자별 진료 상세 | Phase 1 |
| `5_patients.csv` | patients | 환자 마스터 | Phase 1 |
| `6_staff.csv` | staff | 직원 정보 | Phase 1 |
| `7_treatment_records.csv` | treatment_records | 진료 기록 (파싱용) | Phase 2 |
| `8_staff_salaries.csv` | staff_salaries | 직원 급여 | Phase 2 |
| `9_excel_column_mappings.csv` | excel_column_mappings | 엑셀 컬럼 매핑 | Phase 1 |

### 제약조건 (2개)

| 파일명 | 설명 |
|--------|------|
| `indexes.csv` | 인덱스 정의 (PK, UNIQUE, INDEX) |
| `foreign_keys.csv` | 외래키 제약조건 (FK) |

---

## 📊 CSV 파일 구조

### 테이블 스키마 CSV

각 테이블 CSV 파일은 다음 컬럼을 포함합니다:

```csv
column_name,data_type,constraints,default_value,description
```

**컬럼 설명**:
- `column_name`: 컬럼명 (snake_case)
- `data_type`: 데이터 타입 (BIGINT, VARCHAR, DECIMAL 등)
- `constraints`: 제약조건 (PK, FK, NOT NULL, UNIQUE 등)
- `default_value`: 기본값 (없으면 빈칸)
- `description`: 컬럼 설명 (한글)

### indexes.csv

인덱스 정의 CSV 파일:

```csv
table_name,index_name,index_type,columns,description
```

**컬럼 설명**:
- `table_name`: 테이블명
- `index_name`: 인덱스명
- `index_type`: 인덱스 유형 (PRIMARY KEY, UNIQUE, INDEX)
- `columns`: 인덱스 컬럼 (복합 인덱스는 콤마로 구분)
- `description`: 인덱스 설명

### foreign_keys.csv

외래키 제약조건 CSV 파일:

```csv
constraint_name,table_name,column_name,referenced_table,referenced_column,on_delete,on_update,description
```

**컬럼 설명**:
- `constraint_name`: 제약조건명
- `table_name`: 테이블명
- `column_name`: 컬럼명
- `referenced_table`: 참조 테이블
- `referenced_column`: 참조 컬럼
- `on_delete`: 삭제 시 동작 (CASCADE, SET NULL 등)
- `on_update`: 수정 시 동작
- `description`: 제약조건 설명

---

## 🔍 사용 예시

### 1. Excel로 열기

모든 CSV 파일은 Excel, Google Sheets에서 바로 열 수 있습니다.

### 2. Prisma Schema 생성

CSV 파일을 참고하여 Prisma schema 작성:

```prisma
// 1_hospitals.csv 기반
model Hospital {
  id        BigInt   @id @default(autoincrement())
  name      String   @db.VarChar(100)
  code      String   @unique @db.VarChar(20)
  // ...
}
```

### 3. SQL DDL 생성

CSV 파일을 참고하여 PostgreSQL DDL 작성:

```sql
-- 1_hospitals.csv 기반
CREATE TABLE hospitals (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(20) UNIQUE NOT NULL,
  -- ...
);
```

### 4. ERD 도구에 임포트

CSV 파일을 ERD 도구(dbdiagram.io, draw.io 등)로 임포트하여 시각화 가능합니다.

---

## 📝 Phase별 구현 범위

### Phase 1 (MVP) - 6개 테이블

✅ **즉시 구현**:
1. `hospitals` - 병원 정보
2. `users` - 사용자 인증/권한
3. `daily_closing` - 일일마감 헤더
4. `daily_closing_details` - 환자별 진료 상세
5. `patients` - 환자 마스터
6. `staff` - 직원 정보
7. `excel_column_mappings` - 엑셀 컬럼 매핑

### Phase 2 (확장) - 2개 테이블

⏸️ **파싱 로직 완성 후**:
1. `treatment_records` - 진료 기록 (주사 통계, 진료 유형별)
2. `staff_salaries` - 급여 관리

---

## 🔗 관계도 요약

```
hospitals (1:N)
├── users
├── daily_closing (1:N)
│   └── daily_closing_details (N:1)
│       └── patients
├── patients (1:N)
│   └── treatment_records
├── staff (1:N)
│   └── staff_salaries
└── excel_column_mappings
```

---

## 💡 활용 방법

### 1. 데이터베이스 설계 검토
각 테이블의 컬럼, 타입, 제약조건을 CSV로 빠르게 확인

### 2. 팀원 공유
Excel 파일로 쉽게 공유하여 비개발자도 이해 가능

### 3. 마이그레이션 스크립트 생성
CSV를 읽어서 Prisma migration 또는 SQL DDL 자동 생성

### 4. 문서화
DB 스키마 변경 이력 관리 (Git으로 버전 관리)

---

**작성**: 2026-04-05
**총 파일**: 11개 (테이블 9 + 인덱스 1 + 외래키 1)
