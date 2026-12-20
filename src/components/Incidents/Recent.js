import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import {Chip, fmtDate} from './parts';
import styles from './styles.module.css';

// News·Notes 목록 화면에 보여 주는 최근 사고 몇 건.
// variant="rail": PC 오른쪽 칸 / variant="inline": 휴대폰 첫 화면(강조 카드 바로 아래, PC에서는 숨김)
export default function RecentIncidents({variant = 'rail', count = 3}) {
  const {items = []} = usePluginData('incidents-index') || {};
  const list = items.slice(0, count);
  if (list.length === 0) return null;
  if (variant === 'rail') {
    return (
      <>
        <p className="news-rail__title news-rail__title--sub">최근 보안 사고</p>
        <ul>
          {list.map((i) => (
            <li key={i.id}>
              <Link to={i.permalink} title={i.title}>{i.title}</Link>
              <span className={styles.recentMeta}>
                <Chip kind="type" value={i.type} />
                <time dateTime={i.disclosed}>{fmtDate(i.disclosed)}</time>
              </span>
            </li>
          ))}
        </ul>
        <Link className="news-rail__more" to="/incidents">사고 아카이브 →</Link>
      </>
    );
  }
  return (
    <section className={clsx(styles.recentInline)} aria-label="최근 보안 사고">
      <div className={styles.recentHead}>
        <span>최근 보안 사고</span>
        <Link to="/incidents">사고 아카이브 →</Link>
      </div>
      <ul>
        {list.map((i) => (
          <li key={i.id}>
            <Link to={i.permalink}>
              <Chip kind="type" value={i.type} />
              <span className={styles.recentTitle}>{i.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
