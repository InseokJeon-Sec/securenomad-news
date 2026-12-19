import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {weekly, monthLabel} from '@site/src/components/postLabel';

// 왼쪽 목록: 달별로 묶고, 주간 브리핑은 "W50 · 12/7–12/13"처럼 한 줄로 줄인다. 맨 아래 RSS 구독 링크.
export default function SidebarContent({items}) {
  const {pathname} = useLocation();
  const feed = pathname.startsWith('/notes') ? '/notes/rss.xml' : '/rss.xml';
  const groups = [];
  for (const item of items) {
    const month = monthLabel(item.date);
    if (!groups.length || groups[groups.length - 1].month !== month) groups.push({month, items: []});
    groups[groups.length - 1].items.push(item);
  }
  return (
    <>
      {groups.map((g) => (
        <div key={g.month} className="news-side__group">
          <p className="news-side__month">{g.month}</p>
          <ul className="news-side__list">
            {g.items.map((item) => {
              const w = weekly(item.title);
              return (
                <li key={item.permalink}>
                  <Link
                    to={item.permalink}
                    className="news-side__link"
                    activeClassName="news-side__link--active"
                    isNavLink
                    title={item.title}>
                    {w ? (
                      <>
                        <b>{w.short}</b> <span>{w.compact}</span>
                      </>
                    ) : (
                      item.title
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <a className="blog-rss-link" href={feed} target="_blank" rel="noopener noreferrer" title="RSS 구독">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="6.18" cy="17.82" r="2.18" />
          <path d="M4 10.1v2.9c3.9 0 7 3.1 7 7h2.9C13.9 15.5 9.5 11.1 4 11.1zm0-5.6v2.9C10.6 7.4 16 12.8 16 19.5h2.9C18.9 11.2 12.3 4.6 4 4.6z" />
        </svg>
        <span>RSS 구독</span>
      </a>
    </>
  );
}
