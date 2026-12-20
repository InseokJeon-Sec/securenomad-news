# SecureNomad News

[news.securenomad.kr](https://news.securenomad.kr): 주간 보안 브리핑(News)과 보안 이슈 메모(Notes). 한국어 전용 Docusaurus 사이트입니다.
2026-12에 위키(`wiki.securenomad.kr/news`, `/notes`)에서 옮겨 왔고, 위키의 옛 주소는 이곳으로 넘어옵니다.

```
npm ci
npm start              # 미리보기 http://localhost:3000
npm run build          # 깨진 링크가 있으면 실패
npm run check-links    # 위키로 가는 링크가 실제로 있는지 확인
```

## 글 쓰기

| 종류 | 폴더 | 주소 | 템플릿 |
|---|---|---|---|
| News(주간 브리핑, 심층 정리) | `news/` | `/YYYY/MM/DD/slug` | `news/_template.md` |
| Notes(이슈 메모) | `notes/` | `/notes/YYYY/MM/DD/slug` | `notes/_template.md` |

- 파일 이름은 `YYYY-MM-DD-slug.md`. 이 규칙을 바꾸면 Patch First와 대문의 연결이 끊깁니다.
- 위키 문서로 거는 링크는 절대 주소로 씁니다: `https://wiki.securenomad.kr/lab/ai-pentest/approach-and-ethics`
  - 숫자 접두사는 빼고(`00-approach-and-ethics.md` → `approach-and-ethics`), `docs/` 아래 실제 폴더를 그대로 씁니다.
- 이 사이트 안의 글끼리는 `/2026/12/14/security-weekly-w50`, `/notes/2026/12/16/...`처럼 씁니다.
- 주간 브리핑 제목은 `주간 보안 브리핑 YYYY-WNN (기간)` 형식을 지킵니다. 대문이 이 형식으로 최신 브리핑을 찾습니다.
- 유튜브 영상은 `import YouTube from '@site/src/components/YouTube';` 후 `<YouTube id="영상ID" title="제목"/>`.
- 옮겨 온 글의 `last_update`는 위키에서의 마지막 수정일입니다. 글을 고치면 지워도 됩니다.

## 보안 사고 아카이브 (`/incidents`)

브리핑에서 다룬 사고를 한 건씩 같은 형식으로 쌓습니다. 사고 한 건 = `incidents/inc-YYYY-NNN.md` 파일 하나(템플릿 `incidents/_template.md`), 주소는 `/incidents/inc-2026-001`.

- 업종·유형·침투 경로·공격자 유형·확인 수준·규모·상태·국가는 **고정 선택지**(`src/data/incident-vocab.json`)에서만 고릅니다. 없는 값을 쓰거나 날짜를 따옴표 없이 쓰면 빌드가 실패합니다(`docusaurus.config.js`의 `incidentsIndexPlugin`).
- 선택지를 바꾸면 기존 사고 파일도 함께 고칩니다. 사고 번호는 바꾸지 않습니다.
- 본문 순서: 세 줄 요약 → 타임라인 → 무엇이 어떻게 뚫렸나 → 피해 → 대응과 결과 → 시사점 → 출처·수정 이력. 재현 방법·PoC는 넣지 않습니다.
- 사고 파일 `related`에 적은 브리핑·Notes 글 끝에 "이 글에서 다룬 사고" 상자가 자동으로 붙습니다(`Related.js`). News·Notes 첫 화면에는 최근 사고 3건이 보입니다(PC 오른쪽 칸, 휴대폰은 강조 카드 아래, `Recent.js`).
- 목록 화면은 `src/components/Incidents/List.js`, 상세 화면 위 요약 표는 `Facts.js`(`src/theme/DocItem/Content`에서 끼워 넣음).

## 이 사이트를 읽는 곳

- **Patch First**(`securenomad-patch`): `news/` 글의 CVE 번호를 모아 취약점과 연결합니다.
- **대문**(`securenomad-home`): `/rss.xml`, `/notes/rss.xml`로 최신 글을 보여 줍니다.

## 배포

GitHub Actions(`.github/workflows/deploy.yml`)가 main에 Push될 때 빌드해 GitHub Pages로 배포합니다. 도메인은 `static/CNAME`.
