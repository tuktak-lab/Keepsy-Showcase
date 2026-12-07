import logo from '../assets/keepsy-logo-thin.png';
import { HERO, LINKS, PROBLEMS, PROBLEM_NOTE, SHOTS } from '../content';
import { Icon, ICONS } from '../Icon';

export const NAV = [
  ['problem', '문제와 해결'],
  ['features', '주요 기능'],
  ['demo', '모의 체험'],
  ['architecture', '아키텍처'],
  ['engineering', '기술 결정'],
  ['verification', '검증'],
  ['team', '팀'],
  ['deliverables', '산출물'],
] as const;

export function Header() {
  return (
    <header className="top">
      <div className="top-in">
        <a href="#top" className="top-logo" aria-label="Keepsy Project Showcase 맨 위로">
          <img src={logo} alt="Keepsy" width={92} height={28} />
          <span>Project Showcase</span>
        </a>
        <nav aria-label="섹션">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <a className="btn btn-sm top-gh" href={LINKS.keepsy} target="_blank" rel="noreferrer">
          <Icon d={ICONS.github} size={16} /> GitHub
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">{HERO.eyebrow}</p>
        <img className="hero-logo" src={logo} alt="Keepsy" width={260} height={80} />
        <h1 className="hero-title">
          <span>{HERO.title[0]}</span>
          <em><span>{HERO.title[1]}</span></em>
        </h1>
        <p className="hero-lead">{HERO.lead}</p>
        <p className="hero-flow">{HERO.flow}</p>
        <div className="hero-cta">
          <a className="cta primary" href="#problem">프로젝트 둘러보기</a>
          <a className="cta secondary" href="#demo">모의 체험 시작</a>
          <a className="cta ghost" href={LINKS.keepsy} target="_blank" rel="noreferrer">
            <Icon d={ICONS.github} size={18} /> GitHub
          </a>
        </div>
        <p className="hero-team">{HERO.team}</p>
        <p className="hero-notice" role="note">
          <Icon d={ICONS.lock} size={15} /> {HERO.notice}
        </p>
      </div>
      <figure className="hero-shot">
        <div className="frame">
          <div className="frame-bar" aria-hidden="true"><i /><i /><i /></div>
          <img src={SHOTS.dashboard.src} alt={SHOTS.dashboard.alt} width={1440} height={900} fetchPriority="high" />
        </div>
        <figcaption className="meta">실제 Keepsy 대시보드 · 데모 시드(모의 데이터) · 기준 커밋 b1a3d90</figcaption>
      </figure>
    </section>
  );
}

export function Problem() {
  return (
    <section className="sec" id="problem" aria-labelledby="problem-h">
      <p className="eyebrow">PROBLEM &amp; SOLUTION</p>
      <h2 className="sec-title" id="problem-h">
        고객 기록이 앱마다, 직원마다
        <br />
        흩어져 있는 매장을 위해
      </h2>
      <p className="sec-lead">
        네일 · 속눈썹 · 왁싱 · 반영구 시술을 하는 직원 2명 이상 뷰티샵을 대상으로 했습니다.
      </p>
      <div className="problems">
        {PROBLEMS.map((p, i) => (
          <article key={p.title} className="card problem">
            <span className="problem-no num">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p className="problem-now">{p.now}</p>
            <p className="problem-answer">
              <Icon d={ICONS.arrow} size={16} />
              <span>{p.answer}</span>
            </p>
          </article>
        ))}
      </div>
      <ol className="loop" aria-label="Keepsy 업무 흐름">
        {['기록', '분석', '제안', '검토', '발송', '추적'].map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>
      <p className="meta center">{PROBLEM_NOTE}</p>
    </section>
  );
}
