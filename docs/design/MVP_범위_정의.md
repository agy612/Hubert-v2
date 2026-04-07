# MVP 범위 정의 - Phase 1

> **작성일**: 2026-04-05
> **목적**: 최소 기능 제품(MVP) 명확한 범위 정의
> **원칙**: 일일마감 데이터 관리 중심, 복잡한 기능은 Phase 2 이후

---

## 핵심 원칙

```
🎯 Phase 1 목표: 일일 데이터를 제대로 쌓고 관리하기

✅ DO (Phase 1)
- 의사랑 4개 파일 → DB 저장 (매일)
- 일일마감 작성 및 관리
- 기본 통계 조회 (매출, 환자 수)
- 직원 정보 관리

❌ DON'T (Phase 2 이후)
- 복잡한 파싱 (진료 유형, 주사 종류 등)
- 세부 분류 통계 (의사별, 척추 신환 등)
- 고급 분석 기능
```

---

## Phase 1: MVP 기능

### 1. 데스크 - 일일마감 업로드 (핵심)

#### DESK-001: 일일마감 업로드

**기능**:
- 의사랑 4개 파일 업로드 (드래그 앤 드롭)
- 엑셀 형식 자동 검증
- 재업로드 시 덮어쓰기

**입력**:
```
📂 업로드 파일 (4개)
1. 일일통계환자현황.xlsx
2. 기간별처방통계.xlsx
3. 진가별매출통계.xlsx
4. 일별수입통계.xlsx
```

**출력**:
```
✅ 업로드 완료
- 처리 건수: 53건
- 총 매출: 5,898,045원
- 환자 수: 53명 (신환 5명, 재진 48명)
```

**소요 시간**: 1~2분

---

#### DESK-002: 업로드 결과 확인

**기능**:
- 업로드 성공/실패 여부 확인
- 간단한 일일 요약 표시
- 오류 발생 시 상세 내용 표시

**UI**:
```
┌─────────────────────────────────────────┐
│  일일마감 완료 - 2026-04-05              │
├─────────────────────────────────────────┤
│  ✅ 자동 집계 완료                        │
│                                          │
│  📊 오늘의 집계                           │
│  • 총 매출: 5,898,045원                  │
│  • 환자 수: 53명                         │
│    - 신환: 5명                           │
│    - 재진: 48명                          │
│  • 급여: 3,200,000원                    │
│  • 비급여: 2,698,045원                  │
│                                          │
│  [확인]                                  │
└─────────────────────────────────────────┘
```

---

#### DESK-003: 업로드 이력

**기능**:
- 날짜별 업로드 이력 조회
- 업로드 파일명, 시간, 처리 건수 표시
- 재업로드 가능

**표시 항목**:
- 날짜
- 상태 (완료/실패)
- 업로드 시간
- 업로드자
- 처리 건수

---

#### DESK-004: 엑셀 매핑 설정

**기능**:
- 병원별 엑셀 컬럼 매핑 설정
- 최초 1회 설정 후 재사용
- 의사랑 엑셀 형식 변경 시 수정 가능

**매핑 예시**:
```
Hubert 필드       →  의사랑 엑셀 컬럼
─────────────────────────────────
환자 차트번호     →  "차트번호"
환자 이름         →  "수진자명"
내원일           →  "내원일/수납일"
총 진료비        →  "총진료비"
```

---

### 2. 원장 - 기본 대시보드

#### CEO-001: 원장 대시보드 (간소화)

**표시 항목**:

```
┌──────────────────────────────────────────┐
│  원장 대시보드 - 2026-04-05               │
├──────────────────────────────────────────┤
│                                           │
│  📊 오늘의 핵심 지표                       │
│  ┌────────────────────────────────────┐ │
│  │  💰 오늘 매출: 5,898,045원         │ │
│  │     (전일 대비 -16% ⬇)            │ │
│  │                                    │ │
│  │  🧑‍⚕️ 환자 수: 53명                │ │
│  │     신환 5명, 재진 48명            │ │
│  │                                    │ │
│  │  💵 객단가: 111,284원              │ │
│  │                                    │ │
│  │  📈 재방문율: 90.6%                │ │
│  └────────────────────────────────────┘ │
│                                           │
│  📈 최근 7일 매출 추이                    │
│  [간단한 선 그래프]                       │
│                                           │
│  📈 최근 7일 환자 수 추이                 │
│  [간단한 선 그래프]                       │
│                                           │
└──────────────────────────────────────────┘
```

