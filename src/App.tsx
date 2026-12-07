import { useState } from 'react';
import { FEATURES } from './content';
import { Demo } from './demo/Demo';
import { Architecture } from './sections/Architecture';
import { Engineering } from './sections/Engineering';
import { Features } from './sections/Features';
import { Deliverables, Footer, Limits, Team, Verification } from './sections/Info';
import { Header, Hero, Problem } from './sections/Intro';

export function App() {
  const [feature, setFeature] = useState(FEATURES[0].id);
  const showFeature = (id: string) => {
    setFeature(id);
    document.getElementById('features')?.scrollIntoView();
  };
  return (
    <>
      <a className="skip" href="#main">본문으로 건너뛰기</a>
      <Header />
      <main id="main">
        <Hero />
        <Problem />
        <Features active={feature} onChange={setFeature} />
        <section className="sec" id="demo" aria-labelledby="demo-h">
          <p className="eyebrow">GUIDED DEMO</p>
          <h2 className="sec-title" id="demo-h">예약부터 성과 분석까지 직접 눌러 보기</h2>
          <p className="sec-lead">
            예약 → 시술 마감 → 고객 기록 → 재방문 예측 → 캠페인 → 성과 분석. 가상 고객 한 명으로 업무 흐름을 따라갑니다.
          </p>
          <Demo onShowFeature={showFeature} />
        </section>
        <Architecture />
        <Engineering />
        <Verification />
        <Team />
        <Deliverables />
        <Limits />
      </main>
      <Footer />
    </>
  );
}
