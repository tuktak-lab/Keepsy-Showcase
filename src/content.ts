// 사이트의 모든 문구 · 링크 · 수치. 출처는 각 항목 주석에 적는다.
// 기준: Keepsy b1a3d90 (2026-12-03 코드 동결), docs 0177a88.
import shotDashboard from './assets/shots/dashboard.jpg';
import shotReservations from './assets/shots/reservations.jpg';
import shotCustomer from './assets/shots/customer-summary.jpg';
import shotHistory from './assets/shots/customer-historybook.jpg';
import shotClosing from './assets/shots/closing.jpg';
import shotInsights from './assets/shots/insights.jpg';
import shotCampaignNew from './assets/shots/campaign-new.jpg';
import shotCampaignDetail from './assets/shots/campaign-detail.jpg';
import shotPhone from './assets/shots/virtual-phone.jpg';
import shotAnalytics from './assets/shots/analytics.jpg';
import shotStaff from './assets/shots/analytics-staff.jpg';
import shotPermissions from './assets/shots/settings-permissions.jpg';
import shotEnglish from './assets/shots/english-insights.jpg';

export const BASE = {
  keepsy: 'b1a3d9062260ccb5d6968b5cf08b24d505c4ae29',
  docs: '0177a888a9f6381ab0aec75e261c3a2ba82028c5',
  captured: '2026-12-07',
};

const KEEPSY = 'https://github.com/tuktak-lab/Keepsy';
const DOCS = 'https://github.com/tuktak-lab/docs';
const doc = (path: string) => `${DOCS}/blob/${BASE.docs}/${path}`;

export const LINKS = {
  keepsy: KEEPSY,
  docs: DOCS,
  showcase: 'https://github.com/tuktak-lab/Keepsy-Showcase',
  keepsyCommit: `${KEEPSY}/commit/${BASE.keepsy}`,
  docsCommit: `${DOCS}/commit/${BASE.docs}`,
  ci: `${KEEPSY}/actions/workflows/ci.yml`,
};

export type Shot = { src: string; alt: string };
export const SHOTS = {
  dashboard: { src: shotDashboard, alt: 'Keepsy 대시보드: 전체 고객, 주기 도래 고객, 이번 주 예약, 고객 재방문 상태 도넛 차트' },
  reservations: { src: shotReservations, alt: '예약 · 일정 관리: 스탭별 주간 캘린더' },
  customer: { src: shotCustomer, alt: '고객 상세: 방문 요약과 시술 카테고리별 다음 방문 예측' },
  history: { src: shotHistory, alt: '시술 히스토리북: 방문별 시술 · 담당 스탭 기록' },
  closing: { src: shotClosing, alt: '시술 마감 카드: 실제 시술, 결제 금액 · 수단, 방문 메모, 동의 받기' },
  insights: { src: shotInsights, alt: '재방문 관리(인사이트): 주기 도래 · 이탈 신호 · 장기 미방문 탭과 우선순위 목록' },
  campaignNew: { src: shotCampaignNew, alt: '새 캠페인 만들기: 카테고리 · 상태로 대상 선택, 수신 미동의 · 재발송 제한 자동 제외, 템플릿, 대조군' },
  campaignDetail: { src: shotCampaignDetail, alt: '캠페인 결과: 전환 퍼널, 대조군 비교, 연결 매출' },
  phone: { src: shotPhone, alt: '가상 휴대폰: (광고) 표기와 무료수신거부 번호가 붙은 가상 발송 메시지' },
  analytics: { src: shotAnalytics, alt: '성과 분석: 매출, 방문 수, 예측 적중률, 주기 내 재방문율' },
  staff: { src: shotStaff, alt: '직원별 성과: 단독 매출, 함께 한 시술, 60일 재방문율' },
  permissions: { src: shotPermissions, alt: '권한 관리: 기능별 공용 / PIN 토글과 원장 PIN 고정 항목' },
  english: { src: shotEnglish, alt: '관리자 화면 영어 전환: Revisit management 화면' },
} satisfies Record<string, Shot>;