**포함 지표**:
- ✅ 오늘 매출 (총매출, 급여, 비급여)
- ✅ 전일 대비 증감률
- ✅ 환자 수 (총/신환/재진)
- ✅ 객단가 (총매출 ÷ 환자 수)
- ✅ 재방문율 (재진 ÷ 총 환자 수 × 100)
- ✅ 최근 7일/30일 추이

**제외 항목** (Phase 2):
- ❌ 주석 통계
- ❌ 진료 유형별 매출
- ❌ 의사별 실적
- ❌ 척추 신환 통계

---

#### CEO-002: 매출 분석 (기본)

**기능**:
- 기간별 매출 조회 (일/주/월)
- 급여/비급여 구분
- 전월 대비 증감

**조회 항목**:
```
기간 선택: [이번 달 ▼]

┌─────────────────────────────────────┐
│  매출 요약                           │
├─────────────────────────────────────┤
│  총 매출: 180,000,000원              │
│  • 급여: 120,000,000원 (66.7%)      │
│  • 비급여: 60,000,000원 (33.3%)     │
│                                      │
│  일평균 매출: 6,000,000원            │
│  영업일 수: 30일                     │
│                                      │
│  전월 대비: +12% ⬆                  │
└─────────────────────────────────────┘

📊 일별 매출 추이
[막대 그래프]
```

---

#### CEO-003: 환자 분석 (기본)

**기능**:
- 기간별 환자 수 조회
- 신환/재진 구분
- 재방문율 추이

**조회 항목**:
```
기간 선택: [이번 달 ▼]

┌─────────────────────────────────────┐
│  환자 수 요약                        │
├─────────────────────────────────────┤
│  총 환자: 1,200명                    │
│  • 신환: 120명 (10%)                │
│  • 재진: 1,080명 (90%)              │
│                                      │
│  일평균 환자: 40명                   │
│  재방문율: 90%                       │
│                                      │
│  전월 대비: +5% ⬆                   │
└─────────────────────────────────────┘

📊 일별 환자 수 추이
[막대 그래프 - 신환/재진 구분]
```

---

### 3. 부장급 - 직원 관리

#### MGR-001: 직원 목록

**기능**:
- 직원 목록 조회
- 검색/필터 (이름, 부서, 직급, 상태)
- Excel 내보내기

---

#### MGR-002: 직원 등록

**입력 항목**:

**기본 정보** (필수):
- 이름
- 전화번호
- 부서
- 직급
- 입사일

**추가 정보** (선택):
- 이메일
- 주소
- 근무 시간
- 메모

---

#### MGR-003: 직원 상세/수정

**기능**:
- 직원 정보 조회
- 정보 수정
- 변경 이력 확인

---

#### MGR-004: 근태 관리

**기능**:
- 직원별 월간 근태 조회
- 출퇴근 시간 기록
- 지각/조퇴/결근 표시
- 휴가 일수 조회

---

#### MGR-005: 급여 관리

**기능**:
- 직원별 급여 정보 조회
- 급여 항목 (기본급, 수당)
- 월별 급여 내역

---

### 4. 공통 기능

#### COMMON-001: 로그인

**기능**:
- 이메일/비밀번호 로그인
- 역할별 화면 자동 라우팅
  - 데스크 → /desk
  - 부장급 → /manager
  - 원장 → /ceo

---

#### COMMON-002: 헤더/네비게이션

**표시 항목**:
- 현재 화면 제목
- 사용자 이름
- 로그아웃
- 역할별 메뉴

---

## Phase 1: DB 스키마 (간소화)

### 핵심 테이블 (6개)

#### 1. `daily_closing` - 일일마감

```sql
CREATE TABLE daily_closing (
  closing_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  hospital_id BIGINT NOT NULL,
  closing_date DATE NOT NULL UNIQUE,
  status ENUM('pending', 'completed', 'failed') DEFAULT 'pending',

  -- 기본 통계 (일별수입통계 요약에서 추출)
  total_revenue DECIMAL(12,2) DEFAULT 0,      -- 총진료비
  insured_revenue DECIMAL(12,2) DEFAULT 0,    -- 급여총액
  uninsured_revenue DECIMAL(12,2) DEFAULT 0,  -- 비급여
  patient_count INT DEFAULT 0,                -- 내원자
  new_patient_count INT DEFAULT 0,            -- 초진수
  returning_patient_count INT DEFAULT 0,      -- 재진수

  -- 결제 수단 (일별수입통계)
  cash_amount DECIMAL(12,2) DEFAULT 0,        -- 현금소납부
  card_amount DECIMAL(12,2) DEFAULT 0,        -- 카드소납부

  -- 업로드 정보
  excel_file_names JSON,                      -- 업로드된 파일명 배열
  uploaded_at TIMESTAMP,
  uploaded_by BIGINT,

  -- 메타데이터
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_hospital_date (hospital_id, closing_date),
  INDEX idx_status (status)
);
```

