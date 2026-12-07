// 공개 정보 검사 (일반 패턴). push 전 로컬과 CI에서 같이 돈다.
// 실제 비밀 값과 대조하는 검사는 저장소 밖에서 한다(README 「공개 정보 검사」). 여기에는 실제 값을 적지 않는다.
// 찾은 값 자체는 출력하지 않고 파일:줄과 패턴 이름만 출력한다.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

const PATTERNS = [
  ['휴대폰 번호(가짜 010-0000- 제외)', /01[016789][- ]?(?!0000)\d{3,4}[- ]?\d{4}/],
  ['이메일 주소', /[A-Za-z0-9._%+-]+@(?!example\.com)[A-Za-z0-9.-]+\.[A-Za-z]{2,}/],
  ['Windows 절대 경로', /\b[A-Za-z]:\\(?:Users|Documents|Desktop|Projects?)\\/i],
  ['사용자 홈 경로', /[\\/]Users[\\/][^\\/\s'"]+[\\/]/],
  ['GitHub 토큰', /\b(?:ghp|gho|ghu|ghs|ghr|github_pat)_[A-Za-z0-9_]{20,}/],
  ['AWS 키', /\bAKIA[0-9A-Z]{16}\b/],
  ['비밀 값 할당', /\b[A-Z0-9_]*(?:PASSWORD|SECRET|SIGNING_KEY|API_KEY|TOKEN)\s*[=:]\s*['"]?[^\s'"<>{}]{4,}/],
  ['PIN 값', /\bPIN\s*[:=]\s*\d{4}\b/i],
  ['학번 형식(10자리 숫자)', /(?<![\d.])20\d{8}(?![\d.])/],
  ['개인 키', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
];
const TEXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.css', '.html', '.json', '.md', '.yml', '.yaml', '.svg', '.txt', '']);
const SKIP = new Set(['package-lock.json', 'public-scan.mjs']);

function tracked() {
  // git이 추적하거나 추적 예정인 파일(ignore 제외) + dist
  const out = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' });
  const files = out.split('\n').filter(Boolean);
  const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
  if (existsSync('dist')) files.push(...walk('dist'));
  return files;
}

let hits = 0;
for (const file of tracked()) {
  const base = file.split(/[\\/]/).pop();
  if (SKIP.has(base) || !TEXT.has(extname(file).toLowerCase())) continue;
  if (!existsSync(file)) continue;
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const [name, re] of PATTERNS) {
      if (re.test(line)) {
        hits++;
        console.log(`${file}:${i + 1}  ${name}`);
      }
    }
  });
}
if (hits) {
  console.error(`\n공개 정보 검사 실패: ${hits}건. 값은 출력하지 않았다. 해당 줄을 직접 확인한다.`);
  process.exit(1);
}
console.log('공개 정보 검사 통과 (일반 패턴).');
