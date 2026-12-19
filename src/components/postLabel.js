// 글 제목을 목록·사이드바에서 짧게 보여 주기 위한 도우미. 실제 제목(대문이 찾는 형식)은 바꾸지 않는다.
// "주간 보안 브리핑 2026-W49 (11월 30일 ~ 12월 6일)" → {week: '2026-W49', short: 'W49', range: '11월 30일 ~ 12월 6일', compact: '11/30–12/6'}
const WEEKLY = /^주간 보안 브리핑 (\d{4})-W(\d{1,2})\s*\((.+)\)\s*$/;

export function weekly(title) {
  const m = WEEKLY.exec(title || '');
  if (!m) return null;
  const range = m[3].trim();
  const compact = range
    .replace(/(\d{1,2})월\s*(\d{1,2})일/g, '$1/$2')
    .replace(/\s*~\s*/, '–');
  return {week: `${m[1]}-W${m[2]}`, short: `W${m[2]}`, range, compact};
}

export function monthLabel(date) {
  const d = new Date(date);
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월`;
}