// README · 기획서 1장
export const HERO = {
  eyebrow: 'Beauty Shop CRM · Team Project',
  title: ['고객의 취향 · 사진 · 메모를', '잘 간직하는 뷰티샵 CRM'],
  lead: '흩어진 고객 기록을 한 화면에 모으고, 다시 올 때가 된 고객을 놓치지 않게 합니다.',
  flow: '기록 → 분석 → 재방문',
  team: '뚝딱랩 (tuktak-lab) · 을지대 X 원티드 포텐업 서비스 개발',
  notice: '부트캠프 팀 프로젝트입니다. 운영 중인 상용 서비스가 아니며, 모든 화면의 데이터는 모의 데이터입니다.',
};

// 기획서 2장 표. 기획서는 원장 · 직원 인터뷰 없이 유사 서비스 조사와 가정으로 작성됐다 (기획서 1 · 2 · 13장).
export const PROBLEMS = [
  {
    title: '흩어진 고객 정보',
    now: '예약 · 결제 · 시술 사진 · 상담 메모가 인스타그램 · 카카오톡 · 네이버 등 서로 다른 앱에 있습니다.',
    answer: '고객 상세 한 화면에 방문 리듬, 취향, 사진, 메모, 주의사항을 모읍니다.',
  },
  {
    title: '직원 간 정보 단절',
    now: '담당 직원의 기억과 개인 메신저에 의존해, 담당이 바뀌거나 쉬는 날이면 취향 · 주의사항이 빠집니다.',
    answer: '매장 단위로 공유되는 기록과, 매장 PC 한 대를 함께 쓰는 PIN 근무자 전환.',
  },
  {
    title: '재방문 시점 놓침',
    now: '고객마다 주기가 다른데 기준 없이 감으로 연락하고, 이탈 신호를 늦게 알아챕니다.',
    answer: '고객 × 시술 카테고리별 방문 간격으로 「다음 방문 기간」을 예측하고 우선순위대로 보여 줍니다.',
  },
  {
    title: '캠페인과 성과 확인의 어려움',
    now: '발송 대상과 문구를 매번 손으로 고르고, 보낸 뒤 실제로 다시 왔는지 확인하기 어렵습니다.',
    answer: '대상 선정 → 템플릿 → 검토 체크 → 가상 발송, 이후 재예약 · 재방문 · 연결 매출과 대조군 비교까지.',
  },
];
export const PROBLEM_NOTE =
  '문제 정의는 유사 CRM 서비스 조사와 고객 입장 의견으로 세운 가정입니다. 원장 · 직원 인터뷰는 하지 않았고, 시장 조사 수치도 사용하지 않았습니다. (기획서 1 · 2장)';

