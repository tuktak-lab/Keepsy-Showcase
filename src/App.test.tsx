// smoke test: 페이지 전체가 서버 렌더링으로 오류 없이 그려지고, 상단 내비의 모든 앵커와 체험 안내 문구가 있는지.
import { renderToString } from 'react-dom/server';
import { expect, test } from 'vitest';
import { App } from './App';
import { NAV } from './sections/Intro';

test('모든 섹션 앵커와 모의 데모 안내가 렌더링된다', () => {
  const html = renderToString(<App />);
  for (const [id] of NAV) expect(html).toContain(`id="${id}"`);
  expect(html).toContain('실제 CRM 서버 및 데이터베이스와 연결되지 않습니다');
  expect(html).toContain('운영 중인 상용 서비스가 아니며');
});
