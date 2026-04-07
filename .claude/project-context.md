# 프로젝트 컨텍스트 정보

## 프로젝트 개요
- **프로젝트명**: CringPro 2026
- **유형**: Android 네이티브 앱
- **목적**: 스마트링 웨어러블 디바이스 헬스케어 데이터 관리

## 개발 환경
- **언어**: Java 8
- **빌드 시스템**: Gradle 7.4.2
- **Min SDK**: 22 (Android 5.1)
- **Target SDK**: 33 (Android 13)
- **IDE**: Android Studio / IntelliJ IDEA

## 주요 디렉토리
```
app/src/main/java/com/jstyle/test2025/
├── activity/          # UI 화면 (Activity)
├── service/           # 백그라운드 서비스
├── ble/              # BLE 통신 관리
├── dao/              # 데이터베이스 (GreenDAO)
├── model/            # 데이터 모델
└── Util/             # 유틸리티 클래스
```

## 빌드 명령어
```bash
# Debug 빌드
./gradlew assembleDebug

# Release 빌드
./gradlew assembleRelease

# 클린 빌드
./gradlew clean build

# 특정 flavor 빌드
./gradlew assembleCringProBetaDebug
```

## 주요 기능 파일
1. **혈당 측정**: `app/src/main/java/com/jstyle/test2025/activity/BloodGlucoseActivity.java`
2. **자동 측정 서비스**: `app/src/main/java/com/jstyle/test2025/service/BloodGlucoseAutoMeasureService.java`
3. **서버 업로드**: `app/src/main/java/com/jstyle/test2025/service/BloodGlucoseUploader.java`
4. **BLE 관리**: `app/src/main/java/com/jstyle/test2025/ble/BleManager.java`

## 코딩 컨벤션
- 패키지명: 소문자, camelCase
- 클래스명: PascalCase (예: `BloodGlucoseActivity`)
- 변수명: camelCase (예: `measurementTimer`)
- 상수명: UPPER_SNAKE_CASE (예: `ACTION_START`)

## 주의사항
1. **민감한 정보 보호**
   - 서버 URL, API 키는 하드코딩 금지
   - Keystore 파일은 절대 커밋 금지
   - `local.properties`는 Git 추적 제외

2. **테스트 환경**
   - 실제 스마트링 기기 필요 (BLE 통신)
   - 서버: http://222.110.200.191:32785

3. **버전 관리**
   - main 브랜치에 직접 push 금지
   - Feature 브랜치 사용 권장
   - 커밋 메시지 명확하게 작성

## 현재 개발 상태
- ✅ 혈당 측정 기능 구현 완료
- ✅ 자동 측정 및 서버 업로드 완료
- ✅ PPG 데이터 평탄화 처리 완료
- 🔄 UI 개선 작업 진행 중 (stitch 디자인 적용)
- 📝 사용자 등록 화면 업데이트 완료

## 최근 커밋
```
94919db - add stitch assets and design files
7548a81 - update: registration/upload/keyboard
45f5e3f - Refactor: 테스트용 가짜 데이터 전송 버튼 제거
31d1dfa - Fix: ppg_data를 평탄화된 Integer 배열로 전송
cdd7313 - feat: 혈당 자동 측정 및 서버 전송 기능 구현
```

## 다음 작업 예정
- [ ] AndroidX 마이그레이션
- [ ] UI 현대화 (Material Design 3)
- [ ] Kotlin 전환 검토
- [ ] HTTPS 통신으로 변경
- [ ] 에러 핸들링 강화
