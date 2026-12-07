import { describe, expect, test } from 'vitest';
import { initialState, isFree, reducer, restore, type Action, type State } from './state';

const run = (...actions: Action[]) => actions.reduce<State>(reducer, initialState);

describe('예약 (C7 규칙 모사)', () => {
  test('기존 예약과 겹치거나 영업시간을 넘는 시작 시각은 고를 수 없다', () => {
    expect(isFree(11 * 60 + 30)).toBe(true); // 11:30~13:00, 13:00 예약 바로 앞
    expect(isFree(12 * 60)).toBe(false); // 12:00~13:30, 13:00 예약과 겹침
    expect(isFree(18 * 60 + 30)).toBe(true); // 18:30~20:00
    expect(isFree(19 * 60)).toBe(false); // 20:30 종료 → 영업시간 밖
    expect(run({ type: 'pick', start: 12 * 60 }).start).toBeNull();
  });
});

describe('업무 흐름 순서', () => {
  test('앞 단계 없이 다음 단계로 갈 수 없다', () => {
    expect(run({ type: 'go', step: 'close' }).step).toBe('reserve');
    expect(run({ type: 'close' }).closed).toBe(false);
    expect(run({ type: 'go', step: 'results' }).step).toBe('reserve');
  });

  test('예약 → 마감 → 기록', () => {
    const s = run({ type: 'pick', start: 11 * 60 + 30 }, { type: 'reserve' }, { type: 'close' });
    expect(s).toMatchObject({ reserved: true, closed: true, step: 'record' });
  });

  test('검토 체크 전 · 야간에는 발송되지 않는다', () => {
    const ready = run({ type: 'pick', start: 11 * 60 + 30 }, { type: 'reserve' }, { type: 'close' });
    expect(reducer(ready, { type: 'send' }).sent).toBe(false);
    const night = reducer(reducer(ready, { type: 'review', reviewed: true }), { type: 'night', night: true });
    expect(reducer(night, { type: 'send' }).sent).toBe(false);
    const ok = reducer(reducer(night, { type: 'night', night: false }), { type: 'send' });
    expect(ok.sent).toBe(true);
  });

  test('발송 전에는 시간 경과를 볼 수 없다', () => {
    expect(run({ type: 'elapse' }).elapsed).toBe(false);
  });
});

describe('새로고침 복구', () => {
  test('깨진 저장값은 처음 상태로', () => {
    expect(restore('{bad json')).toEqual(initialState);
    expect(restore(JSON.stringify({ step: 'nope' }))).toEqual(initialState);
    expect(restore(null)).toEqual(initialState);
  });

  test('정상 저장값은 그대로', () => {
    const s = run({ type: 'pick', start: 11 * 60 + 30 }, { type: 'reserve' });
    expect(restore(JSON.stringify(s))).toEqual(s);
  });
});