---

#### 2. `daily_closing_details` - 환자별 진료 상세

```sql
CREATE TABLE daily_closing_details (
  detail_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  closing_id BIGINT NOT NULL,

  -- 환자 정보 (일일통계환자현황)
  patient_chart_no VARCHAR(20) NOT NULL,      -- 차트번호
  patient_name VARCHAR(100) NOT NULL,         -- 수진자명
  patient_phone VARCHAR(20),                  -- 전화번호
  patient_address VARCHAR(255),               -- 주소
  visit_type ENUM('new', 'returning'),        -- 신환/재진
  insurance_type VARCHAR(50),                 -- 보험구분

  -- 매출 정보 (일별수입통계 상세)
  visit_date DATE NOT NULL,                   -- 내원일/수납일
  total_revenue DECIMAL(10,2) DEFAULT 0,      -- 총진료비
  insured_amount DECIMAL(10,2) DEFAULT 0,     -- 급여총액
  uninsured_amount DECIMAL(10,2) DEFAULT 0,   -- 비급여
  copay_amount DECIMAL(10,2) DEFAULT 0,       -- 본인부담금
  cash_paid DECIMAL(10,2) DEFAULT 0,          -- 현금수납액
  card_paid DECIMAL(10,2) DEFAULT 0,          -- 카드수납액

  -- 메타데이터
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (closing_id) REFERENCES daily_closing(closing_id) ON DELETE CASCADE,
  INDEX idx_closing_patient (closing_id, patient_chart_no),
  INDEX idx_visit_type (visit_type)
);
```

---

#### 3. `patients` - 환자 마스터 (간소화)

```sql
CREATE TABLE patients (
  patient_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  hospital_id BIGINT NOT NULL,

  -- 기본 정보 (일일통계환자현황에서 수집)
  chart_no VARCHAR(20) NOT NULL UNIQUE,       -- 차트번호
  name VARCHAR(100) NOT NULL,                 -- 이름
  phone VARCHAR(20),                          -- 전화번호
  address VARCHAR(255),                       -- 주소

  -- 집계 정보
  first_visit_date DATE,                      -- 최초 내원일
  last_visit_date DATE,                       -- 최근 내원일
  visit_count INT DEFAULT 0,                  -- 총 내원 횟수
  total_revenue DECIMAL(12,2) DEFAULT 0,      -- 누적 매출

  -- 메타데이터
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_hospital (hospital_id),
  INDEX idx_chart_no (chart_no)
);
```

---

#### 4. `staff` - 직원 정보

```sql
CREATE TABLE staff (
  staff_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  hospital_id BIGINT NOT NULL,

  -- 기본 정보
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  email VARCHAR(100),
  address VARCHAR(255),

  -- 근무 정보
  department VARCHAR(50),                     -- 부서
  position VARCHAR(50),                       -- 직급
  hire_date DATE,                             -- 입사일
  employment_type ENUM('regular', 'contract', 'freelance'),

  -- 상태
  status ENUM('active', 'on_leave', 'resigned') DEFAULT 'active',
  resignation_date DATE,

  -- 기타
  memo TEXT,

  -- 메타데이터
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_hospital (hospital_id),
  INDEX idx_status (status)
);
```

---

#### 5. `staff_salary` - 급여 정보

```sql
CREATE TABLE staff_salary (
  salary_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  staff_id BIGINT NOT NULL,

  -- 급여 항목
  base_salary DECIMAL(12,2) DEFAULT 0,        -- 기본급
  meal_allowance DECIMAL(10,2) DEFAULT 0,     -- 식대
  transport_allowance DECIMAL(10,2) DEFAULT 0, -- 교통비
  other_allowance DECIMAL(10,2) DEFAULT 0,    -- 기타 수당

  -- 유효 기간
  effective_from DATE NOT NULL,
  effective_to DATE,

  -- 메타데이터
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (staff_id) REFERENCES staff(staff_id) ON DELETE CASCADE,
  INDEX idx_staff_effective (staff_id, effective_from)
);
```

