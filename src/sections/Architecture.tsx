import { STACK } from '../content';

// 출처: docs ARCHITECTURE 2 · 3 · 4 · 5 · 6 · 7장, Keepsy b1a3d90 backend 패키지 구조
const DOMAINS = [
  ['account', '매장 · 스탭 · 세션 · PIN'],
  ['customer', '고객 · 사진 · 동의 · 메모'],
  ['reservation', '예약 · 빈 시간'],
  ['visit', '방문 · 시술 마감 · 결제'],
  ['prediction', '재방문 예측 · 인사이트'],
  ['campaign', '캠페인 · 가상 발송'],
  ['analytics', '성과 · 귀속'],
  ['dashboard', '대시보드 조회'],
  ['search', '기능 검색'],
  ['settings', '매장 설정 · 권한'],
] as const;

export function Architecture() {
  return (
    <section className="sec" id="architecture" aria-labelledby="arch-h">
      <p className="eyebrow">SYSTEM ARCHITECTURE</p>
      <h2 className="sec-title" id="arch-h">로컬에서 실행하는 모듈형 모놀리식</h2>
      <p className="sec-lead">배포 없이 한 PC에서 프론트와 백엔드를 따로 실행합니다. 실제로 구현한 구성만 그렸습니다.</p>

      <div className="arch card">
        <h3 className="h2">요청 흐름 · 개발 · 시연 실행</h3>
        <ol className="flow" aria-label="요청 흐름">
          <li>
            <b>브라우저</b>
            <span>127.0.0.1:3000 하나만 봄 · 세션 쿠키(HttpOnly · SameSite) · CSRF</span>
          </li>
          <li>
            <b>Next.js 개발 서버</b>
            <span>화면 제공, <code>/api/**</code>만 8080으로 rewrite. 같은 출처라 CORS 불필요</span>
          </li>
          <li>
            <b>Spring Boot 4.2</b>
            <span>127.0.0.1:8080 · Spring Security 세션 · FeatureGuard 권한 검사</span>
          </li>
          <li>
            <b>MySQL 8.4</b>
            <span>Docker Compose · Flyway V1 ~ V18 · ddl-auto validate</span>
          </li>
        </ol>
        <div className="arch-notes">
          <p>
            <b>정적 빌드</b> <code>next build</code>는 <code>output: 'export'</code>로 정적 파일(<code>out/</code>)을 만들고 CI에서 빌드를 검증합니다. SSR · API Routes · 동적 경로가 없어 ID가 필요한 화면은 <code>?id=</code>를 씁니다. 정적 파일을 Spring Boot에 넣어 한 서버로 띄우는 방식은 문서에 [제안]으로만 남기고 이번 범위에서는 하지 않았습니다.
          </p>
          <p>
            <b>가상 메시지 발송기</b> 발송은 <code>MessageSender</code> 하나를 거치고, 구현체는 <code>VirtualMessageSender</code>입니다. 예약 발송은 30초마다, 결과 갱신은 3초마다 <code>@Scheduled</code>로 처리하고 메시지 큐는 두지 않았습니다.
          </p>
          <p>
            <b>사진 저장</b> 서버의 비공개 로컬 폴더에 서버가 만든 무작위 이름으로 저장하고, 기준 폴더 밖 경로는 거부합니다. 화면에는 사진 ID · 매장 · 만료 시각을 HMAC-SHA256으로 서명한 5분짜리 URL로만 보여 줍니다.
          </p>
        </div>
      </div>

      <div className="arch card">
        <h3 className="h2">백엔드 도메인 · com.tuktaklab.keepsy</h3>
        <ul className="domains">
          {DOMAINS.map(([pkg, desc]) => (
            <li key={pkg}>
              <code>{pkg}</code>
              <span>{desc}</span>
            </li>
          ))}
          <li className="common">
            <code>common</code>
            <span>보안 · 권한 검사 · 오류 응답 · 접근 로그 · 시간대</span>
          </li>
        </ul>
        <div className="arch-notes">
          <p>
            <b>도메인 연동</b> 다른 도메인의 엔티티는 ID로만 참조하고 그 엔티티 · Repository를 import하지 않습니다. 필요한 값은 쓰는 쪽의 <code>port</code> 인터페이스로, 화면용 횡단 조회는 조회 전용 <code>query</code>의 DTO Projection으로 가져옵니다. 예외로 잠금 · 조회용 JDBC 어댑터 5개가 다른 도메인 표를 직접 읽으며, 공개 조회 서비스로 바꾸는 것은 개선 과제로 남겼습니다.
          </p>
          <p>
            <b>권한</b> 매장 로그인(세션) → 근무자 PIN → 기능별 공용 / PIN / 원장 PIN → 데이터가 세션 매장 것인지 확인, 순서로 모든 API에서 검사합니다. 비밀번호 · PIN은 BCrypt 해시로만 저장합니다.
          </p>
        </div>
      </div>

      <dl className="stack">
        {STACK.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
