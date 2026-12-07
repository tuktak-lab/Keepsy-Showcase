// Keepsy 예측 규칙을 설명용으로 옮긴 순수 함수.
// 원본: Keepsy b1a3d90 backend/.../prediction/NextVisitCalculator.java, PredictionStatusClassifier.java
// 옮긴 범위: 일반 방문만(주기 계산 제외 · 종료 신호 메뉴는 체험에 없음), 다음 예약이 없는 경우만.

/** 'YYYY-MM-DD' ↔ UTC 기준 일수. 시간대와 무관하게 날짜만 다룬다. */
export const toDay = (iso: string) => Math.round(Date.parse(iso + 'T00:00:00Z') / 86_400_000);
export const toIso = (day: number) => new Date(day * 86_400_000).toISOString().slice(0, 10);

export type Cycle = { minDays: number; maxDays: number };
export type Prediction = {
  visitCount: number;
  intervals: number[];
  mean: number | null;
  deviation: number | null;
  averageInterval: number;
  start: string;
  end: string;
};
export type Status = 'SCHEDULED' | 'DUE' | 'CHURN_SIGNAL' | 'LONG_ABSENT';

const RECENT_INTERVALS = 5;
const MIN_DEVIATION_DAYS = 3;
const EPSILON = 1e-9;
const floorDiv = (a: number, b: number) => Math.floor(a / b);

/** 다음 방문 기간. 방문 3회 이상: 최근 5개 간격 평균 ± 모표준편차(최소 ±3일), 시작 내림 · 종료 올림. 2회: 실제 간격과 기본 주기의 절충. 1회: 기본 주기. */
export function predict(visitDates: string[], base: Cycle): Prediction | null {
  const days = [...visitDates].map(toDay).sort((a, b) => a - b);
  if (days.length === 0) return null;
  const last = days[days.length - 1];
  const from = Math.max(1, days.length - RECENT_INTERVALS);
  const intervals: number[] = [];
  for (let i = from; i < days.length; i++) intervals.push(days[i] - days[i - 1]);

  let startOffset: number;
  let endOffset: number;
  let mean: number | null = null;
  let deviation: number | null = null;
  if (days.length >= 3) {
    mean = intervals.reduce((s, v) => s + v, 0) / intervals.length;
    const m = mean;
    const sd = Math.sqrt(intervals.reduce((s, v) => s + (v - m) ** 2, 0) / intervals.length);
    deviation = Math.max(sd, MIN_DEVIATION_DAYS);
    startOffset = Math.floor(mean - deviation + EPSILON);
    endOffset = Math.ceil(mean + deviation - EPSILON);
  } else if (days.length === 2) {
    const interval = intervals[0];
    startOffset = floorDiv(2 * interval + 3 * base.minDays - base.maxDays, 4);
    endOffset = -floorDiv(-(2 * interval + 3 * base.maxDays - base.minDays), 4);
  } else {
    startOffset = base.minDays;
    endOffset = base.maxDays;
  }
  // Java Math.round는 .5에서 올림
  const averageInterval = days.length >= 3 ? Math.floor((mean as number) + 0.5) : base.maxDays;
  return {
    visitCount: days.length,
    intervals,
    mean,
    deviation,
    averageInterval,
    start: toIso(last + startOffset),
    end: toIso(last + endOffset),
  };
}

/** 이탈 신호 기간 = 평균 간격을 매장 상한(기본 120일)으로 자른 값, 최소 1일. */
export const churnPeriodDays = (p: Prediction, capDays = 120) => Math.max(1, Math.min(p.averageInterval, capDays));

/** 오늘 기준 상태. 기간 전 예정 · 기간 안 주기 도래 · 기간 뒤 이탈 신호 · 이탈 신호 기간 뒤 장기 미방문. */
export function classify(p: Prediction, today: string, capDays = 120): Status {
  const t = toDay(today);
  const end = toDay(p.end);
  if (t > end + churnPeriodDays(p, capDays)) return 'LONG_ABSENT';
  if (t > end) return 'CHURN_SIGNAL';
  if (t < toDay(p.start)) return 'SCHEDULED';
  return 'DUE';
}
