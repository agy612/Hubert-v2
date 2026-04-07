# DESK-006: 마감 체크리스트

## 1. 기본 정보
- **화면 ID**: DESK-006
- **화면 이름**: 마감 체크리스트
- **사용자 역할**: 데스크 (Desk Staff)
- **접근 경로**: `/desk/daily-closing/checklist/:id`
- **우선순위**: Phase 2
- **디바이스**: PC 우선, 태블릿 지원

---

## 2. 화면 목적

### 2.1 주요 목적
일일마감 시 확인해야 할 항목을 체크리스트로 관리하여 누락 방지 및 정확한 마감 프로세스 보장

### 2.2 사용자 시나리오

**시나리오 1: 마감 체크리스트 확인**
> "데스크 직원이 오늘 일일마감을 완료하기 전 체크리스트를 확인합니다. DESK-006 화면에서 '현금 집계 완료', '카드 매출 확인', '진료 차트 정리' 등 7개 항목을 순서대로 체크합니다. 모든 항목을 체크하면 [마감 완료] 버튼이 활성화됩니다."

**시나리오 2: 특이사항 기록**
> "'환자 컴플레인 발생' 항목에 체크하고, 특이사항 메모에 '환자 대기 시간 관련 컴플레인'을 기록합니다."

---

## 3. 레이아웃 구조

### 3.1 PC 레이아웃
```
┌─────────────────────────────────────────────────────────────┐
│ 헤더 (COMMON-002)                                            │
├─────────────────────────────────────────────────────────────┤
│ ✅ 일일마감 체크리스트                        [← 마감 결과]  │
│                                                               │
│ 날짜: 2026-04-05 (금)                                        │
│ 진행률: ████████░░ 6/10 (60%)                                │
│                                                               │
│ ┌─────────────────────────────────────────────────────┐      │
│ │ 📋 필수 체크 항목                                    │      │
│ ├─────────────────────────────────────────────────────┤      │
│ │                                                       │      │
│ │ ☑ 1. 현금 집계 완료                                 │      │
│ │ ☑ 2. 카드 매출 확인                                 │      │
│ │ ☑ 3. 진료 차트 정리 (차트 수: 42건)                │      │
│ │ ☑ 4. 예약 확인 (내일 예약: 38건)                   │      │
│ │ ☐ 5. 재고 확인 (소모품, 약품)                      │      │
│ │ ☐ 6. 시설 점검 (청소, 소독)                        │      │
│ │ ☑ 7. 내일 준비사항 확인                             │      │
│ │                                                       │      │
│ └─────────────────────────────────────────────────────┘      │
│                                                               │
│ ┌─────────────────────────────────────────────────────┐      │
│ │ ⚠️ 특이사항 체크                                     │      │
│ ├─────────────────────────────────────────────────────┤      │
│ │                                                       │      │
│ │ ☐ 환자 컴플레인 발생                                │      │
│ │ ☐ 기기 고장/오류                                    │      │
│ │ ☑ 기타                                              │      │
│ │                                                       │      │
│ │   메모: [재고 부족 - 일회용 장갑 주문 필요       ] │      │
│ │                                                       │      │
│ └─────────────────────────────────────────────────────┘      │
│                                                               │
│ 완료자: 김데스크                    완료 시각: 18:30         │
│                                                               │
│         [저장]                            [마감 완료]         │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. UI 요소 상세

### 4.1 진행률 바
- 체크된 항목 / 전체 필수 항목
- 색상: 파란색 (60% 이상), 주황색 (30-59%), 빨간색 (30% 미만)

### 4.2 필수 체크 항목
- 7~10개 항목
- 체크박스: ☑ (완료), ☐ (미완료)
- 항목별 부가 정보 표시 (예: 차트 수, 예약 수)

### 4.3 특이사항 체크
- 선택 항목
- 체크 시 메모 입력란 활성화

### 4.4 액션 버튼
- **[저장]**: 현재 체크 상태 임시 저장
- **[마감 완료]**: 모든 필수 항목 체크 시 활성화

---

## 5. 인터랙션 및 동작

### 5.1 체크리스트 조회
```javascript
async function loadChecklist(closingId) {
  const response = await GET(`/api/desk/daily-closing/${closingId}/checklist`);

  if (response.success) {
    setChecklistItems(response.data.items);
    setProgress(calculateProgress(response.data.items));
  }
}

// 진행률 계산
function calculateProgress(items) {
  const requiredItems = items.filter(item => item.required);
  const checkedItems = requiredItems.filter(item => item.checked);
  return (checkedItems.length / requiredItems.length) * 100;
}
```

### 5.2 체크 상태 저장
```javascript
async function saveChecklist(closingId, checklistData) {
  const response = await POST(`/api/desk/daily-closing/${closingId}/checklist`, {
    hospitalId: currentUser.hospitalId,
    items: checklistData.items,
    specialNotes: checklistData.specialNotes,
    completedBy: currentUser.userId
  });

  if (response.success) {
    showToast('저장되었습니다.', 'success');
  }
}
```

### 5.3 마감 완료
```javascript
async function completeClosing(closingId) {
  // 모든 필수 항목 체크 확인
  if (!allRequiredChecked()) {
    showToast('모든 필수 항목을 체크해주세요.', 'error');
    return;
  }

  const response = await POST(`/api/desk/daily-closing/${closingId}/complete`, {
    hospitalId: currentUser.hospitalId,
    completedBy: currentUser.userId
  });

  if (response.success) {
    showToast('일일마감이 완료되었습니다.', 'success');
    navigateTo('/desk/dashboard');
  }
}
```

---

## 6. 데이터 및 API

### 6.1 GET `/api/desk/daily-closing/:closingId/checklist`

**응답**:
```json
{
  "success": true,
  "data": {
    "closingId": "CLO20260405",
    "date": "2026-04-05",
    "items": [
      {
        "itemId": 1,
        "name": "현금 집계 완료",
        "required": true,
        "checked": true,
        "note": null
      },
      {
        "itemId": 2,
        "name": "카드 매출 확인",
        "required": true,
        "checked": true,
        "note": null
      }
    ],
    "specialNotes": "재고 부족 - 일회용 장갑 주문 필요",
    "completedBy": "김데스크",
    "completedAt": "2026-04-05T18:30:00Z"
  }
}
```

---

**작성일**: 2026-04-05
**작성자**: Claude (AI Assistant)
