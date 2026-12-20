import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {usePluginData} from '@docusaurus/useGlobalData';
import BlogLayout from '@theme-original/BlogLayout';
import {weekly} from '@site/src/components/postLabel';
import RecentIncidents from '@site/src/components/Incidents/Recent';

// 목록 화면(PC)의 비어 있던 오른쪽 칸: 반대편(News ↔ Notes)의 최근 글 3개, 최근 보안 사고 3건, 구독 링크.
function Rail({notes}) {
  const data = usePluginData('news-recent') || {};
  const list = (notes ? data.news : data.notes) || [];
  const other = notes ? {title: '최근 News', to: '/'} : {title: '최근 Notes', to: '/notes'};
  return (
    <aside className="news-rail">
      <p className="news-rail__title">{other.title}</p>
      <ul>
        {list.map((p) => (
          <li key={p.permalink}>
            <Link to={p.permalink} title={p.title}>
              {weekly(p.title) ? `주간 브리핑 ${weekly(p.title).week}` : p.title}
            </Link>
            <time dateTime={p.date}>{p.date.replace(/-/g, '.')}</time>
          </li>
        ))}
      </ul>
      <Link className="news-rail__more" to={other.to}>전체 보기 →</Link>
      <RecentIncidents variant="rail" />
      <p className="news-rail__title news-rail__title--sub">구독</p>
      <p className="news-rail__feeds">
        <a href="/rss.xml">News RSS</a>
        <a href="/notes/rss.xml">Notes RSS</a>
      </p>
    </aside>
  );
}

export default function BlogLayoutWrapper(props) {
  const {pathname} = useLocation();
  const isList = /^\/(notes\/?)?(page\/\d+\/?)?$/.test(pathname);
  if (!isList || props.toc) return <BlogLayout {...props} />;
  return <BlogLayout {...props} toc={<Rail notes={pathname.startsWith('/notes')} />} />;
}
