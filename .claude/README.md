# Claude Code 로컬 설정 디렉토리

이 디렉토리는 Claude Code의 프로젝트별 로컬 설정을 저장합니다.

## 파일 설명

### `permissions.json`
Claude Code가 실행할 수 있는 명령과 접근 가능한 파일 경로를 정의합니다.

**주요 섹션:**
- `autoApprove.bash`: 자동 승인할 bash 명령어 목록
- `autoApprove.fileOperations`: 파일 읽기/쓰기 권한 설정
- `restrictions`: 네트워크 및 민감한 작업 제한사항
- `projectSpecific`: 프로젝트 특화 설정

### 보안 고려사항

1. **민감한 파일 차단**
   - `local.properties` (로컬 SDK 경로)
   - `*.keystore`, `*.jks` (서명 키)
   - `gradle.properties` (API 키, 비밀번호 등)

2. **위험한 명령어 차단**
   - `rm -rf /`
   - `sudo` 명령어
   - `git push --force`
   - `git reset --hard`

3. **확인 필요 작업**
   - AndroidManifest.xml 수정
   - build.gradle 파일 변경
   - 파일 삭제 작업

## 사용 방법

### 권한 추가
새로운 명령어나 경로를 허용하려면 `permissions.json`을 편집하세요:

```json
"allowedCommands": [
  "기존 명령어...",
  "새로운 명령어"
]
```

### 권한 제한
특정 명령어나 경로를 차단하려면:

```json
"blockedCommands": [
  "위험한 명령어"
]
```

## Git 관리

⚠️ **중요**: 이 디렉토리는 `.gitignore`에 포함되어 있어 Git에 커밋되지 않습니다.
- 각 개발자는 자신의 로컬 환경에 맞게 설정을 구성해야 합니다.
- 팀 공유가 필요한 설정은 별도의 문서로 관리하세요.

## 문제 해결

### Claude Code가 권한을 인식하지 못하는 경우
1. `permissions.json` 파일의 JSON 문법이 올바른지 확인
2. Claude Code 재시작
3. 파일 권한 확인 (읽기 가능한지)

### 권한 설정이 적용되지 않는 경우
Claude Code는 현재 표준화된 permissions.json 스키마를 공식적으로 지원하지 않을 수 있습니다.
이 파일은 문서화 및 참고용으로 사용하며, 실제 권한은 Claude Code CLI의
permission mode 설정을 따릅니다.

## 참고 링크
- [Claude Code 공식 문서](https://docs.anthropic.com/claude-code)
- [Permission Modes](https://docs.anthropic.com/claude-code/permissions)