export type Feature = {
  id: string;
  label: string;
  title: string;
  points: string[];
  route: string;
  shot: Shot;
};
// 화면 경로: docs ARCHITECTURE 4장 「화면 경로」. 설명: 기획서 6 · 8 · 9장, 실제 화면.
export const FEATURES: Feature[] = [
  {
    id: 'dashboard',
    label: '대시보드',
    title: '오늘 매장에서 챙길 일을 한눈에',
    points: ['오늘 예약, 마감 안 된 예약, 주기 도래 고객 수', '이번 주 요일별 예약과 고객 재방문 상태', '최근 캠페인 재예약 전환율'],
    route: '/dashboard',
    shot: SHOTS.dashboard,
  },
  {
    id: 'reservations',
    label: '예약',
    title: '스탭별 빈 시간만 고르는 예약 캘린더',
    points: ['같은 스탭의 예약된 시간은 처음부터 고를 수 없음 (결정 C7)', '영업시간 · 정기 휴무 · 임시 휴무 반영', '일간은 스탭별, 주간은 요일별 보기'],
    route: '/reservations',
    shot: SHOTS.reservations,
  },
  {
    id: 'closing',
    label: '시술 마감',
    title: '마감 카드 한 번 저장으로 결제 · 방문 · 예약 완료',
    points: ['실제 받은 시술, 결제 금액 · 수단, 방문 메모를 한 카드에서', '저장은 한 트랜잭션 (결정 F9)', '사진 · 동의는 따로 저장해 실패해도 마감은 유지'],
    route: '/reservations/closing?id=',
    shot: SHOTS.closing,
  },
  {
    id: 'customer',
    label: '고객 · 히스토리북',
    title: '고객 한 명의 맥락을 한 화면에',
    points: ['방문 요약 · 방문 리듬 타임라인 · 시술별 예측', '시술 히스토리북(방문별 · 사진 갤러리), 상담 메모, 수신 이력', '연락처는 서버 응답에서 마스킹 (NFR-04)'],
    route: '/customers/detail?id=',
    shot: SHOTS.customer,
  },
  {
    id: 'insights',
    label: '재방문 예측',
    title: '다시 올 때가 된 고객부터',
    points: ['주기 도래 · 이탈 신호 · 장기 미방문으로 분류', '경과 비율 → 수신 동의 → 6개월 결제액 순 우선순위', '연락함 · 보류 표시로 중복 연락 방지'],
    route: '/insights',
    shot: SHOTS.insights,
  },
  {
    id: 'campaign',
    label: '캠페인',
    title: '검토를 거쳐야 보낼 수 있는 캠페인',
    points: ['수신 미동의 · 거부 · 재발송 제한 고객은 대상에서 자동 제외', '(광고) · 발신 번호 · 무료수신거부 문구 자동 삽입', '검토 체크 전 발송 불가, 야간(21~08시) 광고 제한, 대조군 선택'],
    route: '/campaigns/new',
    shot: SHOTS.campaignNew,
  },
  {
    id: 'phone',
    label: '가상 휴대폰',
    title: '실제 문자 대신 가상 발송기와 가상 휴대폰',
    points: ['고객 번호로 받은 메시지를 최신순으로 확인', '[수신거부]를 누르면 마케팅 수신이 철회됨', '실제 문자 발송 API는 붙이지 않음 (결정 A6)'],
    route: '/virtual-phone',
    shot: SHOTS.phone,
  },
  {
    id: 'analytics',
    label: '성과 분석',
    title: '보낸 뒤 실제로 다시 왔는지',
    points: ['발송 → 도달 → 재예약 → 재방문 퍼널과 연결 매출', '대조군과 나란히 비교 (차이 값은 계산하지 않음)', '주기 내 재방문율 · 예측 적중률'],
    route: '/analytics',
    shot: SHOTS.analytics,
  },
  {
    id: 'staff',
    label: '직원별 성과',
    title: '원장만 보는 매출 · 직원별 성과',
    points: ['단독 매출 · 함께 한 시술 · 공동 시술 매출을 이중 합산 없이', '60일 매장 재방문율 · 같은 직원 재방문율', '원장 PIN 고정 기능 (결정 F95)'],
    route: '/analytics#staff',
    shot: SHOTS.staff,
  },
  {
    id: 'permissions',
    label: '권한 · PIN',
    title: '매장 PC 한 대를 함께 쓰는 POS식 권한',
    points: ['매장 로그인 → 근무자 PIN으로 전환', '기능별 공용 / PIN 토글, 매출 · 설정은 원장 PIN 고정', 'PIN 인증은 10분 유지, [연장] 가능 (결정 F82)'],
    route: '/settings',
    shot: SHOTS.permissions,
  },
  {
    id: 'i18n',
    label: '한국어 · 영어',
    title: '외국인 직원을 위한 관리자 화면 언어 전환',
    points: ['관리자 화면 한국어 · 영어', '고객에게 보내는 문구는 한국어', '서버 오류 사유도 화면 언어로 표시'],
    route: '(모든 관리자 화면)',
    shot: SHOTS.english,
  },
];

// docs ARCHITECTURE 2 · 3 · 4 · 6 · 7장
export const STACK = [
  ['Frontend', 'Next.js 16 정적 빌드(output: export) · React 19 · TypeScript (strict)'],
  ['Backend', 'Java 21 · Spring Boot 4.2 (Web, Security 세션, Data JPA, Validation) · Gradle'],
  ['Database', 'MySQL 8.4 · Flyway V1 ~ V18 · ddl-auto validate'],
  ['Test · CI', 'JUnit(테스트 전용 DB) · node:test · GitHub Actions(backend · frontend 둘 다 통과해야 머지)'],
];

