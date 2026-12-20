---
title: 피해 조직 + 무슨 일 (한 줄, 예: 한국전력 고객·조달 시스템 개인정보 유출)
description: 검색·공유용 한 줄 요약
inc_id: INC-YYYY-NNN          # 바뀌지 않는 번호. 파일 이름도 inc-yyyy-nnn.md
org: 피해 조직 이름
country: KR                   # src/data/incident-vocab.json의 country 키
sector: 금융                  # 아래 값은 모두 incident-vocab.json의 고정 선택지 중 하나
type: 정보 유출
vector: 미확인
actor: 미확인                 # 확인된 이름만. 주장이면 확인 수준으로 구분
actor_type: 미상
confidence: 공식 확인
occurred: '2026-01-01'        # 따옴표 필수. 모르면 'YYYY-MM' 또는 미상
detected: 미상
disclosed: '2026-01-01'
impact: 무엇이 얼마나 (건수·기간·금액)
scale: 미확인
status: 조사 중
sanction: 없음
cve: []                       # 예: [CVE-2026-12345] → Patch First 상세로 연결
related:
  - {to: /2026/01/05/security-weekly-w02, label: 주간 보안 브리핑 2026-W02}
updated: '2026-01-01'
---

{/*
  사고 작성 방법
  1. 파일 이름: inc-yyyy-nnn.md (사고 번호와 같게). _ 로 시작하면 사이트에 표시되지 않음
  2. 프런트매터 값이 고정 선택지에 없거나 날짜 형식이 틀리면 빌드가 실패한다(docusaurus.config.js의 incidentsIndexPlugin)
  3. 본문 순서는 아래 제목 그대로. 공개 출처만 쓰고 재현 방법·PoC는 넣지 않는다(운영 가이드 §B-7)
  4. 피해 조직을 비난하는 표현을 쓰지 않는다. 모르면 "미확인"
*/}

## 세 줄 요약

1.
2.
3.

## 타임라인

| 날짜 | 내용 |
|---|---|
| | |

## 무엇이 어떻게 뚫렸나

## 피해

## 대응과 결과

## 시사점

## 출처 · 수정 이력

- 출처:
- 수정 이력: YYYY-MM-DD 작성
