# MGR-009: CRM 발송 설정

## 1. 기본 정보
- **화면 ID**: MGR-009
- **화면 이름**: CRM 발송 설정
- **사용자 역할**: 부장급 (Manager)
- **접근 경로**: `/manager/crm/settings`
- **우선순위**: Phase 2
- **디바이스**: PC 전용

---

## 2. 화면 목적

### 2.1 주요 목적
SMS, 카카오톡, 이메일 등 CRM 발송 채널을 설정하고, 메시지 템플릿을 관리하며, 자동 발송 규칙을 구성하여 환자 소통 자동화

### 2.2 사용자 시나리오

**시나리오 1: SMS 템플릿 생성**
> "생일 축하 메시지를 자동으로 발송하려 합니다. MGR-009 화면에서 '메시지 템플릿' 탭을 선택하고 [템플릿 추가] 버튼을 클릭합니다. 템플릿 이름을 '생일 축하'로 입력하고, 메시지 내용에 '[환자명]님, 생일을 축하드립니다!'를 입력한 후 저장합니다."

**시나리오 2: 자동 발송 규칙 설정**
> "신환 환자에게 내원 감사 메시지를 자동으로 발송하려 합니다. '자동 발송 규칙' 탭에서 [규칙 추가]를 클릭하고, 발송 조건을 '신환 등록 후 1일'로 설정합니다. 발송 채널은 'SMS'를 선택하고, 템플릿은 '내원 감사'를 선택한 후 저장합니다."

---

## 3. 레이아웃 구조

### 3.1 PC 레이아웃
```
┌─────────────────────────────────────────────────────────────┐
│ 헤더 (COMMON-002)                                            │
├─────────────────────────────────────────────────────────────┤
│ 💬 CRM 발송 설정                                             │
│                                                               │
│ ┌──────────────┬──────────────┬──────────────┐              │
│ │ 발송 채널    │ 메시지 템플릿│ 자동 발송 규칙│              │
│ └──────────────┴──────────────┴──────────────┘              │
│                                                               │
│ ┌─────────────────────────────────────────────────────┐      │
│ │ 📱 발송 채널 설정                                    │      │
│ ├─────────────────────────────────────────────────────┤      │
│ │                                                       │      │
│ │ ☑ SMS (활성화)                                       │      │
│ │   - API 키: ****************                        │      │
│ │   - 발신 번호: 02-1234-5678                         │      │
│ │   - 잔여 건수: 950건                                 │      │
│ │   [설정 수정]                                         │      │
│ │                                                       │      │
│ │ ☐ 카카오톡 (비활성화)                                │      │
│ │   [채널 연동하기]                                     │      │
│ │                                                       │      │
│ │ ☑ 이메일 (활성화)                                    │      │
│ │   - SMTP 서버: smtp.gmail.com                       │      │
│ │   - 발신 이메일: clinic@hospital.com                │      │
│ │   [설정 수정]                                         │      │
│ │                                                       │      │
│ └─────────────────────────────────────────────────────┘      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. UI 요소 상세

### 4.1 탭 네비게이션
1. **발송 채널**: SMS, 카카오톡, 이메일 연동 설정
2. **메시지 템플릿**: 템플릿 목록 및 추가/수정
3. **자동 발송 규칙**: 자동 발송 조건 및 템플릿 매핑

### 4.2 발송 채널 설정

#### SMS
- **활성화 토글**: ☑ / ☐
- **API 키**: 마스킹된 텍스트 (편집 가능)
- **발신 번호**: 전화번호 형식
- **잔여 건수**: 숫자 (실시간 조회)

#### 카카오톡
- **활성화 토글**: ☑ / ☐
- **채널 연동**: [채널 연동하기] 버튼 (카카오 비즈니스 계정 연동)
- **채널명**: 연동 후 표시

#### 이메일
- **활성화 토글**: ☑ / ☐
- **SMTP 서버**: smtp.gmail.com 등
- **포트**: 587 (TLS) 또는 465 (SSL)
- **발신 이메일**: 이메일 주소
- **비밀번호**: 마스킹된 텍스트

### 4.3 메시지 템플릿

#### 템플릿 목록 테이블
- **컬럼**: 템플릿명, 채널, 내용 미리보기, 생성일, 작업
- **[템플릿 추가]**: 모달 열기

#### 템플릿 추가/수정 모달
```
┌─────────────────────────────────┐
│ 📝 메시지 템플릿 추가/수정       │
├─────────────────────────────────┤
│ 템플릿명: [생일 축하          ] │
│ 채널: ○ SMS ○ 카카오톡 ○ 이메일│
│                                  │
│ 메시지 내용:                     │
│ ┌───────────────────────────┐  │
│ │[환자명]님, 생일을 축하드립│  │
│ │니다! 건강하고 행복한 한 해│  │
│ │되시길 바랍니다.           │  │
│ │                            │  │
│ │- [병원명] 드림            │  │
│ └───────────────────────────┘  │
│                                  │
│ 변수 삽입: [환자명] [병원명]    │
│            [예약일시] [의사명]  │
│                                  │
│ 글자 수: 85 / 90 (SMS 기준)    │
│                                  │
│      [취소]         [저장]      │
└─────────────────────────────────┘
```

### 4.4 자동 발송 규칙

#### 규칙 목록 테이블
- **컬럼**: 규칙명, 발송 조건, 채널, 템플릿, 상태, 작업
- **[규칙 추가]**: 모달 열기

#### 규칙 추가/수정 모달
```
┌─────────────────────────────────┐
│ ⚙️ 자동 발송 규칙 추가/수정      │
├─────────────────────────────────┤
│ 규칙명: [신환 감사 메시지     ] │
│                                  │
│ 발송 조건:                       │
│ [신환 등록 후 ▼] [1] 일 후      │
│                                  │
│ 발송 시간:                       │
│ ○ 즉시  ● 예약 (오전 10:00)    │
│                                  │
│ 발송 채널: [SMS ▼]              │
│ 템플릿: [내원 감사 ▼]           │
│                                  │
│ 활성화: ☑                       │
│                                  │
│      [취소]         [저장]      │
└─────────────────────────────────┘
```

---

## 5. 인터랙션 및 동작

### 5.1 채널 연동
```javascript
// SMS 채널 설정
async function saveSMSSettings(apiKey, senderNumber) {
  const response = await POST('/api/manager/crm/channels/sms', {
    hospitalId: currentUser.hospitalId,
    apiKey: apiKey,
    senderNumber: senderNumber
  });

  if (response.success) {
    showToast('SMS 채널이 설정되었습니다.', 'success');
    reloadChannelSettings();
  }
}
```

### 5.2 템플릿 저장
```javascript
// 메시지 템플릿 저장
async function saveTemplate(templateData) {
  // 변수 검증 ([환자명], [병원명] 등)
  const variables = extractVariables(templateData.content);

  const response = await POST('/api/manager/crm/templates', {
    hospitalId: currentUser.hospitalId,
    name: templateData.name,
    channel: templateData.channel, // 'sms' | 'kakao' | 'email'
    content: templateData.content,
    variables: variables
  });

  if (response.success) {
    showToast('템플릿이 저장되었습니다.', 'success');
    closeModal();
    reloadTemplates();
  }
}