---

#### 6. `excel_column_mapping` - 엑셀 매핑 설정

```sql
CREATE TABLE excel_column_mapping (
  mapping_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  hospital_id BIGINT NOT NULL,

  -- 매핑 정보
  table_name VARCHAR(100) NOT NULL,           -- 테이블명
  mapping_config JSON NOT NULL,               -- 매핑 설정

  -- 예시: {"차트번호": "patient_chart_no", "수진자명": "patient_name"}

  -- 메타데이터
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_hospital (hospital_id)
);
```

---

## Phase 1: 데이터 처리 흐름

```
[의사랑 ERP]
    │
    ├─> 4개 엑셀 파일 추출
    │
    ▼
[데스크 - DESK-001]
    │
    ├─> 파일 업로드 (드래그 앤 드롭)
    │
    ▼
[자동 파싱]
    │
    ├─> excel_column_mapping 참조
    ├─> 컬럼 매핑 적용
    ├─> 데이터 타입 검증
    │
    ▼
[DB 저장]
    │
    ├─> daily_closing (일일 집계)
    │   - 총매출, 급여/비급여
    │   - 환자 수 (신환/재진)
    │   - 결제 수단
    │
    ├─> daily_closing_details (환자별 상세)
    │   - 환자 정보
    │   - 개별 매출 정보
    │
    └─> patients (환자 마스터 업데이트)
        - 최초/최근 내원일
        - 누적 내원 횟수
        - 누적 매출
    │
    ▼
[통계 계산]
    │
    ├─> 객단가 = 총매출 ÷ 환자 수
    ├─> 재방문율 = 재진 수 ÷ 총 환자 수 × 100
    ├─> 전일 대비 증감률 계산
    │
    ▼
[대시보드 표시]
    │
    ├─> CEO-001: 원장 대시보드
    ├─> CEO-002: 매출 분석
    └─> CEO-003: 환자 분석
```

---

## Phase 1: 구현 순서 (16주)

### Week 1-2: 프로젝트 설정
- 기술 스택 선정
- 개발 환경 구축
- DB 스키마 생성
- 기본 프로젝트 구조

### Week 3-4: 엑셀 업로드 (DESK-001)
- 파일 업로드 UI
- 엑셀 파싱 로직
- 데이터 검증

### Week 5-6: 데이터 저장 및 매핑 (DESK-004)
- DB 저장 로직
- 엑셀 컬럼 매핑 UI
- 재업로드 처리

### Week 7-8: 업로드 결과 및 이력 (DESK-002, 003)
- 업로드 결과 화면
- 업로드 이력 조회
- 오류 처리

### Week 9-11: 원장 대시보드 (CEO-001~003)
- 기본 통계 계산 로직
- 대시보드 UI
- 차트 라이브러리 통합
- 매출/환자 분석 화면

### Week 12-14: 직원 관리 (MGR-001~005)
- 직원 CRUD
- 근태 관리
- 급여 관리

### Week 15-16: 통합 테스트 및 배포
- 통합 테스트
- 버그 수정
- 배포 준비
- 사용자 교육

---

## Phase 2 이후 기능 (보류)

### Phase 2 (추후 검토)
- ⏸️ 주석(주사) 통계 (파싱)
- ⏸️ 진료 유형별 매출 (파싱)
- ⏸️ 주사 종류별 세부 통계
- ⏸️ 처방 내역 상세 조회

### Phase 3 (추후 검토)
- ⏸️ 의사별 실적 조회
- ⏸️ 척추 신환 통계
- ⏸️ 목표 설정 및 관리
- ⏸️ 알림 기능

### 제외 (구현 안 함)
- ❌ 신환 출처 분석
- ❌ CRM 발송 기능
- ❌ 고급 AI 분석

---

## 성공 기준

Phase 1 완료 시 다음이 가능해야 함:

```
✅ 데스크 직원
- 매일 의사랑 엑셀 4개 업로드 (2분 이내)
- 일일마감 자동 생성 확인
- 업로드 이력 조회

✅ 원장
- 스마트폰으로 오늘 매출 확인
- 최근 7일/30일 매출 추이 확인
- 환자 수 통계 확인
- 재방문율 확인

✅ 부장급
- 직원 정보 등록/수정
- 근태 기록 관리
- 급여 정보 관리
```

---

**문서 작성**: Claude (AI Assistant)
**최종 수정일**: 2026-04-05
**버전**: 1.0
