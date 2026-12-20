import React from 'react';
import Link from '@docusaurus/Link';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import vocab from '@site/src/data/incident-vocab.json';
import {Chip, fmtDate} from './parts';
import styles from './styles.module.css';

// 사고 상세 화면 제목 아래의 요약 표. 값은 모두 프런트매터에서 온다.
const PATCH = 'https://patch.securenomad.kr/#/';

function Row({label, children}) {
  return (
    <div className={styles.factRow}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export default function IncidentFacts() {
  const {frontMatter: f} = useDoc();
  const cves = f.cve || [];
  const related = f.related || [];
  return (
    <section className={styles.facts} aria-label="사고 요약">
      <div className={styles.factsHead}>
        <span className={styles.incId}>{f.inc_id}</span>
        <Chip kind="type" value={f.type} />
        <Chip kind="scale" value={f.scale} />
        <span className={styles.status}>{f.status}</span>
      </div>
      <dl className={styles.factGrid}>
        <Row label="피해 조직">{f.org}</Row>
        <Row label="국가 · 업종">{vocab.country[f.country] || f.country} · {f.sector}</Row>
        <Row label="발생 · 인지 · 공개">
          {fmtDate(f.occurred)} · {fmtDate(f.detected)} · {fmtDate(f.disclosed)}
        </Row>
        <Row label="최초 침투 경로">{f.vector}</Row>
        <Row label="공격자">
          {f.actor || '미확인'} <span className={styles.muted}>({f.actor_type})</span>
        </Row>
        <Row label="확인 수준">{f.confidence}</Row>
        <Row label="피해 범위">{f.impact}</Row>
        <Row label="규모 등급">
          <span title={vocab.scale_rule[f.scale]}>{f.scale}</span>
        </Row>
        <Row label="제재 · 소송">{f.sanction || '없음'}</Row>
        <Row label="관련 CVE">
          {cves.length
            ? cves.map((c, i) => (
                <React.Fragment key={c}>
                  {i > 0 && ', '}
                  <a href={PATCH + c} target="_blank" rel="noopener">{c}</a>
                </React.Fragment>
              ))
            : '없음'}
        </Row>
        {related.length > 0 && (
          <Row label="관련 글">
            {related.map((r, i) => (
              <React.Fragment key={r.to}>
                {i > 0 && <br />}
                <Link to={r.to}>{r.label}</Link>
              </React.Fragment>
            ))}
          </Row>
        )}
      </dl>
      <p className={styles.factsFoot}>
        <Link to="/incidents">← 사고 아카이브 목록</Link>
        {f.updated && <span>최종 갱신 {fmtDate(f.updated)}</span>}
      </p>
    </section>
  );
}
