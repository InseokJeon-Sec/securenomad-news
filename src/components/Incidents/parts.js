import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

// 날짜 표시: 2026-10-07 → 2026.10.07, 2026-11 → 2026.11, 미상은 그대로
export function fmtDate(v) {
  if (v === undefined || v === null || v === '') return '미상';
  return String(v).replace(/-/g, '.');
}

// 유형·규모 배지. 색은 styles.module.css의 data-v 규칙에서 정한다.
export function Chip({kind, value}) {
  return (
    <span className={clsx(styles.chip, styles[`chip_${kind}`])} data-v={value}>
      {value}
    </span>
  );
}
