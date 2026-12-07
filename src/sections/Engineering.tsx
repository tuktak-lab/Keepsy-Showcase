import { useState } from 'react';
import { HIGHLIGHTS } from '../content';

export function Engineering() {
  const [open, setOpen] = useState(HIGHLIGHTS[0].id);
  return (
    <section className="sec" id="engineering" aria-labelledby="eng-h">
      <p className="eyebrow">ENGINEERING HIGHLIGHTS</p>
      <h2 className="sec-title" id="eng-h">기술 스택보다, 실제로 푼 문제</h2>
      <p className="sec-lead">
        「기록된 결정」은 결정체크리스트 원문에 있는 내용이고, 「기술적 비교」는 이 페이지를 위해 사후에 정리한 일반론입니다.
      </p>
      <div className="eng">
        {HIGHLIGHTS.map((h, i) => {
          const on = open === h.id;
          return (
            <article key={h.id} className={'card eng-item' + (on ? ' on' : '')}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`eng-${h.id}`} onClick={() => setOpen(on ? '' : h.id)}>
                  <span className="eng-no num">0{i + 1}</span>
                  <span>{h.title}</span>
                  <span className="eng-plus" aria-hidden="true" />
                </button>
              </h3>
              <div className="eng-body" id={`eng-${h.id}`} hidden={!on}>
                <dl>
                  <dt>문제</dt>
                  <dd>{h.problem}</dd>
                  <dt>기록된 결정</dt>
                  <dd>{h.recorded}</dd>
                  <dt>기술적 비교 <small>(사후 정리)</small></dt>
                  <dd>{h.comparison}</dd>
                  <dt>선택한 방식</dt>
                  <dd>{h.choice}</dd>
                  <dt>실제 구현</dt>
                  <dd>
                    <ul>{h.impl.map((x) => <li key={x}>{x}</li>)}</ul>
                  </dd>
                  <dt>검증 결과</dt>
                  <dd>
                    <ul>{h.verified.map((x) => <li key={x}>{x}</li>)}</ul>
                  </dd>
                  <dt>한계 · 트레이드오프</dt>
                  <dd>{h.limits}</dd>
                </dl>
                <p className="meta">근거: {h.refs}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