export type Highlight = {
  id: string;
  title: string;
  problem: string;
  recorded: string;
  comparison: string;
  choice: string;
  impl: string[];
  verified: string[];
  limits: string;
  refs: string;
};
// 출처: 결정체크리스트(C7 · F7 · F8 · F9 · E4 · A3 · F82 · F95), ARCHITECTURE 5 · 6 · 7 · 9장,
// docs/reviews/final-release-audit-2026-12-03.md 4장, Keepsy 코드(b1a3d90).
export const HIGHLIGHTS: Highlight[] = [
  {
    id: 'reservation',
    title: '같은 스탭 · 같은 시간 예약 중복 막기',
    problem: '두 직원이 같은 스탭의 같은 시간을 거의 동시에 예약하면, 화면에서 빈 시간을 보여 주는 것만으로는 중복을 막을 수 없습니다.',
    recorded:
      '처음 초안은 「겹침 경고만 하고 저장 허용」이었습니다. 2026-11-21에 「한 스탭은 한 번에 한 손님만 받는다」로 전제를 고쳐, 네이버 예약처럼 예약된 시간을 처음부터 고를 수 없게 바꿨습니다 (결정 C7).',
    comparison:
      '단순 중복 조회만으로는 조회와 저장 사이에 다른 요청이 끼어들 수 있습니다. 시간 범위 겹침은 일반 UNIQUE 제약으로 표현하기 어렵습니다. 낙관적 락은 충돌 시 재시도 처리가 필요합니다. 예약과 휴무 등록이 같은 스탭 행을 기준으로 직렬화되는 비관적 락이 이 도메인에 맞습니다.',
    choice: '저장 직전에 담당 스탭 행을 SELECT … FOR UPDATE로 잠그고, 같은 트랜잭션에서 빈 시간을 다시 검사합니다.',
    impl: ['ReservationAppService → lockStaff(스탭 행 잠금) → AvailableTimes 재검사 → 실패 시 reservation_conflict', '휴무 등록도 같은 스탭 행을 잠가 예약과 직렬화 (ARCHITECTURE 5장 「잠금 순서」)'],
    verified: ['ReservationLockTest · DayOffLockTest', '최종 감사: 같은 스탭 · 같은 시간 동시 예약 10건 → 1건 성공 · 9건 충돌', '예약 등록과 임시 휴무 등록 동시 44회 → 둘 다 성공한 경우 0건'],
    limits: '한 스탭 행에 요청이 몰리면 순서대로 기다립니다. 소규모 매장 기준에서는 문제가 되지 않는다고 판단했습니다.',
    refs: '결정 C7 · ARCHITECTURE 5장 · 최종 감사 4장',
  },
  {
    id: 'closing',
    title: '시술 마감 한 번으로 결제 · 방문 · 예약 완료',
    problem: '결제, 방문 기록, 시술 목록, 예약 완료, 캠페인 귀속이 따로 저장되면, 일부만 성공한 상태가 남아 매출 · 예측 · 성과가 서로 어긋납니다.',
    recorded:
      '마감 카드를 영역별 API · 권한으로 나누고, 「마감 저장」만 한 트랜잭션으로 묶었습니다. 사진 업로드 실패는 다시 올리면 됩니다 (결정 F9 · E4). 결제가 같은 트랜잭션에 들어가도록 결제(PAY)를 visit 패키지에 두었습니다.',
    comparison:
      '모든 것을 한 요청에 넣으면 파일 업로드 실패가 결제까지 되돌립니다. 모두 따로 저장하면 부분 실패를 화면에서 복구해야 합니다. 금액 · 기록처럼 함께 맞아야 하는 것만 묶는 것이 경계입니다.',
    choice: 'POST /api/reservations/{id}/closing 하나가 결제 · 방문 · 시술 · 메모 · 예약 완료 · 귀속을 한 @Transactional로 저장합니다.',
    impl: ['VisitAppService.close, 잠금 순서 고객 → 예약 → 방문', '정정: 결제 취소는 결제만, 방문 삭제는 마감 되돌리기(예약 확정 복귀 · 결제 취소 · 기록 삭제 · 예측 재계산) (결정 F8 · F77)'],
    verified: ['VisitClosingTest · VisitClosingLockTest', '최종 감사: 같은 예약 동시 마감 5건 → 1건 성공 · 결제 1건'],
    limits: '추가 결제의 서버 멱등성, 결제 수정 · 취소의 잠금(@Version)은 없습니다. ARCHITECTURE 9장에 수용한 한계로 남겼습니다.',
    refs: '결정 F8 · F9 · E4 · F77 · ARCHITECTURE 6 · 9장',
  },
  {
    id: 'auth',
    title: '세션 + 근무자 PIN, 그리고 매장별 데이터 격리',
    problem: '매장 PC 한 대를 여러 직원이 함께 쓰면서도, 매출 · 연락처 같은 민감한 기능은 사람별로 열고 닫아야 합니다. 다른 매장 데이터는 절대 보이면 안 됩니다.',
    recorded:
      '직원별 계정 대신 매장 로그인 + 근무자 PIN(POS 방식)으로 바꾸고, 기능별 공용 / PIN 토글을 두었습니다 (결정 A3). PIN 인증은 인증 시각부터 10분이고 서버 권한 검사에도 적용됩니다 (F82). 매출 · 성과 분석은 원장 PIN으로만 열립니다 (F95).',
    comparison:
      '화면에서 버튼을 숨기는 것은 권한 검사가 아닙니다. 그래서 모든 API가 같은 검사 순서를 거치게 했습니다. 프론트와 백엔드가 같은 출처라 토큰 대신 세션 쿠키(HttpOnly · SameSite · CSRF)를 씁니다.',
    choice: '모든 업무 테이블에 shop_id를 두고, FeatureGuard가 매장 세션 → 현재 근무자 → 기능 설정(공용 · PIN · 원장 PIN) → 데이터의 매장 순으로 검사합니다. 다른 매장 데이터는 404로 응답합니다.',
    impl: ['common/security: FeatureGuard · ShopSession · SecurityConfig', '비밀번호 · PIN은 BCrypt 해시, 연락처 마스킹은 서버 응답 단계'],
    verified: ['ShopScopeTest', '최종 감사: 다른 매장 ID로 22개 요청 → 모두 not_found', '일반 스탭 PIN으로 원장 전용 · 성과 API 21개 → 모두 owner_pin_required'],
    limits: '로컬 시연 범위라 Secure 쿠키 · HTTPS는 켜지 않았습니다. 목록 조회의 접근 기록(NFR-06) 범위는 「검토 필요」로 남아 있습니다.',
    refs: '결정 A3 · F82 · F95 · NFR-03 · ARCHITECTURE 6 · 9장',
  },
  {
    id: 'campaign',
    title: '캠페인 중복 발송 막기와 성과 귀속',
    problem: '발송 버튼을 두 번 누르거나 예약 발송과 즉시 발송이 겹치면, 같은 고객에게 광고가 두 번 나갈 수 있습니다. 보낸 뒤의 재방문을 어떤 캠페인 성과로 볼지도 정해야 합니다.',
    recorded:
      '「조건부 UPDATE로 상태 전이 + 발송 기록 고유 제약」을 택했습니다. 결정 기록의 이유: 비관적 락은 검사가 끝날 때까지 락을 잡고, 낙관적 락(@Version)은 예외를 409로 바꾸는 처리가 더 필요해서, SQL 한 문장인 조건부 UPDATE가 가장 단순하다 (결정 F7).',
    comparison:
      '상태 전이를 한 문장으로 끝내면, 영향받은 행이 1일 때만 진행하는 규칙 하나로 동시 요청을 정리할 수 있습니다. (캠페인, 고객) 고유 제약이 두 번째 방어선입니다.',
    choice: 'UPDATE … SET status = SENDING WHERE status IN (DRAFT, SCHEDULED)가 성공한 요청만 발송 기록을 만들고, 가상 발송기가 결과를 채웁니다.',
    impl: ['CampaignSendService · VirtualMessageSender(결과 갱신) · 예약 발송 스케줄러', '귀속: 발송 후 기본 14일, 같은 시술 카테고리, 기간 안 첫 예약을 가장 최근 발송에 연결 (FR-ANL-03)', '대조군은 대상 중 무작위로 보내지 않은 고객 (결정 F41)'],
    verified: ['CampaignSendTest', '성과 화면의 퍼널 · 대조군 · 연결 매출은 모의 데이터로 계산한 값'],
    limits: '메시지 큐 없이 @Scheduled로 처리합니다. 모의 데이터라 전환율 · 매출 수치는 실제 매장 성과가 아닙니다.',
    refs: '결정 F7 · F15 · F41 · F56 · ARCHITECTURE 7장',
  },
];

