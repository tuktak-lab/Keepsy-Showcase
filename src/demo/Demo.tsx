import { useEffect, useReducer, type Dispatch } from 'react';
import logo from '../assets/keepsy-logo-thin.png';
import { SHOTS, type Shot } from '../content';
import { Icon, ICONS } from '../Icon';
import { classify, predict, toDay, toIso, type Status } from './predict';
import {
  AD_HEAD, AD_TAIL, BOOKED, CLOSE, CUSTOMER, DEMO_DAY, MENU, NAIL_CYCLE, OPEN, SEND_AT, SLOT, STAFF, STEPS, TARGETS, TEMPLATE,
  canEnter, composeAd, initialState, isFree, reducer, restore, type State, type Step,
} from './state';

const KEY = 'keepsy-showcase-demo-v1';
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const won = (n: number) => n.toLocaleString('ko-KR') + '원';
const dot = (iso: string) => iso.slice(5).replace('-', '.');

const META: Record<Step, { label: string; icon: string; real: string; here: string; shot: Shot }> = {
  reserve: {
    label: '예약',
    icon: ICONS.calendar,
    real: '담당 스탭 행을 잠근 뒤 같은 트랜잭션에서 빈 시간을 다시 검사해, 동시에 같은 시간을 잡아도 하나만 저장됩니다 (결정 C7).',
    here: '고정된 가상 예약 3건과 겹치는 시작 시각을 브라우저에서 비활성화만 합니다.',
    shot: SHOTS.reservations,
  },
  close: {
    label: '시술 마감',
    icon: ICONS.check,
    real: '결제 · 방문 · 시술 · 메모 · 예약 완료 · 캠페인 귀속을 한 트랜잭션으로 저장합니다. 사진 · 동의는 따로 저장합니다 (결정 F9 · E4).',
    here: '저장 버튼이 세 칸의 상태 표시를 한 번에 바꿀 뿐, 실제 저장은 없습니다.',
    shot: SHOTS.closing,
  },
  record: {
    label: '고객 기록',
    icon: ICONS.customers,
    real: '방문 요약 · 방문 리듬 · 히스토리북 · 상담 메모가 고객 한 명 기준으로 모입니다. 연락처는 서버 응답에서 가려집니다.',
    here: '가상 고객의 지난 방문 5건에 방금 마감한 방문을 더해 보여 줍니다.',
    shot: SHOTS.history,
  },
  predict: {
    label: '재방문 예측',
    icon: ICONS.insights,
    real: '고객 × 시술 카테고리마다 화면을 열 때 계산하고, 예정 · 주기 도래 · 이탈 신호 · 장기 미방문으로 나눠 우선순위를 매깁니다.',
    here: '같은 계산 규칙을 옮긴 함수로 가상 방문 날짜를 계산합니다. 결과는 설명용 예시입니다.',
    shot: SHOTS.insights,
  },
  campaign: {
    label: '캠페인',
    icon: ICONS.send,
    real: '발송 시점에 수신 동의 · 야간 · 발송 한도를 다시 검사하고, 조건부 UPDATE로 한 번만 발송합니다. 문자는 가상 발송기로만 처리합니다 (결정 F7 · A6).',
    here: '대상 제외 · 검토 체크 · 야간 차단을 화면 규칙으로만 흉내 냅니다. 아무것도 발송되지 않습니다.',
    shot: SHOTS.campaignNew,
  },
  results: {
    label: '성과 분석',
    icon: ICONS.chart,
    real: '발송 후 14일(매장 설정) 안에 같은 카테고리로 생긴 첫 예약을 가장 최근 발송에 귀속하고, 퍼널 · 연결 매출 · 대조군을 계산합니다.',
    here: '「시간 경과」 버튼으로 가정한 이후 사건을 보여 줍니다. 모든 수치는 모의 성과입니다.',
    shot: SHOTS.campaignDetail,
  },
};

const STATUS_LABEL: Record<Status, [string, string]> = {
  SCHEDULED: ['예정', ''],
  DUE: ['주기 도래', 'due'],
  CHURN_SIGNAL: ['이탈 신호', 'churn'],
  LONG_ABSENT: ['장기 미방문', 'absent'],
};

function load(): State {
  try {
    return restore(window.localStorage.getItem(KEY));
  } catch {
    return initialState;
  }
}

