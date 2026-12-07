import { BASE, FEATURES } from '../content';
import { Icon, ICONS } from '../Icon';

export function Features({ active, onChange }: { active: string; onChange: (id: string) => void }) {
  const f = FEATURES.find((x) => x.id === active) ?? FEATURES[0];
  return (
    <section className="sec" id="features" aria-labelledby="features-h">
      <p className="eyebrow">SERVICE PREVIEW</p>
      <h2 className="sec-title" id="features-h">실제로 구현한 화면</h2>
      <p className="sec-lead">
        모든 화면은 코드 동결 커밋을 로컬에서 실행해 <span className="num">{BASE.captured}</span>에 캡처했습니다. 고객 · 매장 정보는 시드로 만든 모의 데이터이고, 번호는 010-0000-xxxx 형식의 가짜 번호입니다.
      </p>
      <div className="seg feat-tabs" role="tablist" aria-label="기능">
        {FEATURES.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={x.id === f.id}
            aria-controls="feature-panel"
            onClick={() => onChange(x.id)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="feat card" role="tabpanel" id="feature-panel" aria-labelledby={`tab-${f.id}`}>
        <div className="feat-copy">
          <h3 className="feat-title">{f.title}</h3>
          <ul className="checks">
            {f.points.map((p) => (
              <li key={p}>
                <Icon d={ICONS.check} size={16} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="meta">
            화면 경로 <code>{f.route}</code>
          </p>
        </div>
        <a className="feat-shot frame" href={f.shot.src} target="_blank" rel="noreferrer" aria-label={`${f.label} 화면 크게 보기`}>
          <img src={f.shot.src} alt={f.shot.alt} width={1440} height={900} loading="lazy" />
        </a>
      </div>
    </section>
  );
}
