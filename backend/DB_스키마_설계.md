# Hubert ERP v2 - 데이터베이스 스키마 설계

> **작성일**: 2026-04-05
> **DB**: PostgreSQL 15+
> **ORM**: Prisma
> **멀티테넌시**: Row-level (hospital_id 기반)

---

## 📊 전체 테이블 구조 (Phase 1 MVP)

```
hospitals (병원)
├── users (사용자)
├── daily_closing (일일마감 헤더)
│   └── daily_closing_details (환자별 진료 상세)
├── patients (환자 마스터)
│   └── treatment_records (진료 기록 - Phase 2)
├── staff (직원 정보)
│   └── staff_salaries (급여 - Phase 2)
└── excel_column_mappings (엑셀 컬럼 매핑)
```

**총 9개 테이블** (Phase 1 핵심: 6개)

---

## 1. hospitals (병원 정보)

### 목적
- 멀티테넌시의 기본 단위
- 병원별 데이터 격리

### 스키마

| 컬럼명 | 타입 | 제약조건 | 설명 |
|--------|------|----------|------|
| id | BIGINT | PK, AUTO_INCREMENT | 병원 ID |
| name | VARCHAR(100) | NOT NULL | 병원명 |
| code | VARCHAR(20) | UNIQUE, NOT NULL | 병원 코드 |
| biz_no | VARCHAR(12) | NULL | 사업자등록번호 |
| owner_name | VARCHAR(50) | NULL | 대표자명 |
| tel | VARCHAR(20) | NULL | 전화번호 |
| address | VARCHAR(200) | NULL | 주소 |
| is_active | BOOLEAN | DEFAULT TRUE | 활성화 여부 |
| created_at | TIMESTAMP | DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | AUTO UPDATE | 수정일시 |

### 인덱스
```sql
PRIMARY KEY (id)
UNIQUE INDEX (code)
```

---

## 2. users (사용자)

### 목적
- 시스템 사용자 인증/인가
- 역할별 권한 관리 (DESK/MANAGER/CEO)

### 스키마

| 컬럼명 | 타입 | 제약조건 | 설명 |
|--------|------|----------|------|
| id | BIGINT | PK, AUTO_INCREMENT | 사용자 ID |
| hospital_id | BIGINT | FK, NOT NULL | 병원 ID |
| username | VARCHAR(50) | NOT NULL | 사용자명 (로그인 ID) |
| password | VARCHAR(255) | NOT NULL | 비밀번호 (bcrypt hash) |
| name | VARCHAR(50) | NOT NULL | 이름 |
| role | ENUM | NOT NULL | 역할 (DESK/MANAGER/CEO) |
| is_active | BOOLEAN | DEFAULT TRUE | 활성화 여부 |
| last_login | TIMESTAMP | NULL | 마지막 로그인 |
| created_at | TIMESTAMP | DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | AUTO UPDATE | 수정일시 |

### 인덱스
```sql
PRIMARY KEY (id)
UNIQUE INDEX (hospital_id, username)
INDEX (hospital_id, role)
FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE
```

### 역할별 권한

| Role | 권한 |
|------|------|
| **DESK** | 엑셀 업로드, 일일마감 작성/수정 |
| **MANAGER** | 직원 관리, 통계 조회, 환자 조회 |
| **CEO** | 모든 통계 조회 (읽기 전용) |

---

## 3. daily_closing (일일마감 헤더)

### 목적
- 일일 매출/환자 통계 집계
- 의사랑 엑셀 업로드 결과 저장

### 스키마

| 컬럼명 | 타입 | 제약조건 | 설명 |
|--------|------|----------|------|
| id | BIGINT | PK, AUTO_INCREMENT | 마감 ID |
| hospital_id | BIGINT | FK, NOT NULL | 병원 ID |
| closing_date | DATE | NOT NULL | 마감 날짜 |
| status | ENUM | DEFAULT 'PENDING' | 상태 (PENDING/UPLOADED/COMPLETED/ON_HOLD) |
| **total_revenue** | DECIMAL(15,2) | NOT NULL | 총 매출 |
| **cash_revenue** | DECIMAL(15,2) | NOT NULL | 현금 매출 |
| **card_revenue** | DECIMAL(15,2) | NOT NULL | 카드 매출 |
| **insurance_revenue** | DECIMAL(15,2) | NOT NULL | 보험 매출 |
| **total_patients** | INT | NOT NULL | 총 환자 수 |
| **new_patients** | INT | NOT NULL | 신환 수 |
| **returning_patients** | INT | NOT NULL | 재진 수 |
| memo | TEXT | NULL | 메모 |
| uploaded_by | BIGINT | NULL | 업로드 사용자 ID |
| completed_at | TIMESTAMP | NULL | 마감 완료 시간 |
| created_at | TIMESTAMP | DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | AUTO UPDATE | 수정일시 |

