# CEO-009: AI 분석 및 예측

## 1. 기본 정보
- **화면 ID**: CEO-009
- **화면 이름**: AI 분석 및 예측
- **사용자 역할**: 원장 (CEO/Director)
- **접근 경로**: `/ceo/ai-insights`
- **우선순위**: Phase 3
- **디바이스**: 모바일 우선, PC/태블릿 지원

---

## 2. 화면 목적

### 2.1 주요 목적
머신러닝 기반 데이터 분석 및 예측을 통해 미래 매출 예측, 환자 이탈 위험 감지, 최적 운영 시간 제안 등 인사이트 제공

### 2.2 사용자 시나리오

**시나리오 1: 다음 달 매출 예측**
> "원장님이 5월 매출 예측치를 확인하고 싶습니다. CEO-009 화면에서 'AI 매출 예측' 카드를 확인하니 예측 매출이 7,200만원 (±300만원)으로 표시됩니다. 과거 패턴 분석에 따르면 5월은 평년 대비 6% 증가 예상이라는 설명도 함께 표시됩니다."

**시나리오 2: 환자 이탈 위험 알림**
> "AI 분석 결과 '최근 3개월간 재진율이 하락하고 있으며, 15명의 환자가 이탈 위험군입니다'라는 인사이트가 표시됩니다. [상세 보기]를 클릭하여 이탈 위험 환자 목록을 확인합니다."

---

## 3. 레이아웃 구조