// docs/reviews/final-release-audit-2026-12-03.md, ARCHITECTURE 8 · 9장
export const VERIFICATION = {
  recorded: [
    { k: '백엔드 테스트', v: '745개 통과', note: '실패 · 건너뜀 0, Spotless 통과 (감사 기준 c4644d8, 이후 백엔드 변경 없음)' },
    { k: '프론트 테스트', v: '255개 통과', note: '13a00f1 (코드 동결 b1a3d90과 같은 트리), lint 오류 0' },
    { k: 'CI', v: 'backend · frontend 성공', note: '코드 동결 커밋 b1a3d90의 main CI' },
    { k: '동시성', v: '예약 10건 → 1건', note: '같은 스탭 · 같은 시간 동시 예약. 동시 마감 5건 → 결제 1건' },
    { k: '매장 격리', v: '22건 모두 404', note: '다른 매장 ID로 보낸 요청' },
    { k: '문서 정합성', v: '코드 ↔ 문서 현행화', note: 'docs 0177a888 (2026-12-04, 결정 F94 ~ F99 반영)' },
  ],
  perf:
    '성능 측정은 모의 데이터(고객 3,000명 · 방문 19,061건 · 예약 20,445건), 단일 PC, 동시 사용자 부하 없이 EXPLAIN ANALYZE로 했습니다. 예: 매장 요약의 신규 고객 수 조회는 visit 인덱스로 18.6ms → 5.6ms(대표값). 일반적인 성능 개선 수치로 쓰지 않습니다. (ARCHITECTURE 8장)',
  unverified: [
    '프론트 E2E 자동 테스트는 없습니다.',
    'Safari · 모바일 브라우저에서 CRM 화면은 확인하지 않았습니다.',
    '사진이 있는 상태의 백업 · 복원은 확인하지 않았습니다.',
    '예측 적중률은 모의 데이터 기준이라 알고리즘의 정확성을 증명하지 않습니다.',
  ],
};