### 인덱스
```sql
PRIMARY KEY (id)
UNIQUE INDEX (hospital_id, closing_date)
INDEX (hospital_id, closing_date DESC)
INDEX (hospital_id, status)
FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE
```

### 상태 흐름
```
PENDING → UPLOADED → COMPLETED
                   ↘ ON_HOLD
```

### 데이터 출처 (의사랑 엑셀)

| 필드 | 출처 파일 | 컬럼명 |
|------|-----------|--------|
| total_revenue | 일별수입통계(요약) | 총진료비 |
| cash_revenue | 일별수입통계(요약) | 현금소납부 |
| card_revenue | 일별수입통계(요약) | 카드소납부 |
| insurance_revenue | 일별수입통계(요약) | 보험소납부 |
| total_patients | 일별수입통계(요약) | 내원자 |
| new_patients | 일별수입통계(요약) | 초진수 |
| returning_patients | 일별수입통계(요약) | 재진수 |

---

## 4. daily_closing_details (환자별 진료 상세)

### 목적
- 일일마감의 환자별 상세 내역
- 환자 마스터와 연동 가능

### 스키마

| 컬럼명 | 타입 | 제약조건 | 설명 |
|--------|------|----------|------|
| id | BIGINT | PK, AUTO_INCREMENT | 상세 ID |
| daily_closing_id | BIGINT | FK, NOT NULL | 일일마감 ID |
| hospital_id | BIGINT | FK, NOT NULL | 병원 ID |
| patient_id | BIGINT | FK, NULL | 환자 마스터 ID (선택) |
| patient_chart_no | VARCHAR(20) | NOT NULL | 차트번호 |
| patient_name | VARCHAR(50) | NOT NULL | 환자명 |
| treatment_date | DATE | NOT NULL | 진료일 |
| is_new_patient | BOOLEAN | NOT NULL | 신환 여부 |
| total_amount | DECIMAL(10,2) | NOT NULL | 총 수납액 |
| cash_amount | DECIMAL(10,2) | DEFAULT 0 | 현금 수납 |
| card_amount | DECIMAL(10,2) | DEFAULT 0 | 카드 수납 |
| insurance_amount | DECIMAL(10,2) | DEFAULT 0 | 보험 수납 |
| created_at | TIMESTAMP | DEFAULT NOW() | 생성일시 |

### 인덱스
```sql
PRIMARY KEY (id)
INDEX (hospital_id, treatment_date)
INDEX (daily_closing_id)
INDEX (patient_id)
FOREIGN KEY (daily_closing_id) REFERENCES daily_closing(id) ON DELETE CASCADE
FOREIGN KEY (patient_id) REFERENCES patients(id)
```

### 데이터 출처 (의사랑 엑셀)

| 필드 | 출처 파일 | 컬럼명 |
|------|-----------|--------|
| patient_chart_no | 일별수입통계(상세) | 차트번호 |
| patient_name | 일별수입통계(상세) | 환자명 |
| treatment_date | 일별수입통계(상세) | 진료일 |
| total_amount | 일별수입통계(상세) | 소계납부 |
| cash_amount | 일별수입통계(상세) | 현금소납부 |
| card_amount | 일별수입통계(상세) | 카드소납부 |

---

## 5. patients (환자 마스터)

### 목적
- 환자 기본 정보 관리
- 내원 이력 추적

### 스키마

| 컬럼명 | 타입 | 제약조건 | 설명 |
|--------|------|----------|------|
| id | BIGINT | PK, AUTO_INCREMENT | 환자 ID |
| hospital_id | BIGINT | FK, NOT NULL | 병원 ID |
| chart_no | VARCHAR(20) | NOT NULL | 차트번호 (병원 내 고유) |
| name | VARCHAR(50) | NOT NULL | 환자명 |
| birth_date | DATE | NULL | 생년월일 |
| gender | VARCHAR(10) | NULL | 성별 |
| phone | VARCHAR(20) | NULL | 연락처 |
| first_visit_date | DATE | NULL | 첫 내원일 |
| last_visit_date | DATE | NULL | 최근 내원일 |
| visit_count | INT | DEFAULT 0 | 총 내원 횟수 |
| memo | TEXT | NULL | 메모 |
| is_active | BOOLEAN | DEFAULT TRUE | 활성화 여부 |
| created_at | TIMESTAMP | DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | AUTO UPDATE | 수정일시 |

### 인덱스
```sql
PRIMARY KEY (id)
UNIQUE INDEX (hospital_id, chart_no)
INDEX (hospital_id, name)
INDEX (hospital_id, last_visit_date DESC)
FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE
```

