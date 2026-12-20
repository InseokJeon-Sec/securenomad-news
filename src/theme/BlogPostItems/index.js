import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {BlogPostProvider} from '@docusaurus/plugin-content-blog/client';
import BlogPostItem from '@theme/BlogPostItem';
import {monthLabel} from '@site/src/components/postLabel';
import RecentIncidents from '@site/src/components/Incidents/Recent';

// 목록 첫 페이지(/ 와 /notes) 위에 이 사이트가 무엇을 올리는지 짧게 알린다.
const INTRO = {
  '/': {
    kicker: 'SecureNomad News',
    title: '이번 주 보안 소식',
    desc: '매주 월요일 지난 한 주의 보안 소식을 주간 브리핑으로 묶고, 큰 사고나 취약점은 따로 정리합니다.',
    other: {to: '/notes', label: 'Notes 보기'},
    incidents: true,
    rss: '/rss.xml',
  },
  '/notes': {
    kicker: 'SecureNomad Notes',
    title: '그때그때 남기는 이슈 메모',
    desc: '직접 써 보고 겪은 일, 따로 기록해 둘 만한 보안 이슈를 짧게 남깁니다.',
    other: {to: '/', label: 'News 보기'},
    incidents: true,
    rss: '/notes/rss.xml',
  },
};

// 원래 BlogPostItems와 같지만, 달이 바뀌는 곳에 구분선을 넣고 첫 화면 맨 위 글을 강조한다.
export default function BlogPostItems({items, component: Item = BlogPostItem}) {
  const {pathname} = useLocation();
  const intro = INTRO[pathname.replace(/\/$/, '') || '/'];
  const isList = /^\/(notes\/?)?(page\/\d+\/?)?$/.test(pathname);
  let prev = null;
  return (
    <>
      {intro && (
        <section className="news-intro">
          <p className="news-intro__kicker">{intro.kicker}</p>
          <h1 className="news-intro__title">{intro.title}</h1>
          <p className="news-intro__desc">{intro.desc}</p>
          <p className="news-intro__links">
            <Link to={intro.other.to}>{intro.other.label} →</Link>
            {intro.incidents && <Link to="/incidents">사고 아카이브 →</Link>}
            <a href={intro.rss}>RSS</a>
          </p>
        </section>
      )}
      {items.map(({content: Content}, i) => {
        const month = monthLabel(Content.metadata.date);
        const divider = isList && prev !== null && month !== prev;
        prev = month;
        return (
          <React.Fragment key={Content.metadata.permalink}>
            {divider && <h2 className="news-month">{month}</h2>}
            <BlogPostProvider content={Content}>
              <Item className={clsx(intro && i === 0 && 'news-lead')}>
                <Content />
              </Item>
            </BlogPostProvider>
            {/* 휴대폰 첫 화면: 오른쪽 칸이 없으니 강조 카드 바로 아래에 최근 사고 */}
            {intro && i === 0 && <RecentIncidents variant="inline" />}
          </React.Fragment>
        );
      })}
    </>
  );
}
