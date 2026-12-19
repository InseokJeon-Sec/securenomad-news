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
          {to: '/', label: 'News', position: 'left', activeBaseRegex: '^/(?!notes|privacy)'},
          {to: '/notes', label: 'Notes', position: 'left'},
          {type: 'html', position: 'right', value: '<nav class="sn-sites" aria-label="SecureNomad 사이트"><a href="https://news.securenomad.kr/" aria-current="page">News</a><a href="https://patch.securenomad.kr/">Patch First</a><a href="https://wiki.securenomad.kr/">Wiki</a></nav>'},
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