### Phase 1 범위
- ⚠️ 기본 정보만 수동 입력
- ⚠️ 의사랑 데이터에서 자동 생성 불가 (이름만 있음)
- ✅ 일일마감 상세와 연동 가능

---

## 6. staff (직원 정보)

### 목적
- 병원 직원 관리 (의사랑 독립)
- 급여 관리 기반 데이터

### 스키마

| 컬럼명 | 타입 | 제약조건 | 설명 |
|--------|------|----------|------|
| id | BIGINT | PK, AUTO_INCREMENT | 직원 ID |
| hospital_id | BIGINT | FK, NOT NULL | 병원 ID |
| name | VARCHAR(50) | NOT NULL | 이름 |
| position | VARCHAR(50) | NOT NULL | 직책 |
| department | VARCHAR(50) | NULL | 부서 |
| hire_date | DATE | NOT NULL | 입사일 |
| resign_date | DATE | NULL | 퇴사일 |
| employment_type | VARCHAR(20) | NOT NULL | 고용형태 (정규직/계약직/파트타임) |
| phone | VARCHAR(20) | NULL | 연락처 |
| email | VARCHAR(100) | NULL | 이메일 |
| base_salary | DECIMAL(12,2) | NULL | 기본급 |
| is_active | BOOLEAN | DEFAULT TRUE | 재직 여부 |
| memo | TEXT | NULL | 메모 |
| created_at | TIMESTAMP | DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | AUTO UPDATE | 수정일시 |

### 인덱스
```sql
PRIMARY KEY (id)
INDEX (hospital_id, is_active)
INDEX (hospital_id, department)
FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE
```

### 데이터 출처
- ✅ **Hubert ERP 독립 관리** (부장급이 직접 입력)
- ❌ 의사랑 연동 불필요

---

## 7. treatment_records (진료 기록 - Phase 2)

### 목적
- Phase 2에서 파싱할 상세 진료 기록
- 주사 통계, 진료 유형별 분석용

### 스키마

| 컬럼명 | 타입 | 제약조건 | 설명 |
|--------|------|----------|------|
| id | BIGINT | PK, AUTO_INCREMENT | 기록 ID |
| hospital_id | BIGINT | FK, NOT NULL | 병원 ID |
| patient_id | BIGINT | FK, NOT NULL | 환자 ID |
| treatment_date | DATE | NOT NULL | 진료일 |
| treatment_type | VARCHAR(50) | NULL | 진료 유형 (파싱 필요) |
| doctor_name | VARCHAR(50) | NULL | 담당 의사 (파싱 필요) |
| injection_count | INT | DEFAULT 0 | 주사 횟수 |
| injection_type | VARCHAR(50) | NULL | 주사 종류 |
| amount | DECIMAL(10,2) | NOT NULL | 진료비 |
| memo | TEXT | NULL | 메모 |
| created_at | TIMESTAMP | DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | AUTO UPDATE | 수정일시 |

### 인덱스
```sql
PRIMARY KEY (id)
INDEX (hospital_id, treatment_date)
INDEX (patient_id)
FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
```

### ⏸️ Phase 2에서 구현
- 기간별처방통계(상세) 파싱
- 진가별매출통계 파싱

---

## 8. staff_salaries (직원 급여 - Phase 2)

### 목적
- 월별 급여 관리
- 급여 대장 기록

### 스키마

| 컬럼명 | 타입 | 제약조건 | 설명 |
|--------|------|----------|------|
| id | BIGINT | PK, AUTO_INCREMENT | 급여 ID |
| hospital_id | BIGINT | FK, NOT NULL | 병원 ID |
| staff_id | BIGINT | FK, NOT NULL | 직원 ID |
| salary_month | DATE | NOT NULL | 급여 월 (YYYY-MM-01) |
| base_salary | DECIMAL(12,2) | NOT NULL | 기본급 |
| bonus | DECIMAL(12,2) | DEFAULT 0 | 상여금 |
| deduction | DECIMAL(12,2) | DEFAULT 0 | 공제액 |
| net_salary | DECIMAL(12,2) | NOT NULL | 실수령액 |
| paid_at | TIMESTAMP | NULL | 지급일 |
| memo | TEXT | NULL | 메모 |
| created_at | TIMESTAMP | DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | AUTO UPDATE | 수정일시 |

### 인덱스
```sql
PRIMARY KEY (id)
UNIQUE INDEX (staff_id, salary_month)
INDEX (hospital_id, salary_month DESC)
FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE
```

### ⏸️ Phase 2에서 구현

---

## 9. excel_column_mappings (엑셀 컬럼 매핑)