### 3.1 PC 레이아웃
```
┌─────────────────────────────────────────────────────────────┐
│ 헤더 (COMMON-002)                                            │
├─────────────────────────────────────────────────────────────┤
│ 🤖 AI 분석 및 예측                                           │
│                                                               │
│ 마지막 업데이트: 2026-04-05 09:00                            │
│                                                               │
│ ┌──────────────────────────┬──────────────────────────┐      │
│ │ 📈 매출 예측 (다음 달)    │ 👥 환자 이탈 위험        │      │
│ │                           │                           │      │
│ │ 예측: ₩72,000,000        │ 위험군: 15명             │      │
│ │ 오차범위: ±₩3,000,000    │ 재진율 하락 추세 감지   │      │
│ │                           │                           │      │
│ │ 💡 인사이트:              │ 💡 권장사항:             │      │
│ │ 5월은 평년 대비 6% 증가  │ CRM 발송으로 재방문 유도│      │
│ │ 예상 (최근 3년 평균)     │                           │      │
│ │                           │                           │      │
│ │ [상세 보기]              │ [환자 목록 보기]         │      │
│ └──────────────────────────┴──────────────────────────┘      │
│                                                               │
│ ┌─────────────────────────────────────────────────────┐      │
│ │ 🕐 최적 운영 시간 제안                               │      │
│ ├─────────────────────────────────────────────────────┤      │
│ │                                                       │      │
│ │ AI 분석 결과, 화요일/목요일 오후 3-5시에 환자가    │      │
│ │ 가장 적습니다. 이 시간을 휴게 시간으로 활용하면    │      │
│ │ 직원 피로도를 줄이고 전체 만족도를 높일 수 있습니다│      │
│ │                                                       │      │
│ │ [시간대별 분석 보기]                                 │      │
│ └─────────────────────────────────────────────────────┘      │
│                                                               │
│ ┌─────────────────────────────────────────────────────┐      │
│ │ 📊 주요 KPI 트렌드 및 예측                           │      │
│ │                                                       │      │
│ │ [선 그래프: 매출, 환자 수, 재진율의 과거 + 예측]   │      │
│ │                                                       │      │
│ └─────────────────────────────────────────────────────┘      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. UI 요소 상세

### 4.1 AI 인사이트 카드

#### 매출 예측
- **예측값**: ₩72,000,000
- **오차범위**: ±₩3,000,000 (95% 신뢰구간)
- **인사이트**: 텍스트 설명
- **[상세 보기]**: 예측 근거 및 과거 정확도 표시

#### 환자 이탈 위험
- **위험군 환자 수**: 15명
- **감지 패턴**: 재진율 하락, 방문 간격 증가
- **권장사항**: CRM 발송, 전화 상담 등
- **[환자 목록 보기]**: 위험군 환자 목록 모달

### 4.2 최적 운영 시간 제안
- AI 분석 결과 텍스트
- 근거 데이터: 시간대별 환자 분포
- **[시간대별 분석 보기]**: 히트맵 차트

### 4.3 주요 KPI 트렌드 및 예측
- **선 그래프**:
  - 실적 데이터 (과거 6개월): 실선
  - 예측 데이터 (향후 3개월): 점선
- **KPI**: 매출, 환자 수, 재진율
- **색상**: 매출 파란색, 환자 수 초록색, 재진율 주황색

---

## 5. AI 분석 항목

### 5.1 매출 예측
```javascript
// 시계열 예측 모델 (ARIMA, Prophet 등)
const revenuePrediction = {
  predictedValue: 72000000,
  confidenceInterval: {
    lower: 69000000,
    upper: 75000000
  },
  accuracy: 0.92, // 과거 예측 정확도 92%
  insight: "5월은 평년 대비 6% 증가 예상 (최근 3년 평균)"
};
```

### 5.2 환자 이탈 위험 감지
```javascript
// 이탈 위험 점수 (0-100)
const churnRiskDetection = {
  highRiskPatients: 15,
  criteria: {
    noVisitDays: 90, // 90일 이상 미방문
    revisitRateDecline: true, // 재진율 하락 추세
    lastVisitSentiment: "negative" // 마지막 방문 시 불만족 (설문 등)
  },
  recommendation: "CRM 발송으로 재방문 유도"
};
```

### 5.3 최적 운영 시간
```javascript
// 시간대별 환자 밀집도 분석
const optimalOperationHours = {
  lowTrafficPeriods: [
    { dayOfWeek: "화", startHour: 15, endHour: 17 },
    { dayOfWeek: "목", startHour: 15, endHour: 17 }
  ],
  highTrafficPeriods: [
    { dayOfWeek: "월", startHour: 10, endHour: 12 },
    { dayOfWeek: "금", startHour: 14, endHour: 16 }
  ],
  suggestion: "화요일/목요일 오후 3-5시를 휴게 시간으로 활용 권장"
};
```

---

## 6. 인터랙션 및 동작

### 6.1 AI 분석 데이터 로드
```javascript
async function loadAIInsights() {
  setLoading(true);

  const response = await GET('/api/ceo/ai-insights', {
    hospitalId: currentUser.hospitalId
  });

  if (response.success) {
    setRevenuePrediction(response.data.revenuePrediction);
    setChurnRisk(response.data.churnRisk);
    setOptimalHours(response.data.optimalHours);
    setKpiTrends(response.data.kpiTrends);
  }

  setLoading(false);
}
```

### 6.2 예측 상세 보기
```javascript
function showRevenuePredictionDetail() {
  showModal({
    title: '매출 예측 상세',
    content: (
      <div>
        <h3>예측 모델</h3>
        <p>Prophet (Facebook 시계열 예측 모델)</p>

        <h3>예측 근거</h3>
        <ul>
          <li>최근 12개월 매출 패턴</li>
          <li>계절성 요인 (봄철 환자 증가 추세)</li>
          <li>전년 동월 대비 성장률</li>
        </ul>

        <h3>과거 정확도</h3>
        <p>최근 6개월 예측 평균 정확도: 92%</p>

        <h3>예측 그래프</h3>
        <img src="..." alt="예측 그래프" />
      </div>
    )
  });
}
```

---

## 7. 데이터 및 API

### 7.1 GET `/api/ceo/ai-insights`

**응답**:
```json
{
  "success": true,
  "data": {
    "lastUpdated": "2026-04-05T09:00:00Z",
    "revenuePrediction": {
      "predictedValue": 72000000,
      "confidenceInterval": {
        "lower": 69000000,
        "upper": 75000000
      },
      "accuracy": 0.92,
      "insight": "5월은 평년 대비 6% 증가 예상"
    },
    "churnRisk": {
      "highRiskPatients": 15,
      "recommendation": "CRM 발송으로 재방문 유도"
    },
    "optimalHours": {
      "lowTrafficPeriods": [ /* ... */ ],
      "suggestion": "화요일/목요일 오후 3-5시 휴게 시간 권장"
    },
    "kpiTrends": {
      "historical": [ /* 과거 6개월 */ ],
      "predicted": [ /* 향후 3개월 예측 */ ]
    }
  }
}
```

---

## 8. AI 모델 정보

### 8.1 사용 가능한 AI 모델
- **매출 예측**: Prophet (Facebook), ARIMA
- **이탈 위험**: Random Forest Classifier
- **패턴 분석**: K-Means Clustering

### 8.2 학습 데이터
- 최소 6개월 이상의 일일마감 데이터 필요
- 환자 방문 이력 데이터
- 계절성 및 요일 패턴

### 8.3 모델 업데이트
- 매일 자동 재학습 (새로운 데이터 반영)
- 정확도 모니터링 및 개선

---

**작성일**: 2026-04-05
**작성자**: Claude (AI Assistant)
**참고**: AI 기능은 충분한 데이터 축적 후 활성화 권장
