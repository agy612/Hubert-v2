# COMMON-004: 설정

## 1. 기본 정보
- **화면 ID**: COMMON-004
- **화면 이름**: 설정
- **사용자 역할**: 공통 (All)
- **접근 경로**: `/settings`
- **우선순위**: Phase 2
- **디바이스**: PC 우선, 모바일 지원

---

## 2. 화면 목적

### 2.1 주요 목적
사용자 개인 설정(비밀번호, 알림 등)과 병원 공통 설정(목표값, 근무 시간 등)을 관리

### 2.2 사용자 시나리오

**시나리오 1: 비밀번호 변경**
> "데스크 직원이 비밀번호를 변경하려 합니다. COMMON-004 화면에서 '개인 설정' 탭을 선택하고, 현재 비밀번호를 입력한 후 새 비밀번호를 2회 입력하여 변경합니다."

**시나리오 2: 병원 정보 수정 (부장급/원장)**
> "부장급 직원이 병원 전화번호를 변경하려 합니다. '병원 설정' 탭에서 전화번호를 수정하고 저장합니다."

---

## 3. 레이아웃 구조

### 3.1 PC 레이아웃
```
┌─────────────────────────────────────────────────────────────┐
│ 헤더 (COMMON-002)                                            │
├─────────────────────────────────────────────────────────────┤
│ ⚙️ 설정                                                      │
│                                                               │
│ ┌──────────────┬──────────────┬──────────────┐              │
│ │ 개인 설정    │ 병원 설정    │ 알림 설정    │              │
│ └──────────────┴──────────────┴──────────────┘              │
│                                                               │
│ ┌─────────────────────────────────────────────────────┐      │
│ │ 👤 개인 설정                                         │      │
│ ├─────────────────────────────────────────────────────┤      │
│ │                                                       │      │
│ │ 이름: 김데스크 (변경 불가)                          │      │
│ │ 이메일: [kim@hospital.com                         ] │      │
│ │                                                       │      │
│ │ 비밀번호 변경:                                       │      │
│ │ 현재 비밀번호: [          ]                         │      │
│ │ 새 비밀번호:   [          ]                         │      │
│ │ 비밀번호 확인: [          ]                         │      │
│ │                                                       │      │
│ │                               [비밀번호 변경]        │      │
│ │                                                       │      │
│ └─────────────────────────────────────────────────────┘      │
│                                                               │
│                                      [저장]                   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. UI 요소 상세

### 4.1 탭 네비게이션
1. **개인 설정**: 모든 역할
2. **병원 설정**: 부장급, 원장만
3. **알림 설정**: 원장만 (CEO-008과 동일)

### 4.2 개인 설정
- **이름**: 변경 불가 (회색 표시)
- **이메일**: 변경 가능
- **비밀번호 변경**: 현재 + 새 비밀번호 2회 입력

### 4.3 병원 설정 (부장급/원장)
- **병원명**: 텍스트 입력
- **전화번호**: 전화번호 형식
- **주소**: 우편번호 API 연동
- **사업자등록번호**: 숫자 형식

### 4.4 알림 설정 (원장)
- CEO-008 내용과 동일

---

## 5. 인터랙션 및 동작

### 5.1 비밀번호 변경
```javascript
async function changePassword(currentPassword, newPassword, confirmPassword) {
  // 유효성 검사
  if (newPassword !== confirmPassword) {
    showToast('새 비밀번호가 일치하지 않습니다.', 'error');
    return;
  }

  if (newPassword.length < 8) {
    showToast('비밀번호는 8자 이상이어야 합니다.', 'error');
    return;
  }

  const response = await POST('/api/settings/change-password', {
    userId: currentUser.userId,
    currentPassword: currentPassword,
    newPassword: newPassword
  });

  if (response.success) {
    showToast('비밀번호가 변경되었습니다.', 'success');
    clearPasswordFields();
  }
}
```

### 5.2 개인 정보 저장
```javascript
async function savePersonalSettings(email) {
  const response = await PUT('/api/settings/personal', {
    userId: currentUser.userId,
    email: email
  });

  if (response.success) {
    showToast('개인 정보가 저장되었습니다.', 'success');
  }
}
```

### 5.3 병원 정보 저장
```javascript
async function saveHospitalSettings(hospitalData) {
  const response = await PUT('/api/settings/hospital', {
    hospitalId: currentUser.hospitalId,
    name: hospitalData.name,
    phone: hospitalData.phone,
    address: hospitalData.address,
    businessNumber: hospitalData.businessNumber
  });

  if (response.success) {
    showToast('병원 정보가 저장되었습니다.', 'success');
  }
}
```

---

## 6. 데이터 및 API

### 6.1 GET `/api/settings`

**응답**:
```json
{
  "success": true,
  "data": {
    "personal": {
      "name": "김데스크",
      "email": "kim@hospital.com"
    },
    "hospital": {
      "name": "우리병원",
      "phone": "02-1234-5678",
      "address": "서울특별시 강남구...",
      "businessNumber": "123-45-67890"
    }
  }
}
```

### 6.2 POST `/api/settings/change-password`
**요청**: 현재 비밀번호, 새 비밀번호
**응답**: 성공/실패

---

## 7. 에러 처리
- 현재 비밀번호 오류: "현재 비밀번호가 일치하지 않습니다."
- 새 비밀번호 불일치: "새 비밀번호가 일치하지 않습니다."
- 비밀번호 길이: "비밀번호는 8자 이상이어야 합니다."

---

**작성일**: 2026-04-05
**작성자**: Claude (AI Assistant)