### 목적
- 병원별 의사랑 엑셀 컬럼명 커스터마이징
- 컬럼명 변경에 대한 유연성 확보

### 스키마

| 컬럼명 | 타입 | 제약조건 | 설명 |
|--------|------|----------|------|
| id | BIGINT | PK, AUTO_INCREMENT | 매핑 ID |
| hospital_id | BIGINT | FK, NOT NULL | 병원 ID |
| file_type | VARCHAR(50) | NOT NULL | 파일 종류 (일일통계환자현황 등) |
| source_column | VARCHAR(100) | NOT NULL | 엑셀 원본 컬럼명 |
| target_field | VARCHAR(100) | NOT NULL | Prisma 모델 필드명 |
| is_required | BOOLEAN | DEFAULT FALSE | 필수 컬럼 여부 |
| created_at | TIMESTAMP | DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | AUTO UPDATE | 수정일시 |

### 인덱스
```sql
PRIMARY KEY (id)
UNIQUE INDEX (hospital_id, file_type, source_column)
INDEX (hospital_id, file_type)
FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE
```

### 사용 예시

| hospital_id | file_type | source_column | target_field | is_required |
|-------------|-----------|---------------|--------------|-------------|
| 1 | 일별수입통계_요약 | 총진료비 | total_revenue | TRUE |
| 1 | 일별수입통계_요약 | 내원자 | total_patients | TRUE |

---

## 🔐 멀티테넌시 구현 전략

### Row-level Tenancy

모든 테이블에 `hospital_id` 컬럼 포함:

```sql
-- 모든 데이터 조회 시 hospital_id 필터링
SELECT * FROM daily_closing
WHERE hospital_id = :current_hospital_id;
```

### Prisma 미들웨어

```typescript
// 자동으로 hospital_id 필터 적용
prisma.$use(async (params, next) => {
  if (params.action === 'findMany' || params.action === 'findFirst') {
    params.args.where = {
      ...params.args.where,
      hospitalId: req.hospitalId
    };
  }
  return next(params);
});
```

### 외래키 ON DELETE CASCADE

병원 삭제 시 모든 관련 데이터 자동 삭제:
```sql
FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE
```

---

## 📈 성능 최적화

### 1. 복합 인덱스 전략

```sql
-- 일일마감: 병원별 최근 날짜 조회
CREATE INDEX idx_closing_hospital_date
ON daily_closing(hospital_id, closing_date DESC);

-- 환자: 병원별 최근 내원 조회
CREATE INDEX idx_patient_hospital_visit
ON patients(hospital_id, last_visit_date DESC);

-- 상세 내역: 병원별 진료일 조회
CREATE INDEX idx_detail_hospital_treatment
ON daily_closing_details(hospital_id, treatment_date);
```

### 2. 파티셔닝 (선택)

대용량 데이터 시 날짜 기준 파티셔닝:
```sql
-- 일일마감을 연도별 파티션
CREATE TABLE daily_closing_2026 PARTITION OF daily_closing
FOR VALUES FROM ('2026-01-01') TO ('2027-01-01');
```

### 3. EXPLAIN ANALYZE 모니터링

```sql
EXPLAIN ANALYZE
SELECT * FROM daily_closing
WHERE hospital_id = 1
  AND closing_date BETWEEN '2026-01-01' AND '2026-12-31';
```

---

## 🧪 테스트 데이터 구조

### Seed 데이터 예시

```typescript
// 병원 1개
await prisma.hospital.create({
  data: {
    name: '서울정형외과',
    code: 'SJO001',
    bizNo: '123-45-67890',
  }
});

// 사용자 3명 (DESK, MANAGER, CEO)
await prisma.user.createMany({
  data: [
    { hospitalId: 1, username: 'desk01', role: 'DESK' },
    { hospitalId: 1, username: 'manager01', role: 'MANAGER' },
    { hospitalId: 1, username: 'ceo01', role: 'CEO' },
  ]
});

// 일일마감 10일치
await prisma.dailyClosing.create({
  data: {
    hospitalId: 1,
    closingDate: '2026-04-01',
    totalRevenue: 5200000,
    totalPatients: 87,
    status: 'COMPLETED'
  }
});
```

---

## 📝 마이그레이션 전략

### Phase 1 (MVP)
1. 병원/사용자 테이블
2. 일일마감 (헤더 + 상세)
3. 환자 마스터
4. 직원 정보

### Phase 2 (확장)
1. 진료 기록 (파싱)
2. 급여 관리

### Phase 3 (고도화)
1. 예약 관리
2. 재고 관리
3. 통계 스냅샷 테이블

---

**작성**: 2026-04-05
**기준**: Phase 1 MVP (9개 테이블)
**다음 단계**: Prisma Schema 파일 작성 → Migration
