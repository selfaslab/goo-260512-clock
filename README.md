# Glass Clock · Seoul

**480×240** 고정 크기의 글래스모피즘(Glassmorphism) UI로, **한국 표준시(KST, UTC+9)** 기준 아날로그 시계와 미니 캘린더를 한 화면에 보여 주는 웹 MVP입니다.

## 특징

- **시간**: 서울(한국) 기준. **인터넷 공개 시간 API**와 한 번 맞춘 뒤 `Date.now()`에 **보정 오프셋**을 더해, PC 시계가 어긋나 있어도 표시를 가능한 한 실제 시각에 가깝게 맞춥니다. (5분마다 재동기화, 실패 시 마지막 성공값 유지 → API 모두 실패 시 로컬 시계만 사용)
- **KST 계산**: 대한민국은 서머타임이 없으므로, 보정된 시각에 대해 **UTC+9**로 시·분·초를 계산합니다.
- **캘린더**: `Asia/Seoul` 기준으로 오늘·월 그리드를 표시합니다(동일 보정 시각 사용).
- **디자인**: 반투명 패널, `backdrop-blur`, 은은한 테두리와 그라데이션 배경.
- **설정 바로가기**: 시계 패널 **왼쪽 상단** 설정 아이콘 → OS **날짜 및 시간** 설정(Windows·macOS 딥링크, Linux는 검색 안내).

## 보안·API 키

- 이 저장소와 앱 코드에는 **API 키·비밀 토큰·환경변수 형태의 자격 증명을 넣지 않습니다.**
- 사용하는 시간 API는 **인증 없이 호출 가능한 공개 HTTPS** 엔드포인트만 사용합니다(`worldtimeapi.org`, 실패 시 `timeapi.io` 보조).

## 필요 환경

- [Node.js](https://nodejs.org/) 18 이상 권장
- npm (또는 호환 패키지 매니저)

## 설치 및 실행

```bash
npm install
npm run dev
```

브라우저에서 터미널에 표시된 주소(기본 `http://localhost:5173/`)로 접속합니다.

## 빌드

```bash
npm run build
npm run preview
```

## 프로젝트 구조 (요약)

| 경로 | 설명 |
|------|------|
| `src/services/seoulDateTime.ts` | KST 시각·캘린더 그리드 계산 |
| `src/services/networkTimeSync.ts` | 공개 API로 PC 시계와의 오프셋(ms) 계산 |
| `src/services/systemDateTimeSettings.ts` | OS 날짜/시간 설정 열기 |
| `src/hooks/useNetworkTimeOffset.ts` | 주기적 네트워크 시간 동기화 |
| `src/hooks/useSeoulClockAnimation.ts` | `requestAnimationFrame`으로 바늘 갱신 |
| `src/components/features/Clock.tsx` | 아날로그 시계 |
| `src/components/features/Calendar.tsx` | 미니 캘린더 |
| `src/components/SystemClockSettingsButton.tsx` | 설정 바로가기 버튼 |

## 참고

- **네트워크**가 막히거나 시간 API가 모두 실패하면, 보정값이 적용되지 않아 **PC 로컬 시계**에 의존합니다. 방화벽·회사 프록시 환경에서는 공개 API 접속이 제한될 수 있습니다.
- 시계 패널 **설정 아이콘**으로 Windows **설정 → 시간 및 언어 → 날짜 및 시간** 등을 열어 PC 시계를 맞출 수 있습니다.
- 일부 브라우저에서는 `ms-settings:` 같은 **특수 URL**이 차단될 수 있습니다. 그때는 OS 설정 앱을 직접 열어 주세요.

## 저장소

- https://github.com/selfaslab/goo-260512-clock.git

## 라이선스

개인 학습·포트폴리오 용도로 자유롭게 수정해 사용하셔도 됩니다. 상용 배포 시 사용한 폰트·에셋의 라이선스를 각각 확인하세요.
