// Guided Demo의 가상 데이터와 상태 전이. 발표 DB와 무관하게 새로 정의한 공개용 가상 데이터다.
// 실제 Keepsy의 서버 · DB · 트랜잭션은 없다: 이 파일은 화면에서 업무 흐름을 보여 주기 위한 브라우저 상태일 뿐이다.

export const STEPS = ['reserve', 'close', 'record', 'predict', 'campaign', 'results'] as const;
export type Step = (typeof STEPS)[number];

export const DEMO_DAY = '2026-12-10'; // 체험 기준일 (목)
export const OPEN = 10 * 60;
export const CLOSE = 20 * 60;
export const SLOT = 30;

export const MENU = { name: '젤 원컬러', category: '네일', minutes: 90, price: 50_000 };
export const NAIL_CYCLE = { minDays: 21, maxDays: 28 };
export const STAFF = '네일 디자이너';

// 네일 디자이너의 12/10 기존 예약 (분 단위). 이름은 모두 가상.
export const BOOKED = [
  { start: 10 * 60, end: 11 * 60 + 30, name: '정다온(가상)' },
  { start: 13 * 60, end: 15 * 60, name: '윤채아(가상)' },
  { start: 16 * 60 + 30, end: 18 * 60, name: '서지유(가상)' },
];

export const CUSTOMER = {
  name: '김하늘(가상)',
  phoneMasked: '010-****-0101',
  phone: '010-0000-0101',
  pastNail: ['2026-06-04', '2026-07-09', '2026-08-13', '2026-09-21', '2026-10-30'],
  pastMemo: '누드핑크 원컬러 선호, 큐티클 정리 꼼꼼히.',
};

// 캠페인 대상 후보 (네일 · 주기 도래 가정). 동의하지 않은 고객은 자동 제외된다.
export const TARGETS = [
  { name: CUSTOMER.name, phone: '010-****-0101', consent: true },
  { name: '이소라(가상)', phone: '010-****-0102', consent: true },
  { name: '박도윤(가상)', phone: '010-****-0103', consent: false },
];

export const SEND_AT = '2027-01-15 14:00'; // 예측 기간(01-13 ~ 01-20) 안의 낮 시간
export const TEMPLATE = '{고객명}님, 킵시 데모 뷰티샵입니다. 지난 {최근시술} 시술 후 {경과일}일이 지났어요. 편하실 때 예약해 주세요.';
export const AD_HEAD = '(광고)킵시 데모 뷰티샵 02-000-0000';
export const AD_TAIL = '무료수신거부 080-000-0000';

export type State = {
  step: Step;
  start: number | null; // 고른 시작 시각(분)
  reserved: boolean;
  pay: '카드' | '현금' | '계좌이체';
  memo: string;
  closed: boolean;
  today: string; // 예측 단계의 「오늘」
  night: boolean;
  reviewed: boolean;
  sent: boolean;
  elapsed: boolean; // 성과 단계: 14일 경과(모의)
};

export const initialState: State = {
  step: 'reserve',
  start: null,
  reserved: false,
  pay: '카드',
  memo: '',
  closed: false,
  today: DEMO_DAY,
  night: false,
  reviewed: false,
  sent: false,
  elapsed: false,
};

export type Action =
  | { type: 'go'; step: Step }
  | { type: 'pick'; start: number }
  | { type: 'reserve' }
  | { type: 'pay'; pay: State['pay'] }
  | { type: 'memo'; memo: string }
  | { type: 'close' }
  | { type: 'today'; today: string }
  | { type: 'night'; night: boolean }
  | { type: 'review'; reviewed: boolean }
  | { type: 'send' }
  | { type: 'elapse' }
  | { type: 'reset' };

/** 시작 시각이 영업시간 안이고 기존 예약과 겹치지 않는지. 끝나는 시각에 바로 다음 예약 시작은 허용 (결정 C7). */
export const isFree = (start: number, minutes = MENU.minutes) =>
  start >= OPEN && start + minutes <= CLOSE && BOOKED.every((b) => start + minutes <= b.start || start >= b.end);

/** 단계에 들어갈 수 있는지: 앞 단계의 결과가 있어야 한다. */
export function canEnter(s: State, step: Step): boolean {
  switch (step) {
    case 'reserve':
      return true;
    case 'close':
      return s.reserved;
    case 'record':
    case 'predict':
    case 'campaign':
      return s.closed;
    case 'results':
      return s.sent;
  }
}

export function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'go':
      return canEnter(s, a.step) ? { ...s, step: a.step } : s;
    case 'pick':
      return s.reserved || !isFree(a.start) ? s : { ...s, start: a.start };
    case 'reserve':
      return s.start === null || s.reserved ? s : { ...s, reserved: true, step: 'close' };
    case 'pay':
      return s.closed ? s : { ...s, pay: a.pay };
    case 'memo':
      return s.closed ? s : { ...s, memo: a.memo.slice(0, 200) };
    case 'close':
      return !s.reserved || s.closed ? s : { ...s, closed: true, step: 'record' };
    case 'today':
      return { ...s, today: a.today };
    case 'night':
      return s.sent ? s : { ...s, night: a.night };
    case 'review':
      return s.sent ? s : { ...s, reviewed: a.reviewed };
    case 'send':
      // 검토 체크 전 · 야간(대상 전원이 야간 광고에 동의하지 않음)에는 보낼 수 없다
      return !s.closed || !s.reviewed || s.night || s.sent ? s : { ...s, sent: true };
    case 'elapse':
      return s.sent ? { ...s, elapsed: true } : s;
    case 'reset':
      return initialState;
  }
}

/** 새로고침 복구: 저장값이 깨졌거나 모양이 다르면 처음 상태로. */
export function restore(raw: string | null): State {
  if (!raw) return initialState;
  try {
    const v = JSON.parse(raw) as Partial<State>;
    const keys = Object.keys(initialState) as (keyof State)[];
    if (!v || typeof v !== 'object' || !keys.every((k) => typeof v[k] === typeof initialState[k] || (k === 'start' && (v.start === null || typeof v.start === 'number')))) {
      return initialState;
    }
    if (!STEPS.includes(v.step as Step)) return initialState;
    return v as State;
  } catch {
    return initialState;
  }
}

/** 가상 휴대폰에 보일 메시지: (광고) · 수신거부는 자동으로 붙고 편집할 수 없다. */
export const composeAd = (name: string) =>
  `${AD_HEAD}\n${TEMPLATE.replace('{고객명}', name.replace('(가상)', '')).replace('{최근시술}', MENU.name).replace('{경과일}', '36')}\n${AD_TAIL}`;
