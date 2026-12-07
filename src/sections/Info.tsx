import logo from '../assets/keepsy-logo-thin.png';
import { BASE, DELIVERABLES, LIMITS, LINKS, NEXT, TEAM, VERIFICATION } from '../content';
import { Icon, ICONS } from '../Icon';

export function Verification() {
  return (
    <section className="sec" id="verification" aria-labelledby="ver-h">
      <p className="eyebrow">VERIFICATION &amp; RESULTS</p>
      <h2 className="sec-title" id="ver-h">코드 동결 전에 확인한 것</h2>
      <p className="sec-lead">
        아래 수치는 2026-12-03 최종 검증 기록에 적힌 결과입니다. 쇼케이스를 만들면서 다시 돌린 것이 아닙니다.
      </p>
      <div className="kpis">
        {VERIFICATION.recorded.map((r) => (
          <div key={r.k} className="card kpi">
            <span className="meta">{r.k}</span>
            <b>{r.v}</b>
            <p className="meta">{r.note}</p>
          </div>
        ))}
      </div>
      <div className="ver-grid">
        <div className="card ver-box">
          <h3 className="h2">성능 측정의 조건</h3>
          <p>{VERIFICATION.perf}</p>
        </div>
        <div className="card ver-box">
          <h3 className="h2">확인하지 못한 것</h3>
          <ul>{VERIFICATION.unverified.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
      <p className="meta center">
        기준 커밋 Keepsy <a href={LINKS.keepsyCommit} target="_blank" rel="noreferrer"><code>{BASE.keepsy.slice(0, 7)}</code></a> · docs{' '}
        <a href={LINKS.docsCommit} target="_blank" rel="noreferrer"><code>{BASE.docs.slice(0, 7)}</code></a> · 이 사이트의 빌드 · 접속 검사 결과는 저장소 README에 적었습니다.
      </p>
    </section>
  );
}

export function Team() {
  return (
    <section className="sec" id="team" aria-labelledby="team-h">
      <p className="eyebrow">TEAM</p>
      <h2 className="sec-title" id="team-h">{TEAM.name}</h2>
      <p className="sec-lead">
        {TEAM.program}
        <br />
        <span>{TEAM.period}</span>
      </p>
      <ul className="team">
        {TEAM.members.map((m) => (
          <li key={m.id} className="card member">
            <span className="member-part">{m.part}</span>
            <a className="member-id" href={`https://github.com/${m.id}`} target="_blank" rel="noreferrer">
              <Icon d={ICONS.github} size={16} /> {m.id}
            </a>
            <p>{m.area}</p>
            <p className="meta">{m.check}</p>
          </li>
        ))}
      </ul>
      <p className="meta center">{TEAM.note}</p>
    </section>
  );
}

export function Deliverables() {
  return (
    <section className="sec" id="deliverables" aria-labelledby="del-h">
      <p className="eyebrow">PROJECT DELIVERABLES</p>
      <h2 className="sec-title" id="del-h">원본 산출물로 이어 보기</h2>
      <p className="sec-lead">이 페이지는 요약입니다. 자세한 근거는 아래 공개 저장소의 문서에 있습니다.</p>
      <div className="dels">
        {DELIVERABLES.map((g) => (
          <div key={g.group} className="del-group">
            <h3 className="meta">{g.group}</h3>
            {g.items.map((d) => (
              <a key={d.name} className="card del" href={d.href} target="_blank" rel="noreferrer">
                <b>{d.name}</b>
                <span className="meta">{d.desc}</span>
                <Icon d={ICONS.arrow} size={16} />
              </a>
            ))}
          </div>
        ))}
      </div>
      <p className="meta center">발표자료와 시연 영상은 2026-12-10 최종 발표 뒤 이곳에 추가됩니다.</p>
    </section>
  );
}

export function Limits() {
  return (
    <section className="sec" id="limits" aria-labelledby="lim-h">
      <p className="eyebrow">LIMITATIONS</p>
      <h2 className="sec-title" id="lim-h">솔직하게 적어 둔 한계</h2>
      <div className="limits">
        {LIMITS.map((l) => (
          <div key={l.title} className="cp-box limit">
            <b>{l.title}</b>
            <p>{l.body}</p>
          </div>
        ))}
      </div>
      <div className="card next">
        <h3 className="h2">다음에 확장한다면</h3>
        <ul>{NEXT.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <img src={logo} alt="Keepsy" width={110} height={34} />
      <p>
        Keepsy Project Showcase · 뚝딱랩 (tuktak-lab) 부트캠프 팀 프로젝트
        <br />
        모든 데이터는 모의 데이터이며 실제 문자는 발송되지 않습니다. 이 사이트는 Keepsy CRM과 별개인 정적 소개 페이지입니다.
      </p>
      <p className="meta">
        <a href={LINKS.showcase} target="_blank" rel="noreferrer">이 사이트의 저장소</a> · <a href={LINKS.keepsy} target="_blank" rel="noreferrer">Keepsy</a> ·{' '}
        <a href={LINKS.docs} target="_blank" rel="noreferrer">docs</a>
      </p>
    </footer>
  );
}