// 팀 구성: 2026-11-23 초기 이슈 배정과 2026-12-03 최종 검증 분담 (docs final-release-audit 4장). 실명 · 사진은 싣지 않는다.
export const TEAM = {
  name: '뚝딱랩 (tuktak-lab)',
  program: '을지대 X 원티드 포텐업 서비스 개발',
  period: '2026.11.19 기획 시작 → 2026.12.03 코드 동결 → 2026.12.10 최종 발표',
  members: [
    { id: 'tjddnjs0316', part: 'Backend', area: '공통 기반 · 계정 · 매장 설정 · 발송 파이프라인', check: '권한 · PIN · 설정 · 휴무 검증' },
    { id: 'wol20670', part: 'Backend', area: '고객 · 사진 · 재방문 예측 · 캠페인 작성', check: '최종 검증 총괄 · DB · 시연 자동화' },
    { id: 'SeungBinYang', part: 'Backend', area: '예약 · 방문 · 결제 · 대시보드 · 검색 · 템플릿 · 성과 분석', check: '매출 · 성과 SQL 검증' },
    { id: 'yoosoo2217', part: 'Frontend', area: '화면 디자인 · Next.js 정적 빌드 전환', check: '결제 이력 수정 · 정상 시나리오 검증' },
    { id: 'tjtndud2', part: 'Frontend', area: 'API 연동 · 화면 구현', check: '예외 · 다국어 · 마스킹 검증' },
  ],
  note: '담당 영역은 초기 이슈 배정(2026-11-23)과 최종 검증 분담(2026-12-03) 기준이며, 구현 중에는 서로의 영역을 함께 맡았습니다.',
};

