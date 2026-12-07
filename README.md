# Keepsy Project Showcase

**https://tuktak-lab.github.io/Keepsy-Showcase/**

뷰티샵 CRM [Keepsy](https://github.com/tuktak-lab/Keepsy)를 소개하는 공개용 정적 사이트입니다. 뚝딱랩(tuktak-lab) 부트캠프 팀 프로젝트의 서비스 소개, 실제 화면, 모의 체험(Guided Demo), 아키텍처, 기술 결정, 검증 결과, 팀과 산출물 링크를 한 페이지에 담았습니다.

## Keepsy와의 관계

- 이 저장소는 Keepsy CRM과 **독립된 소개 사이트**입니다. Keepsy의 API · 인증 · DB에 연결하지 않고, Keepsy 코드를 가져다 실행하지도 않습니다.
- Keepsy 저장소와 docs 저장소는 읽기 전용 레퍼런스로만 썼습니다. 두 저장소는 이 작업으로 바뀌지 않았습니다.
- 이 사이트의 기능(Guided Demo 등)은 Keepsy MVP 구현 범위나 구현률에 포함하지 않습니다.
- 실제 CRM은 로컬 실행 전제이며 배포하지 않습니다.

## 콘텐츠 기준

| 항목 | 기준 |
| --- | --- |
| Keepsy 구현 | `b1a3d9062260ccb5d6968b5cf08b24d505c4ae29` (2026-12-03 코드 동결) |
| docs | `0177a888a9f6381ab0aec75e261c3a2ba82028c5` (2026-12-04 문서 현행화) |
| 화면 캡처 | 2026-12-07, 위 Keepsy 커밋을 로컬에서 실행 · 데모 시드(모의 데이터) |
| 검증 수치 | docs `docs/reviews/final-release-audit-2026-12-03.md` (이 사이트에서 다시 돌린 것이 아님) |

문구 · 수치의 출처는 [`src/content.ts`](src/content.ts) 각 항목 주석에 적었습니다.

## 기술 스택

- Vite 8 + React 19 + TypeScript (strict). UI 라이브러리 · 라우터 · 백엔드 · 분석 도구 없음
- 스타일: Keepsy `frontend/src/styles/base.css`의 토큰 · 유리(glass) 컴포넌트를 옮긴 [`src/styles/keepsy.css`](src/styles/keepsy.css) + 레이아웃 [`src/styles/site.css`](src/styles/site.css)
- 글꼴: Keepsy와 같은 Google Fonts(Noto Sans KR · Noto Serif KR · Playfair Display)
- 테스트: Vitest (예측 계산 · 데모 상태 전이 · 렌더링 smoke)
- 배포: GitHub Actions → GitHub Pages

## 로컬 실행 · 빌드

Node 24가 필요합니다.

```bash
npm ci
npm run dev        # http://localhost:5173/Keepsy-Showcase/
npm run typecheck
npm test
npm run build      # dist/
npm run preview    # http://localhost:4173/Keepsy-Showcase/ (빌드 결과 확인)
npm run scan       # 공개 정보 검사 (일반 패턴)
```

## 배포

`main`에 push하면 [`.github/workflows/pages.yml`](.github/workflows/pages.yml)이 `typecheck → test → build → scan`을 통과한 경우에만 GitHub Pages에 배포합니다. Pages 소스는 「GitHub Actions」입니다. 사이트는 저장소 하위 경로(`/Keepsy-Showcase/`)에서 열리므로 `vite.config.ts`의 `base`를 바꾸지 않습니다.

## 구조

```
src/content.ts        문구 · 링크 · 팀 · 수치 (여기만 고치면 대부분의 내용이 바뀜)
src/sections/         Hero · 문제 · 기능 · 아키텍처 · 기술 결정 · 검증 · 팀 · 산출물 · 한계
src/demo/             Guided Demo (state.ts 가상 데이터 · 상태 전이, predict.ts 예측 규칙, Demo.tsx 화면)
src/assets/shots/     실제 Keepsy 화면 캡처 (검토를 마친 것만)
public/og.png         공유 썸네일 · public/qr/ 발표용 QR 코드
scripts/public-scan.mjs 공개 정보 검사 (일반 패턴)
```

## Guided Demo

- 예약 → 시술 마감 → 고객 기록 → 재방문 예측 → 캠페인 → 성과 분석을 가상 고객 한 명으로 따라갑니다.
- 데이터는 `src/demo/state.ts`에 새로 정의한 공개용 가상 데이터입니다. 발표 DB를 변환한 것이 아닙니다.
- 상태는 브라우저 `localStorage`에만 저장됩니다. 새로고침해도 이어지고, 저장값이 깨지면 처음 상태로 돌아갑니다. [처음부터 다시]로 언제든 초기화합니다.
- 예측 계산(`predict.ts`)은 Keepsy `NextVisitCalculator` · `PredictionStatusClassifier`의 규칙(최근 5개 간격 평균 ± 모표준편차, 최소 ±3일, 시작 내림 · 종료 올림, 이탈 신호 기간 = 평균 간격 상한 120일)을 옮긴 것이고 경계를 테스트합니다.
- 트랜잭션 · 잠금 · 권한 · 발송은 흉내만 냅니다. 각 단계에서 「실제 Keepsy에서는 / 이 체험에서는」을 나눠 보여 줍니다. 성과 수치는 「모의 성과」로 표시합니다.

## 화면 캡처 갱신 방법

1. Keepsy 기준 커밋을 로컬에서 실행하되, 발표 · 리허설 DB가 아닌 **새 일회용 DB**에 팀 공유 데모 덤프를 복원해 씁니다. 서버를 띄우기 전에 datasource가 그 일회용 DB를 가리키는지 기동 로그로 확인합니다.
2. Playwright로 1440×900(deviceScaleFactor 1.5), JPEG 품질 82로 찍습니다. 로그인 · PIN 입력 화면은 찍지 않고, 로그인 정보는 저장소 밖 설정에서 실행할 때만 읽습니다. 캡처 스크립트는 이 저장소에 넣지 않습니다.
3. 모든 이미지를 한 장씩 열어 연락처 마스킹(`010-****-`), 「전체 번호 보기」 미펼침, 로그인 정보 · 로컬 경로 · 브라우저 UI 노출 여부를 확인한 뒤 `src/assets/shots/`에 넣습니다.
4. 일회용 DB와 띄운 서버만 정리합니다.

## 공개 정보 검사

이 저장소와 사이트는 누구나 볼 수 있습니다. **push 전마다** 아래를 모두 확인합니다.

1. `npm run build && npm run scan`: git 추적 예정 파일과 `dist/`에서 휴대폰 번호 · 이메일 · 로컬 경로 · 토큰 · 비밀 값 할당 · PIN · 학번 형식 등 **일반 패턴**을 찾습니다. 찾으면 값은 출력하지 않고 파일:줄만 출력합니다.
2. 실제 로그인 정보 · PIN · 실명 · 학번과의 대조는 **저장소 밖**의 비공개 스크립트로 합니다. 실제 값은 이 저장소 · 워크플로 · 로그에 적지 않습니다.
3. 이미지는 직접 열어 봅니다.
4. `git status --ignored`로 DB 덤프 · 로그 · 캡처 스크립트 · 녹화 파일이 추적되지 않는지 확인합니다.

GitHub Actions의 검사(1번)는 추가 방어선입니다.

## 콘텐츠 추가 (발표 후)

- **발표자료 · 시연 영상**: 공개 범위를 팀과 확인한 뒤 `src/content.ts`의 `DELIVERABLES`에 링크 그룹을 추가하고, Deliverables 섹션 아래 안내 문구를 지웁니다. 큰 파일은 저장소에 넣지 말고 외부 공개 링크로 연결합니다.
- **회고**: `src/sections/Info.tsx`의 `Limits` 아래에 섹션을 추가합니다. 발표 전에는 쓰지 않습니다.
- **팀원 실명 · 포트폴리오 링크**: 본인 동의를 받은 경우에만 `TEAM.members`에 필드를 추가합니다.

## 알려진 한계

- 화면 캡처는 데스크톱(1440px) CRM 화면입니다. Keepsy CRM 자체의 모바일 화면은 검증 범위 밖입니다.
- Guided Demo는 실제 CRM의 일부 규칙만 옮긴 설명용 체험입니다. 서버 · DB · 동시성 · 권한은 동작하지 않습니다.
- 글꼴은 Google Fonts에서 불러옵니다. 네트워크가 막힌 환경에서는 시스템 글꼴로 보입니다.
- 발표자료 · 시연 영상 · Notion 페이지는 아직 연결하지 않았습니다.
