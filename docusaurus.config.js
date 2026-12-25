import fs from 'node:fs';
import path from 'node:path';
// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

// SecureNomad News: 주간 보안 브리핑(News)과 이슈 메모(Notes). 한국어 전용.
// 2026-12 위키(wiki.securenomad.kr)의 /news, /notes에서 옮겨 왔다.
// 위키 문서로 가는 링크는 절대 주소(https://wiki.securenomad.kr/...)로 쓴다. 확인은 npm run check-links.

const WIKI = 'https://wiki.securenomad.kr';

// 목록 화면 오른쪽 칸용: News·Notes 최근 글 3개씩을 전역 데이터로 넘긴다(파일 이름 YYYY-MM-DD-slug.md 규칙 기준).
function recentPlugin(context) {
  const read = (dir, base) =>
    fs.readdirSync(path.join(context.siteDir, dir))
      .map((f) => /^(\d{4})-(\d{2})-(\d{2})-(.+)\.mdx?$/.exec(f))
      .filter(Boolean)
      .sort((a, b) => (a[0] < b[0] ? 1 : -1))
      .slice(0, 3)
      .map((m) => {
        const src = fs.readFileSync(path.join(context.siteDir, dir, m[0]), 'utf8');
        const t = /^title:\s*(.+)$/m.exec(src);
        return {
          title: t ? t[1].trim().replace(/^['"]|['"]$/g, '') : m[4],
          date: `${m[1]}-${m[2]}-${m[3]}`,
          permalink: `${base}/${m[1]}/${m[2]}/${m[3]}/${m[4]}`,
        };
      });
  return {
    name: 'news-recent',
    async contentLoaded({actions}) {
      actions.setGlobalData({news: read('news', ''), notes: read('notes', '/notes')});
    },
  };
}

// 보안 사고 아카이브(/incidents): 사고 파일(incidents/inc-YYYY-NNN.md)의 프런트매터를 모아 목록용 전역 데이터로 넘긴다.
// 고정 선택지(src/data/incident-vocab.json)에 없는 값이나 빠진 항목이 있으면 빌드를 멈춘다.
const VOCAB = JSON.parse(fs.readFileSync(new URL('./src/data/incident-vocab.json', import.meta.url), 'utf8'));
const DATE_RE = /^(\d{4}-\d{2}(-\d{2})?|미상)$/;   // YYYY-MM-DD, 날짜를 모르면 YYYY-MM 또는 미상

function incidentsIndexPlugin() {
  let index = [];
  return {
    name: 'incidents-index',
    async allContentLoaded({allContent, actions}) {
      const docs = allContent['docusaurus-plugin-content-docs']?.incidents?.loadedVersions?.[0]?.docs ?? [];
      const errors = [];
      const items = docs
        .filter((d) => d.frontMatter.inc_id)
        .map((d) => {
          const f = d.frontMatter;
          const where = `${d.source}`;
          const need = (k) => { if (f[k] === undefined || f[k] === '') errors.push(`${where}: ${k} 없음`); };
          ['inc_id', 'org', 'country', 'sector', 'type', 'vector', 'actor_type', 'confidence', 'scale', 'status',
            'occurred', 'detected', 'disclosed', 'impact'].forEach(need);
          for (const k of ['sector', 'type', 'vector', 'actor_type', 'confidence', 'scale', 'status']) {
            if (f[k] !== undefined && !VOCAB[k].includes(f[k])) errors.push(`${where}: ${k} "${f[k]}"는 고정 선택지에 없음`);
          }
          if (f.country && !VOCAB.country[f.country]) errors.push(`${where}: country "${f.country}"는 incident-vocab.json에 없음`);
          for (const k of ['occurred', 'detected', 'disclosed']) {
            if (f[k] !== undefined && !DATE_RE.test(String(f[k]))) errors.push(`${where}: ${k} "${f[k]}"는 따옴표 친 YYYY-MM-DD·YYYY-MM·미상이어야 함`);
          }
          if (!/^INC-\d{4}-\d{3}$/.test(f.inc_id)) errors.push(`${where}: inc_id 형식 INC-YYYY-NNN`);
          return {
            id: f.inc_id, title: d.title, permalink: d.permalink, org: f.org, country: f.country,
            sector: f.sector, type: f.type, vector: f.vector, actor_type: f.actor_type, confidence: f.confidence,
            scale: f.scale, status: f.status, disclosed: String(f.disclosed), occurred: String(f.occurred),
            related: (f.related || []).map((r) => r.to),   // 브리핑·Notes 글 끝 "이 글에서 다룬 사고"용
          };
        })
        .sort((a, b) => (a.disclosed === b.disclosed ? (a.id < b.id ? 1 : -1) : a.disclosed < b.disclosed ? 1 : -1));
      const ids = items.map((i) => i.id);
      ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => errors.push(`사고 번호 중복: ${id}`));
      if (errors.length) throw new Error(`사고 아카이브 프런트매터 오류\n- ${errors.join('\n- ')}`);
      actions.setGlobalData({items});
      index = items;
    },
    // 대문(securenomad.kr) News 카드의 "최근 보안 사고"가 읽는 파일: /incidents/index.json
    async postBuild({outDir}) {
      const outage = (i) => i.type === '장애(공격 아님)';
      const body = {
        updated: new Date().toISOString(),
        total: index.length,
        kr: index.filter((i) => i.country === 'KR').length,
        global: index.filter((i) => i.country !== 'KR').length,
        outage: index.filter(outage).length,
        items: index.map(({id, title, permalink, country, sector, type, scale, status, disclosed}) =>
          ({id, title, url: `https://news.securenomad.kr${permalink}`, country, sector, type, scale, status, disclosed})),
      };
      fs.mkdirSync(path.join(outDir, 'incidents'), {recursive: true});
      fs.writeFileSync(path.join(outDir, 'incidents', 'index.json'), JSON.stringify(body));
    },
  };
}

const SECTION = {default: 'News', notes: 'Notes', incidents: 'Incidents'};

// 대문(securenomad.kr) 전체 찾기가 읽는 목록: /search.json. 글·문서의 제목, 주소, 한 줄 설명, 날짜만 담는다.
function searchListPlugin(context) {
  let list = [];
  return {
    name: 'search-list',
    async allContentLoaded({allContent}) {
      const site = context.siteConfig.url.replace(/\/$/, '');
      const out = [];
      for (const [id, c] of Object.entries(allContent['docusaurus-plugin-content-blog'] ?? {})) {
        for (const p of c.blogPosts ?? []) {
          const m = p.metadata;
          if (m.unlisted || m.frontMatter?.draft) continue;
          out.push({t: m.title, s: SECTION[id] ?? id, d: new Date(m.date).toISOString().slice(0, 10), u: site + m.permalink, x: (m.description || '').slice(0, 140)});
        }
      }
      for (const [id, c] of Object.entries(allContent['docusaurus-plugin-content-docs'] ?? {})) {
        for (const d of c.loadedVersions?.[0]?.docs ?? []) {
          if (d.unlisted || d.draft) continue;
          out.push({t: d.title, s: SECTION[id] ?? id, u: site + d.permalink, x: (d.description || '').slice(0, 140)});
        }
      }
      list = out;
    },
    async postBuild({outDir}) {
      fs.writeFileSync(path.join(outDir, 'search.json'), JSON.stringify(list));
    },
  };
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'SecureNomad News',
  tagline: '주간 보안 브리핑과 보안 이슈 메모',
  favicon: 'img/favicon.ico',

  future: {v4: true},

  url: 'https://news.securenomad.kr',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: 'InseokJeon-Sec',
  projectName: 'securenomad-news',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'ko',
    locales: ['ko'],
    localeConfigs: {ko: {label: '한국어', htmlLang: 'ko-KR'}},
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: {                        // News: 사이트 첫 화면. 글 주소는 /YYYY/MM/DD/slug
          id: 'default',
          path: 'news',
          routeBasePath: '/',
          blogTitle: 'News',
          blogDescription: '주간 보안 브리핑과 보안 뉴스 정리',
          blogSidebarTitle: '최근 뉴스',
          blogSidebarCount: 'ALL',
          postsPerPage: 10,
          showReadingTime: false,
          showLastUpdateTime: true,
          authorsMapPath: 'authors.yml',
          tags: 'tags.yml',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
          feedOptions: {
            type: ['rss', 'atom'],
            title: 'SecureNomad News',
            description: '주간 보안 브리핑과 보안 뉴스 정리',
            language: 'ko',
          },
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          filename: 'sitemap.xml',
        },
        gtag: {                        // Google Analytics 4 (위키와 같은 측정 ID)
          trackingID: 'G-JM4LD4WP7D',
          anonymizeIP: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    recentPlugin,
    incidentsIndexPlugin,
    searchListPlugin,
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'incidents',               // 보안 사고 아카이브: 사고 한 건 = 파일 하나. 주소는 /incidents/inc-2026-001
        path: 'incidents',
        routeBasePath: 'incidents',
        sidebarPath: false,
        breadcrumbs: false,
      }),
    ],
    [
      '@docusaurus/plugin-content-blog',
      /** @type {import('@docusaurus/plugin-content-blog').Options} */
      ({
        id: 'notes',                   // Notes: 날짜순 이슈 메모. 글 주소는 /notes/YYYY/MM/DD/slug
        path: 'notes',
        routeBasePath: 'notes',
        blogTitle: 'Notes',
        blogDescription: '보안 · IT · AI 이슈를 그때그때 기록하는 메모',
        blogSidebarTitle: '최근 노트',
        blogSidebarCount: 'ALL',
        postsPerPage: 10,
        showReadingTime: false,
        showLastUpdateTime: true,
        authorsMapPath: 'authors.yml',
        tags: 'tags.yml',
        onInlineTags: 'warn',
        onInlineAuthors: 'warn',
        onUntruncatedBlogPosts: 'warn',
        feedOptions: {
          type: ['rss', 'atom'],
          title: 'SecureNomad Notes',
          description: '보안 · IT · AI 이슈 메모',
          language: 'ko',
        },
      }),
    ],
  ],

  headTags: [   // 홈 화면에 추가할 때의 아이콘과 이름
    {tagName: 'link', attributes: {rel: 'manifest', href: '/manifest.webmanifest'}},
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', href: '/img/app-180.png'}},
    {tagName: 'meta', attributes: {name: 'apple-mobile-web-app-title', content: 'SN News'}},
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/share.png',
      metadata: [
        {name: 'keywords', content: '보안 뉴스, 주간 보안 브리핑, 취약점, KEV, 침해사고, OT 보안, AI 보안, 공급망 보안'},
        {name: 'author', content: 'Inseok Jeon'},
      ],
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'SecureNomad',
        logo: {alt: 'SecureNomad Logo', src: 'img/logo.svg'},
        items: [
          {to: '/', label: 'News', position: 'left', activeBaseRegex: '^/(?!notes|incidents|privacy)'},
          {to: '/notes', label: 'Notes', position: 'left'},
          {to: '/incidents', label: 'Incidents', position: 'left', activeBaseRegex: '^/incidents'},
          {type: 'html', position: 'right', value: '<nav class="sn-sites" aria-label="SecureNomad 사이트"><a href="https://news.securenomad.kr/" aria-current="page">News</a><a href="https://patch.securenomad.kr/">Patch First</a><a href="https://control.securenomad.kr/">Control</a><a href="https://wiki.securenomad.kr/">Wiki</a></nav>'},
        ],
      },
      footer: {
        style: 'dark',
        copyright: `Copyright © ${new Date().getFullYear()} SecureNomad · Built with Docusaurus<br/>Contact: <a class="footer__link-item" href="mailto:securenomad@naver.com">securenomad@naver.com</a> · <a class="footer__link-item" href="/privacy">Analytics Notice</a>`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'powershell', 'sql', 'http'],
      },
    }),
};

export default config;
