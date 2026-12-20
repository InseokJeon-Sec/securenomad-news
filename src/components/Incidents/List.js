import React, {useMemo, useState} from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import vocab from '@site/src/data/incident-vocab.json';
import {Chip, fmtDate} from './parts';
import styles from './styles.module.css';

// 사고 아카이브 목록: 위에 집계, 필터, 표(좁은 화면에서는 카드).
const OUTAGE = '장애(공격 아님)';
const ALL = '';

function top(list, key, skip = []) {
  const n = {};
  list.forEach((i) => { if (!skip.includes(i[key])) n[i[key]] = (n[i[key]] || 0) + 1; });
  const best = Object.entries(n).sort((a, b) => b[1] - a[1])[0];
  return best ? `${best[0]} ${best[1]}건` : '—';
}

function Select({label, value, onChange, options}) {
  return (
    <label className={styles.filter}>
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value={ALL}>전체</option>
        {options.map((o) => (
          <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
        ))}
      </select>
    </label>
  );
}

export default function IncidentList() {
  const {items} = usePluginData('incidents-index');
  const [year, setYear] = useState(ALL);
  const [region, setRegion] = useState(ALL);
  const [sector, setSector] = useState(ALL);
  const [type, setType] = useState(ALL);

  const years = useMemo(() => [...new Set(items.map((i) => i.disclosed.slice(0, 4)))].filter((y) => /^\d{4}$/.test(y)).sort().reverse(), [items]);
  const used = (k) => vocab[k].filter((v) => items.some((i) => i[k] === v));

  const shown = items.filter((i) =>
    (!year || i.disclosed.startsWith(year)) &&
    (!region || (region === 'KR' ? i.country === 'KR' : i.country !== 'KR')) &&
    (!sector || i.sector === sector) &&
    (!type || i.type === type));

  const attacks = shown.filter((i) => i.type !== OUTAGE);
  const outages = shown.length - attacks.length;
  const kr = attacks.filter((i) => i.country === 'KR').length;
  const filtered = year || region || sector || type;

  return (
    <div className={styles.archive}>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <b>{attacks.length}</b>
          <span>보안 사고 (국내 {kr} · 해외 {attacks.length - kr}){outages > 0 && <> · 장애 {outages}건 별도</>}</span>
        </div>
        <div className={styles.stat}>
          <b className={styles.statText}>{top(attacks, 'vector', ['미확인'])}</b>
          <span>가장 많은 침투 경로 (미확인 {attacks.filter((i) => i.vector === '미확인').length}건 제외)</span>
        </div>
        <div className={styles.stat}>
          <b className={styles.statText}>{top(attacks, 'type')}</b>
          <span>가장 많은 사고 유형</span>
        </div>
      </div>

      <div className={styles.filters}>
        <Select label="연도" value={year} onChange={setYear} options={years.map((y) => ({value: y, label: `${y}년`}))} />
        <Select label="국가" value={region} onChange={setRegion} options={[{value: 'KR', label: '국내'}, {value: 'X', label: '해외'}]} />
        <Select label="업종" value={sector} onChange={setSector} options={used('sector')} />
        <Select label="유형" value={type} onChange={setType} options={used('type')} />
        {filtered && (
          <button type="button" className={styles.reset} onClick={() => { setYear(ALL); setRegion(ALL); setSector(ALL); setType(ALL); }}>
            초기화
          </button>
        )}
        <span className={styles.count}>{shown.length}건</span>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>공개일</th><th>사고</th><th>국가</th><th>업종</th><th>유형</th><th>침투 경로</th><th>규모</th><th>상태</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((i) => (
            <tr key={i.id}>
              <td className={styles.cDate}>{fmtDate(i.disclosed)}</td>
              <td className={styles.cTitle}>
                <Link to={i.permalink}>{i.title}</Link>
                <span className={styles.cId}>{i.id}</span>
              </td>
              <td className={styles.cCountry}>{vocab.country[i.country] || i.country}</td>
              <td className={styles.cSector}>{i.sector}</td>
              <td className={styles.cType}><Chip kind="type" value={i.type} /></td>
              <td className={styles.cVector} data-label="침투">{i.vector}</td>
              <td className={styles.cScale}><Chip kind="scale" value={i.scale} /></td>
              <td className={styles.cStatus}>{i.status}</td>
            </tr>
          ))}
          {shown.length === 0 && (
            <tr><td colSpan={8} className={styles.empty}>조건에 맞는 사고가 없습니다.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