// 변수 추출
function extractVariables(content) {
  const regex = /\[([^\]]+)\]/g;
  const matches = content.matchAll(regex);
  return Array.from(matches, m => m[1]);
}
```

### 5.3 자동 발송 규칙 저장
```javascript
// 자동 발송 규칙 저장
async function saveAutoSendRule(ruleData) {
  const response = await POST('/api/manager/crm/auto-send-rules', {
    hospitalId: currentUser.hospitalId,
    name: ruleData.name,
    condition: ruleData.condition, // 'new_patient_after_1d', 'birthday', etc.
    delayDays: ruleData.delayDays,
    sendTime: ruleData.sendTime, // 'immediate' or 'HH:MM'
    channel: ruleData.channel,
    templateId: ruleData.templateId,
    enabled: ruleData.enabled
  });

  if (response.success) {
    showToast('자동 발송 규칙이 저장되었습니다.', 'success');
    closeModal();
    reloadAutoSendRules();
  }
}
```

---

## 6. 데이터 및 API

### 6.1 GET `/api/manager/crm/channels`

**응답**:
```json
{
  "success": true,
  "data": {
    "sms": {
      "enabled": true,
      "apiKey": "sk_live_****************",
      "senderNumber": "02-1234-5678",
      "remainingCount": 950
    },
    "kakao": {
      "enabled": false,
      "channelId": null
    },
    "email": {
      "enabled": true,
      "smtpServer": "smtp.gmail.com",
      "smtpPort": 587,
      "senderEmail": "clinic@hospital.com"
    }
  }
}
```

### 6.2 GET `/api/manager/crm/templates`

**응답**:
```json
{
  "success": true,
  "data": {
    "templates": [
      {
        "templateId": "TPL001",
        "name": "생일 축하",
        "channel": "sms",
        "content": "[환자명]님, 생일을 축하드립니다!",
        "variables": ["환자명"],
        "createdAt": "2026-04-05T10:00:00Z"
      }
    ]
  }
}
```

### 6.3 GET `/api/manager/crm/auto-send-rules`

**응답**:
```json
{
  "success": true,
  "data": {
    "rules": [
      {
        "ruleId": "RULE001",
        "name": "신환 감사 메시지",
        "condition": "new_patient_after_1d",
        "delayDays": 1,
        "sendTime": "10:00",
        "channel": "sms",
        "templateId": "TPL002",
        "enabled": true
      }
    ]
  }
}
```

---

## 7. 에러 처리
- API 키 오류: "유효하지 않은 API 키입니다."
- 발신 번호 미등록: "발신 번호가 등록되지 않았습니다."
- 템플릿 변수 오류: "템플릿에 정의되지 않은 변수가 사용되었습니다."

---

## 8. 보안
- API 키 마스킹 표시 (****************)
- SMTP 비밀번호 암호화 저장
- 발송 권한 검증

---

**작성일**: 2026-04-05
**작성자**: Claude (AI Assistant)
