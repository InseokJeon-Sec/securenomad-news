// News·Notes 글에서 위키 문서로 거는 링크가 실제로 있는지 확인한다.
// 위키와 사이트가 갈라져 Docusaurus의 깨진 링크 검사가 닿지 않으므로 따로 본다.
// 위키 사이트맵을 읽지 못하면 확인을 건너뛴다(News 배포는 막지 않는다).
import fs from 'node:fs';
import path from 'node:path';

const WIKI = 'https://wiki.securenomad.kr';
const strict = process.argv.includes('--strict');   // 깨진 링크가 있으면 실패로 끝낸다

let sitemap;
try {
  const res = await fetch(`${WIKI}/sitemap.xml`, {signal: AbortSignal.timeout(20000)});
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  sitemap = await res.text();
} catch (e) {
  console.log(`::warning::위키 사이트맵을 읽지 못해 링크 확인을 건너뜁니다: ${e.message}`);
  process.exit(0);
}
const known = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/\/$/, '')));

let bad = 0, total = 0;
for (const dir of ['news', 'notes', 'incidents']) {
  for (const name of fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f) && !f.startsWith('_'))) {
    const text = fs.readFileSync(path.join(dir, name), 'utf8');
    for (const m of text.matchAll(/https:\/\/wiki\.securenomad\.kr(\/[^\s)"'#>]*)?/g)) {
      const url = (WIKI + (m[1] || '/')).replace(/\/$/, '') || WIKI;
      total += 1;
      if (url !== WIKI && !known.has(url)) {
        bad += 1;
        console.log(`::warning file=${dir}/${name}::위키에 없는 주소: ${url}`);
      }
    }
  }
}
console.log(`위키 링크 ${total}개 확인, 없는 주소 ${bad}개`);
if (strict && bad) process.exit(1);
