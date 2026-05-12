# Glass Clock

**480×240** 고정 크기의 글래스모피즘(Glassmorphism) UI로, **컴퓨터(OS)에 설정된 로컬 시각·타임존**을 그대로 반영한 아날로그 시계와 미니 캘린더를 한 화면에 보여 주는 웹 MVP입니다. 한국 시간으로 고정하지 않습니다.

<img width="778" height="394" alt="clock" src="https://github.com/user-attachments/assets/5e5e6566-f311-4c96-812b-2e6625ab6c5e" />


## 특징

- **시간**: `Date`의 로컬 시·분·초·밀리초(`getHours()` 등)를 사용해 **시스템 시계와 동일**하게 표시합니다.
- **캘린더**: 같은 로컬 기준으로 이번 달 그리드와 오늘 날짜를 표시합니다. 월/연도 라벨은 OS 로케일에 맞게 `Intl`로 포맷합니다.
- **디자인**: 반투명 패널, `backdrop-blur`, 은은한 테두리와 그라데이션 배경.
- **설정 바로가기**: 시계 패널 **왼쪽 상단** 설정 아이콘 → OS **날짜 및 시간** 설정(Windows·macOS 딥링크, Linux는 검색 안내).

## 보안

- 이 저장소와 앱 코드에는 **API 키·비밀 토큰**을 넣지 않으며, 외부 시간 API를 호출하지 않습니다.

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
| `src/services/localDateTime.ts` | 로컬 시각·캘린더 그리드 계산 |
| `src/services/systemDateTimeSettings.ts` | OS 날짜/시간 설정 열기 |
| `src/hooks/useLocalClockAnimation.ts` | `requestAnimationFrame`으로 바늘 갱신 |
| `src/components/features/Clock.tsx` | 아날로그 시계 |
| `src/components/features/Calendar.tsx` | 미니 캘린더 |
| `src/components/SystemClockSettingsButton.tsx` | 설정 바로가기 버튼 |

## 참고

- 표시는 **PC 시스템 시계**를 따릅니다. OS에서 시간대를 바꾸면 시계·캘린더도 그에 맞게 바뀝니다.
- 시계 패널 **설정 아이콘**으로 Windows **설정 → 시간 및 언어 → 날짜 및 시간** 등을 열 수 있습니다.
- 일부 브라우저에서는 `ms-settings:` 같은 **특수 URL**이 차단될 수 있습니다. 그때는 OS 설정 앱을 직접 열어 주세요.

## 저장소

- https://github.com/selfaslab/goo-260512-clock.git

## 라이선스

개인 학습·포트폴리오 용도로 자유롭게 수정해 사용하셔도 됩니다. 상용 배포 시 사용한 폰트·에셋의 라이선스를 각각 확인하세요.
