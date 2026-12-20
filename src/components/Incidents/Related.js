import React from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import {Chip} from './parts';
import styles from './styles.module.css';

// 브리핑·Notes 글 끝: 이 글을 related로 적은 사고를 모아 보여 준다.
// 사고 파일의 related만 적으면 자동으로 연결되고, 글 본문은 고치지 않는다.
const norm = (p) => (p || '').replace(/\/$/, '');

export default function RelatedIncidents({permalink}) {
  const {items = []} = usePluginData('incidents-index') || {};
  const here = norm(permalink);
  const list = items.filter((i) => (i.related || []).some((r) => norm(r) === here));
  if (list.length === 0) return null;
  return (
    <section className={styles.related} aria-label="이 글에서 다룬 사고">
      <div className={styles.recentHead}>
        <span>이 글에서 다룬 사고 {list.length}건</span>
        <Link to="/incidents">사고 아카이브 →</Link>
      </div>
      <ul>
        {list.map((i) => (
          <li key={i.id}>
            <Link to={i.permalink}>
              <Chip kind="type" value={i.type} />
              <span className={styles.recentTitle}>{i.title}</span>
              <Chip kind="scale" value={i.scale} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