// 실제로 열리는 공개 링크만. 발표자료 · 시연 영상은 12/10 발표 뒤 추가한다 (README 「산출물 추가」).
export const DELIVERABLES = [
  { group: '저장소', items: [
    { name: 'Keepsy 구현 저장소', desc: 'Spring Boot 백엔드 · Next.js 프론트 · CI', href: LINKS.keepsy },
    { name: '기획 · 설계 저장소', desc: '기획서 · 요구사항 · 결정 · 설계 문서', href: LINKS.docs },
  ] },
  { group: '기획', items: [
    { name: '기획서', desc: '문제 정의 · 타깃 · 업무 흐름 · 예측 규칙', href: doc('%EA%B8%B0%ED%9A%8D%EC%84%9C.md') },
    { name: '요구사항명세서', desc: '기능 · 비기능 요구사항과 수용 기준', href: doc('%EC%9A%94%EA%B5%AC%EC%82%AC%ED%95%AD%EB%AA%85%EC%84%B8%EC%84%9C.md') },
    { name: '결정체크리스트', desc: '설계 결정과 변경 이유 (A · C · E · F 번호)', href: doc('%EA%B2%B0%EC%A0%95%EC%B2%B4%ED%81%AC%EB%A6%AC%EC%8A%A4%ED%8A%B8.md') },
  ] },
  { group: '설계', items: [
    { name: 'ARCHITECTURE', desc: '구조 · ERD(5장) · 권한 · 알려진 한계', href: doc('docs/ARCHITECTURE.md') },
    { name: 'CONTRACTS', desc: 'API 계약 · 오류 코드 · 기능 키', href: doc('docs/CONTRACTS.md') },
    { name: 'DEVELOPMENT', desc: 'Git 전략 · 코드 규칙 · 실행 명령 · 테스트 전략', href: doc('docs/DEVELOPMENT.md') },
  ] },
  { group: '검증', items: [
    { name: '최종 검증 기록', desc: '2026-12-03 코드 동결 검증 (테스트 · 동시성 · 권한)', href: doc('docs/reviews/final-release-audit-2026-12-03.md') },
    { name: 'Keepsy CI', desc: 'GitHub Actions 실행 기록', href: LINKS.ci },
  ] },
];

// ARCHITECTURE 9장 「알려진 한계와 미구현」, 기획서 13장
export const LIMITS = [
  { title: '로컬 실행 · 배포 없음', body: '프론트(3000)와 백엔드(8080)를 한 PC에서 따로 실행합니다. 운영 인프라 · HTTPS · 백업은 범위 밖입니다.' },
  { title: '가상 메시지 발송', body: '실제 문자 발송 API를 붙이지 않았습니다. 가상 발송기가 결과를 만들고, 가상 휴대폰에서 확인합니다.' },
  { title: '모의 데이터 검증', body: '모든 검증 · 성능 · 성과 수치는 시드로 만든 모의 데이터 기준입니다. 실제 매장 운영 결과가 아닙니다.' },
  { title: '수용한 한계', body: '추가 결제 멱등성 없음, 결제 수정 잠금 없음, 프론트 E2E 없음, 목록 조회 접근 기록 범위(NFR-06) 검토 필요.' },
  { title: '원장 · 직원 미검증', body: '기획 단계에서 원장 · 직원 인터뷰를 하지 않아, 매장 쪽 문제 정의는 가정으로 남아 있습니다.' },
];
export const NEXT = ['프론트 · 백엔드 한 서버 실행 (ARCHITECTURE 3장 [제안])', '사진 저장소를 S3 호환 저장소로 교체', '메시지 번역 · 실제 발송 연동은 법무 검토 뒤 확장'];
