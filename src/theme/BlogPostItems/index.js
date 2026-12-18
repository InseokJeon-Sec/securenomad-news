import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import BlogPostItems from '@theme-original/BlogPostItems';

// 목록 첫 페이지(/ 와 /notes) 위에 이 사이트가 무엇을 올리는지 짧게 알린다.
const INTRO = {
  '/': {
    kicker: 'SecureNomad News',
    title: '이번 주 보안 소식',
    desc: '매주 월요일 지난 한 주의 보안 소식을 주간 브리핑으로 묶고, 큰 사고나 취약점은 따로 정리합니다.',
    other: {to: '/notes', label: 'Notes 보기'},
    rss: '/rss.xml',
  },
  '/notes': {
    kicker: 'SecureNomad Notes',
    title: '그때그때 남기는 이슈 메모',
    desc: '직접 써 보고 겪은 일, 따로 기록해 둘 만한 보안 이슈를 짧게 남깁니다.',
    other: {to: '/', label: 'News 보기'},
    rss: '/notes/rss.xml',
  },
};

export default function BlogPostItemsWrapper(props) {
  const {pathname} = useLocation();
  const intro = INTRO[pathname.replace(/\/$/, '') || '/'];
  return (
    <>
      {intro && (
        <section className="news-intro">
          <p className="news-intro__kicker">{intro.kicker}</p>
          <h1 className="news-intro__title">{intro.title}</h1>
          <p className="news-intro__desc">{intro.desc}</p>
          <p className="news-intro__links">
            <Link to={intro.other.to}>{intro.other.label} →</Link>
            <a href={intro.rss}>RSS</a>
          </p>
        </section>
      )}
      <BlogPostItems {...props} />
    </>
  );
}
