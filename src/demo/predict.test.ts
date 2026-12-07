import { describe, expect, test } from 'vitest';
import { churnPeriodDays, classify, predict } from './predict';

const nail = { minDays: 21, maxDays: 28 };

describe('predict (NextVisitCalculator 규칙)', () => {
  test('3회 이상: 최근 간격 평균 ± 모표준편차, 편차 최소 3일, 시작 내림 · 종료 올림', () => {
    // 간격 35 · 35 · 39 · 39 · 41 → 평균 37.8, 모표준편차 2.4 → 최소 3일 적용 → 34.8 ~ 40.8 → 34 ~ 41일
    const p = predict(['2026-06-04', '2026-07-09', '2026-08-13', '2026-09-21', '2026-10-30', '2026-12-10'], nail)!;
    expect(p.intervals).toEqual([35, 35, 39, 39, 41]);
    expect(p.deviation).toBe(3);
    expect(p.start).toBe('2027-01-13');
    expect(p.end).toBe('2027-01-20');
    expect(p.averageInterval).toBe(38);
  });

  test('최근 5개 간격만 쓴다', () => {
    const p = predict(['2026-01-01', '2026-05-01', '2026-06-01', '2026-07-01', '2026-08-01', '2026-09-01', '2026-10-01'], nail)!;
    expect(p.intervals).toHaveLength(5);
    expect(p.intervals).not.toContain(120);
  });

  test('편차가 3일보다 크면 그대로 쓴다', () => {
    // 간격 20 · 40 → 평균 30, 모표준편차 10 → 20 ~ 40일
    const p = predict(['2026-01-01', '2026-01-21', '2026-03-02'], nail)!;
    expect(p.deviation).toBe(10);
    expect(p.start).toBe('2026-03-22');
    expect(p.end).toBe('2026-04-11');
  });

  test('2회: (2·간격 + 3·최소 − 최대)/4 내림 ~ (2·간격 + 3·최대 − 최소)/4 올림', () => {
    // 간격 30, 기본 21~28 → (60+63−28)/4 = 23.75 → 23, (60+84−21)/4 = 30.75 → 31
    const p = predict(['2026-01-01', '2026-01-31'], nail)!;
    expect(p.start).toBe('2026-02-23');
    expect(p.end).toBe('2026-03-03');
    expect(p.averageInterval).toBe(28);
  });

  test('1회: 기본 주기 그대로', () => {
    const p = predict(['2026-01-01'], nail)!;
    expect(p.start).toBe('2026-01-22');
    expect(p.end).toBe('2026-01-29');
  });

  test('방문이 없으면 예측 없음', () => {
    expect(predict([], nail)).toBeNull();
  });
});

describe('classify (PredictionStatusClassifier 경계)', () => {
  const p = predict(['2026-06-04', '2026-07-09', '2026-08-13', '2026-09-21', '2026-10-30', '2026-12-10'], nail)!;
  // 기간 2027-01-13 ~ 01-20, 이탈 신호 기간 38일 → 02-27까지
  test.each([
    ['2027-01-12', 'SCHEDULED'],
    ['2027-01-13', 'DUE'],
    ['2027-01-20', 'DUE'],
    ['2027-01-21', 'CHURN_SIGNAL'],
    ['2027-02-27', 'CHURN_SIGNAL'],
    ['2027-02-28', 'LONG_ABSENT'],
  ])('%s → %s', (today, status) => {
    expect(classify(p, today)).toBe(status);
  });

  test('이탈 신호 기간은 평균 간격을 상한으로 자른다', () => {
    expect(churnPeriodDays(p)).toBe(38);
    expect(churnPeriodDays(p, 30)).toBe(30);
  });
});