export function Demo({ onShowFeature }: { onShowFeature: (id: string) => void }) {
  const [s, dispatch] = useReducer(reducer, initialState, () => (typeof window === 'undefined' ? initialState : load()));
  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      /* 저장 불가(사파리 개인 정보 보호 모드 등)면 새로고침 때 처음부터 */
    }
  }, [s]);
  // 좁은 화면에서는 단계 탭이 가로로 스크롤되므로 현재 단계를 보이게 한다 (페이지 세로 스크롤은 건드리지 않음)
  useEffect(() => {
    const cur = document.querySelector<HTMLElement>('.demo-nav [aria-current="step"]');
    const list = cur?.closest('ol');
    if (cur && list) list.scrollLeft += cur.getBoundingClientRect().left - list.getBoundingClientRect().left - 24;
  }, [s.step]);

  const visits = s.closed ? [...CUSTOMER.pastNail, DEMO_DAY] : CUSTOMER.pastNail;
  const p = predict(visits, NAIL_CYCLE)!;
  const m = META[s.step];
  const idx = STEPS.indexOf(s.step);

  return (
    <div className="demo card">
      <p className="demo-notice" role="note">
        본 체험은 Keepsy의 주요 업무 흐름을 소개하기 위한 모의 데모입니다. 실제 CRM 서버 및 데이터베이스와 연결되지 않습니다.
      </p>
      <div className="demo-shell">
        <nav className="demo-nav" aria-label="체험 단계">
          <img className="demo-logo" src={logo} alt="Keepsy" width={110} height={34} />
          <ol>
            {STEPS.map((st, i) => (
              <li key={st}>
                <button
                  type="button"
                  className="kp-nav-item"
                  aria-current={s.step === st ? 'step' : undefined}
                  disabled={!canEnter(s, st)}
                  onClick={() => dispatch({ type: 'go', step: st })}
                >
                  <span className="kp-nav-ico"><Icon d={META[st].icon} size={19} /></span>
                  <span className="demo-nav-label"><small>{i + 1}</small>{META[st].label}</span>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="btn btn-sm demo-reset" onClick={() => dispatch({ type: 'reset' })}>
            처음부터 다시
          </button>
        </nav>

        <div className="demo-main">
          <div className="demo-top">
            <span className="demo-search"><Icon d={ICONS.search} size={15} /> 기능 검색 (예: 매출, 고객 등록)</span>
            <span className="demo-who"><i /> 근무자 {STAFF}</span>
          </div>
          <div className="demo-body">
            <p className="demo-progress meta">
              {idx + 1} / {STEPS.length} · 체험 기준일 {DEMO_DAY} (목)
            </p>
            {s.step === 'reserve' && <Reserve s={s} dispatch={dispatch} />}
            {s.step === 'close' && <Closing s={s} dispatch={dispatch} />}
            {s.step === 'record' && <Record s={s} dispatch={dispatch} />}
            {s.step === 'predict' && <Predict s={s} dispatch={dispatch} p={p} />}
            {s.step === 'campaign' && <Campaign s={s} dispatch={dispatch} />}
            {s.step === 'results' && <Results s={s} dispatch={dispatch} />}
          </div>
        </div>

        <aside className="demo-side" aria-label="실제 구현과 체험의 차이">
          <div className="cp-box">
            <p className="demo-side-k">실제 Keepsy에서는</p>
            <p>{m.real}</p>
          </div>
          <div className="cp-box">
            <p className="demo-side-k">이 체험에서는</p>
            <p>{m.here}</p>
          </div>
          <button type="button" className="demo-shot" onClick={() => onShowFeature(featureFor(s.step))}>
            <img src={m.shot.src} alt="" loading="lazy" width={432} height={270} />
            <span>실제 화면 보기 →</span>
          </button>
        </aside>
      </div>
    </div>
  );
}

const featureFor = (st: Step) =>
  ({ reserve: 'reservations', close: 'closing', record: 'customer', predict: 'insights', campaign: 'campaign', results: 'analytics' })[st];

type P = { s: State; dispatch: Dispatch<Parameters<typeof reducer>[1]> };

function StepHead({ title, sub }: { title: string; sub: string }) {
  return (
    <header className="demo-head">
      <h3 className="h1">{title}</h3>
      <p className="sub">{sub}</p>
    </header>
  );
}

function Reserve({ s, dispatch }: P) {
  const slots: number[] = [];
  for (let t = OPEN; t < CLOSE; t += SLOT) slots.push(t);
  return (
    <>
      <StepHead title="예약 등록" sub={`${CUSTOMER.name} · ${MENU.name} ${MENU.minutes}분 · 담당 ${STAFF}. 빈 시간만 고를 수 있어요.`} />
      <div className="demo-cal" role="group" aria-label={`${DEMO_DAY} 시작 시각`}>
        {slots.map((t) => {
          const booked = BOOKED.find((b) => t >= b.start && t < b.end);
          const free = isFree(t);
          return (
            <button
              key={t}
              type="button"
              className={'demo-slot' + (booked ? ' booked' : '')}
              aria-pressed={s.start === t}
              disabled={!free || s.reserved}
              onClick={() => dispatch({ type: 'pick', start: t })}
              title={booked ? `${booked.name} 예약` : free ? '' : '시술 시간이 다른 예약 또는 영업시간과 겹쳐요'}
            >
              <span className="num">{hhmm(t)}</span>
              {booked && t === booked.start && <small>{booked.name}</small>}
            </button>
          );
        })}
      </div>
      <p className="meta">회색 칸은 이미 예약된 시간, 흐린 칸은 시작하면 {MENU.minutes}분 시술이 다른 예약이나 마감 시각(20:00)과 겹치는 시간이에요.</p>
      <div className="demo-actions">
        <span className="sub">{s.start !== null ? `${hhmm(s.start)} – ${hhmm(s.start + MENU.minutes)} 선택` : '시작 시각을 골라 주세요'}</span>
        <button type="button" className="btn btn-p" disabled={s.start === null} onClick={() => dispatch({ type: 'reserve' })}>
          예약 등록
        </button>
      </div>
    </>
  );
}

function Closing({ s, dispatch }: P) {
  const rows = [
    ['결제', s.closed ? `${won(MENU.price)} · ${s.pay}` : '없음'],
    ['방문 기록', s.closed ? `${DEMO_DAY} · ${MENU.name}` : '없음'],
    ['예약 상태', s.closed ? '시술 완료' : '예약 확정'],
  ];
  return (
    <>
      <StepHead title="시술 마감" sub={`${CUSTOMER.name} · ${DEMO_DAY} ${s.start !== null ? hhmm(s.start) : ''} · ${STAFF}`} />
      <div className="demo-form cp-box">
        <div className="demo-row"><span className="meta">실제 시술</span><b>{MENU.name}</b><span className="num">{won(MENU.price)}</span></div>
        <div className="demo-row">
          <span className="meta">결제 수단</span>
          <span className="demo-pills">
            {(['카드', '현금', '계좌이체'] as const).map((x) => (
              <button key={x} type="button" className="pill" aria-pressed={s.pay === x} disabled={s.closed} onClick={() => dispatch({ type: 'pay', pay: x })}>{x}</button>
            ))}
          </span>
        </div>
        <label className="demo-row">
          <span className="meta">방문 메모</span>
          <input className="inp" value={s.memo} disabled={s.closed} placeholder="다음 방문에 참고할 내용" onChange={(e) => dispatch({ type: 'memo', memo: e.target.value })} />
        </label>
      </div>
      <div className="demo-tx" aria-live="polite">
        {rows.map(([k, v]) => (
          <div key={k} className={'demo-tx-cell' + (s.closed ? ' on' : '')}>
            <span className="meta">{k}</span>
            <b>{v}</b>
          </div>
        ))}
      </div>
      <div className="demo-actions">
        <span className="sub">{s.closed ? '세 가지가 한 번에 바뀌었어요.' : '저장하면 결제 · 방문 · 예약 상태가 함께 바뀌어요.'}</span>
        <button type="button" className="btn btn-p" disabled={s.closed} onClick={() => dispatch({ type: 'close' })}>마감 저장</button>
      </div>
    </>
  );
}

function Record({ s, dispatch }: P) {
  const all = [...CUSTOMER.pastNail, DEMO_DAY].reverse();
  return (
    <>
      <StepHead title={CUSTOMER.name} sub={`${CUSTOMER.phoneMasked} · 네일 방문 ${all.length}회 · 연락처는 서버 응답에서 가려져요`} />
      <div className="demo-rhythm" aria-label="방문 리듬">
        {[...all].reverse().map((d) => (
          <span key={d} className={d === DEMO_DAY ? 'new' : ''}><i />{dot(d)}</span>
        ))}
      </div>
      <ol className="demo-history">
        {all.map((d) => (
          <li key={d} className={d === DEMO_DAY ? 'new' : ''}>
            <span className="num">{d.replaceAll('-', '.')}</span>
            <div>
              <b>{MENU.name}</b> <span className="meta">· 네일 · {STAFF}</span>
              {d === DEMO_DAY && <p className="sub">{s.memo || '(메모 없음)'} <span className="chip wine">방금 마감</span></p>}
              {d === CUSTOMER.pastNail[CUSTOMER.pastNail.length - 1] && <p className="sub">{CUSTOMER.pastMemo}</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="demo-actions">
        <span className="sub">방문이 쌓이면 다음 방문 기간을 계산할 수 있어요.</span>
        <button type="button" className="btn btn-p" onClick={() => dispatch({ type: 'go', step: 'predict' })}>재방문 예측 보기</button>
      </div>
    </>
  );
}

function Predict({ s, dispatch, p }: P & { p: NonNullable<ReturnType<typeof predict>> }) {
  const min = toDay(DEMO_DAY);
  const max = toDay('2027-04-30');
  const status = classify(p, s.today);
  const [label, tone] = STATUS_LABEL[status];
  return (
    <>
      <StepHead title="재방문 예측" sub="방문이 3회 이상이면 최근 5개 간격의 평균 ± 표준편차(최소 ±3일)로 다음 방문 기간을 정해요." />
      <div className="demo-predict cp-box">
        <div>
          <span className="meta">다음 방문 예측 · 네일</span>
          <p className="demo-big num">{dot(p.start)} ~ {dot(p.end)}</p>
          <p className="meta">최근 간격 {p.intervals.join(' · ')}일 → 평균 {p.mean?.toFixed(1)}일 ± {p.deviation?.toFixed(1)}일</p>
        </div>
        <span className={'chip ' + tone} aria-live="polite">{label}</span>
      </div>
      <label className="demo-slider">
        <span className="sub">오늘이 <b className="num">{s.today}</b>이라면?</span>
        <input type="range" min={min} max={max} value={toDay(s.today)} onChange={(e) => dispatch({ type: 'today', today: toIso(Number(e.target.value)) })} aria-label="오늘 날짜" />
      </label>
      <ul className="demo-legend meta">
        <li><span className="chip">예정</span> 기간 전</li>
        <li><span className="chip due">주기 도래</span> 기간 안 · 예약 없음</li>
        <li><span className="chip churn">이탈 신호</span> 기간 뒤 {p.averageInterval}일까지 (평균 간격, 상한 120일)</li>
        <li><span className="chip absent">장기 미방문</span> 그 뒤</li>
      </ul>
      <div className="demo-actions">
        <span className="meta">설명용 예시예요. 실제 매장 데이터의 예측 결과가 아닙니다.</span>
        <button type="button" className="btn btn-p" onClick={() => { dispatch({ type: 'today', today: '2027-01-15' }); dispatch({ type: 'go', step: 'campaign' }); }}>
          주기 도래 고객에게 캠페인
        </button>
      </div>
    </>
  );
}

function Campaign({ s, dispatch }: P) {
  const send = TARGETS.filter((t) => t.consent);
  const blocked = !s.reviewed || s.night;
  return (
    <>
      <StepHead title="새 캠페인 만들기" sub="네일 · 주기 도래 · 재방문 안내 템플릿" />
      <div className="demo-camp">
        <div>
          <p className="h2">대상 {send.length}명</p>
          <ul className="demo-targets">
            {TARGETS.map((t) => (
              <li key={t.name} className={t.consent ? '' : 'out'}>
                <span>{t.name}</span><span className="meta num">{t.phone}</span>
                {t.consent ? <span className="chip due">발송</span> : <span className="chip churn">수신 미동의 · 자동 제외</span>}
              </li>
            ))}
          </ul>
          <p className="meta">본문 템플릿: {TEMPLATE}</p>
          <div className="demo-pills" role="group" aria-label="발송 시각">
            <button type="button" className="pill" aria-pressed={!s.night} disabled={s.sent} onClick={() => dispatch({ type: 'night', night: false })}>{SEND_AT}</button>
            <button type="button" className="pill" aria-pressed={s.night} disabled={s.sent} onClick={() => dispatch({ type: 'night', night: true })}>2027-01-15 22:00 (야간)</button>
          </div>
          {s.night && <p className="demo-warn" role="alert">대상 전원이 야간 광고 수신에 동의하지 않아 21시 ~ 8시에는 보낼 수 없어요. 낮 시간을 고르세요.</p>}
          <label className="demo-check">
            <input type="checkbox" checked={s.reviewed} disabled={s.sent} onChange={(e) => dispatch({ type: 'review', reviewed: e.target.checked })} />
            대상 · 문구 · 발송 시각을 검토했어요
          </label>
          <div className="demo-actions">
            <span className="meta">{s.sent ? '가상 발송 완료 · 실제 문자는 나가지 않았어요' : blocked ? '검토 체크 전 · 야간에는 발송할 수 없어요' : '가상 발송기로 보내요'}</span>
            <button type="button" className="btn btn-p" disabled={blocked || s.sent} onClick={() => dispatch({ type: 'send' })}>가상 발송</button>
          </div>
        </div>
        <div className="demo-phone" aria-label="가상 휴대폰 미리보기">
          <div className="demo-phone-in">
            <p className="demo-phone-num num">{CUSTOMER.phone}</p>
            <div className={'demo-bubble' + (s.sent ? '' : ' ghost')}>
              <span className="meta">광고 · {s.sent ? SEND_AT.slice(5) : '미리보기'}</span>
              <p>{composeAd(CUSTOMER.name)}</p>
            </div>
            <p className="meta demo-lock">「{AD_HEAD.slice(0, 4)}」 · 「{AD_TAIL.slice(0, 6)}」 줄은 자동으로 붙고 고칠 수 없어요</p>
          </div>
        </div>
      </div>
      {s.sent && (
        <div className="demo-actions">
          <span className="sub">성과는 시간이 지나야 보여요.</span>
          <button type="button" className="btn btn-p" onClick={() => dispatch({ type: 'go', step: 'results' })}>성과 분석으로</button>
        </div>
      )}
    </>
  );
}

function Results({ s, dispatch }: P) {
  const events = [
    ['01.15 14:00', '캠페인 가상 발송 · 2명 도달', true],
    ['01.18', `${CUSTOMER.name} 네일 예약 생성 (발송 후 3일, 같은 카테고리) → 재예약으로 귀속`, s.elapsed],
    ['01.24', `방문 · 마감, 결제 ${won(MENU.price)} → 예약의 귀속을 이어받아 재방문 · 연결 매출`, s.elapsed],
    ['01.29', '귀속 기간 14일 종료', s.elapsed],
  ] as const;
  const funnel = [
    ['발송', 2],
    ['도달', 2],
    ['재예약', s.elapsed ? 1 : 0],
    ['재방문', s.elapsed ? 1 : 0],
  ] as const;
  return (
    <>
      <StepHead title="성과 분석" sub="발송 직후에는 아직 결과가 없어요. 귀속 기간이 지나야 재예약 · 재방문을 셀 수 있어요." />
      {!s.elapsed ? (
        <div className="demo-wait cp-box">
          <p className="sub">지금은 {SEND_AT} 발송 직후예요. 재예약 0 · 재방문 0 · 연결 매출 0원.</p>
          <button type="button" className="btn btn-p" onClick={() => dispatch({ type: 'elapse' })}>14일 뒤로 (모의 시간 경과)</button>
        </div>
      ) : (
        <p className="demo-badge"><span className="chip wine">모의 성과</span> 아래 사건은 흐름을 보여 주려고 가정한 것이에요.</p>
      )}
      <ol className="demo-timeline">
        {events.map(([d, t, on]) => (
          <li key={d} className={on ? 'on' : ''}><span className="num">{d}</span><span>{on ? t : '…'}</span></li>
        ))}
      </ol>
      <div className="demo-funnel" aria-label="전환 퍼널 (모의)">
        {funnel.map(([k, v]) => (
          <div key={k}>
            <span className="meta">{k}</span>
            <span className="demo-bar"><i style={{ width: `${(v / 2) * 100}%` }} /></span>
            <b className="num">{v}명</b>
          </div>
        ))}
        <p className="meta">연결 매출 <b className="num">{won(s.elapsed ? MENU.price : 0)}</b> · 실제 Keepsy는 대조군(무작위로 보내지 않은 고객)과 나란히 비교할 수 있어요.</p>
      </div>
      <div className="demo-actions">
        <span className="meta">체험을 마쳤어요. 실제 화면과 기술 결정도 둘러보세요.</span>
        <button type="button" className="btn" onClick={() => dispatch({ type: 'reset' })}>처음부터 다시</button>
      </div>
    </>
  );
}
