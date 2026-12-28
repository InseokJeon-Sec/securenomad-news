---
title: 주간 보안 브리핑 2026-W52 (12월 21일 ~ 12월 27일)
description: ServiceNow AI 플랫폼 샌드박스 탈출 제로데이와 Movable Type 연쇄 악용, Ivanti 클라우드 ITSM 전면 중단, 관세청 86만 명 유출, PyMilvus 릴리스 파이프라인 탈취와 skills.sh 악성 스킬 1만 개 등 12월 넷째 주 보안 이슈 정리
authors: [inseok]
toc_max_heading_level: 2
tags: [weekly, security, vulnerability, incident, ot, ai, cloud, supply-chain, compliance]
---

크리스마스 주간에도 CISA는 KEV에 6건을 올렸다. 인증 없이 코드가 실행되는 ServiceNow AI 플랫폼 샌드박스 탈출과 한 달 새 세 번째로 악용된 Movable Type 결함이 들어갔고, Ivanti는 고객 연동 자격증명이 털린 클라우드 ITSM을 통째로 내렸다.
공급망 쪽에서는 PyMilvus가 자기 릴리스 파이프라인으로 악성 버전을 PyPI에 올렸고, skills.sh에는 인기 순위를 조작한 악성 에이전트 스킬 약 1만 개가 깔렸다. 국내에서는 관세청, 네이버클라우드, 오리온이 연휴 직전에 잇따라 뚫렸다.

{/* truncate */}

:::info[대상 기간]
2026-12-21(월) \~ 2026-12-27(일), KST · ISO 2026-W52

공개 날짜가 이 기간 안에 있는 것만 넣었다. 결함이나 사건은 이전에 나왔지만 KEV 등재나 새 사실 공개가 이번 주인 건은 그렇다고 따로 적었다. KEV 등재일과 기한, 벤더 공지일은 미국 날짜 기준이다.
:::

## 이번 주 한눈에 보기

1. **업무 플랫폼이 공격 표면이 됐다**: ServiceNow AI 플랫폼의 샌드박스 탈출(CVSS v4 9.3)이 패치 전에 악용돼 12월 22일 KEV에 올랐고, Ivanti는 고객이 맡긴 연동 자격증명 DB가 털려 클라우드 ITSM 전체를 내렸다. 털린 자격증명으로 일부 고객의 Microsoft 365에 로그인한 흔적도 나왔다.
2. **배포 파이프라인과 스킬 마켓이 그대로 유통망이 됐다**: PyMilvus 3.0.6은 프로젝트의 머지 봇과 Trusted Publishing을 거쳐 약 30분 동안 PyPI에 올라 있었다. skills.sh에서는 인기 스킬 이름을 베낀 악성 스킬 약 1만 개가 순위 상단을 차지해 Windows 정보 탈취 악성코드를 깔게 했다.
3. **AI 에이전트 공격이 '기관 발표'의 단어가 됐다**: 관세청은 86만 명 유출을 AI 활용 해킹으로 판단한다고 밝혔고, SOCRadar는 ARTEX 에이전트가 미 정부기관 51곳을 찌르고 국방 공급사 3곳에서 코드를 실행한 기록을 공개했다. Microsoft도 노출된 공격 서버 수백 대를 분석해 에이전트 공격 비용이 며칠에 30달러 수준이라고 했다.

## 일반 보안

### ServiceNow AI 플랫폼 샌드박스 탈출 제로데이와 iOS 백업 결함 (CVE-2026-138442, KEV 12/22)

ServiceNow는 12월 17일 인증 없는 사용자가 스크립트 샌드박스 제한을 우회해 인스턴스에서 임의 코드를 실행할 수 있는 결함을 고쳤고, 수정 전에 '제한적인 악용'을 확인해 해당 고객에게 직접 알렸다고 밝혔다. CISA는 12월 22일 이를 KEV에 올리고 기한을 12월 25일로 잡았다.
클라우드 호스팅 인스턴스는 ServiceNow가 이미 업데이트했지만, 자체 호스팅과 파트너 관리형은 Zurich, Australia, Brazil(CVE 레코드에는 Yokohama도) 수정판을 직접 적용해야 한다. 같은 업데이트에 XSS(CVE-2026-129922)와 접근 제어 결함(CVE-2026-133518)도 들어 있다.
7월의 CVE-2026-6875에 이어 올해 두 번째로 악용된 사전 인증 샌드박스 탈출이다. 같은 날 KEV에는 Apple이 12월 21일 iOS·iPadOS 27.3.1로 고친 MobileBackup 제로데이(CVE-2026-145459)도 함께 올랐다.

- **왜 중요한가**: ServiceNow 인스턴스에는 연동 자격증명, 변경 관리 기록, 서비스 계정 토큰이 모여 있어 장악되면 다른 시스템으로 넘어가는 발판이 된다. 'SaaS니까 벤더가 막았겠지'가 자체 호스팅 고객에게는 통하지 않는다.
- **CVE / CVSS / KEV**: CVE-2026-138442 (CWE-470 안전하지 않은 리플렉션, v4.0 9.3) / KEV 12/22, 기한 12/25, BOD 26-04 포렌식 점검 요구 · CVE-2026-145459 (iOS MobileBackup, 점수는 단일 출처라 적지 않는다) / KEV 12/22
- **출처**: [CISA (12/22 KEV 2건)](https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog) · [BleepingComputer](https://bleepingcomputer.com/news/security/servicenow-warns-of-ai-platform-zero-day-exploited-in-attacks) · [CSO Online](https://csoonline.com/article/4264176/another-servicenow-sandbox-escape-raises-questions-about-platform-security.html) · [Security Boulevard (Daily OT 12/26)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-26-2026)

### Movable Type 결함 세 개가 한 달 새 차례로 악용됐다, Quantum CatDV도 KEV에 (KEV 12/23)

CISA는 12월 23일 Six Apart Movable Type 2건과 Quantum CatDV Server 2건을 KEV에 넣었다. 기한은 모두 12월 26일이다.
Movable Type의 CVE-2026-125615는 설치 마법사 `mt-wizard.cgi`의 인증 없는 OS 명령 주입으로 12월 1일 이미 악용 경고와 함께 고쳐졌고, CVE-2026-144980은 Data API 정보 노출로 12월 22일 수정판(9.3.3, 9.0.13, 8.8.9 등)과 함께 악용이 공지됐다.
Six Apart는 12월 24일 같은 수정판으로 고친 목록 프레임워크의 인증 없는 코드 실행(CVE-2026-139968)도 공격받고 있다고 공지를 고쳤지만, 24일 기준 KEV에는 없다. 12월 1일에 패치한 사이트도 22일 수정판을 다시 깔아야 한다.
미디어 자산 관리 제품 CatDV는 인증 없이 계정을 만드는 결함과 인증 후 SQL 주입이 짝으로 쓰였고, 12월 4일 나온 10.8.1에서 고쳐졌다.

- **왜 중요한가**: 같은 제품에서 결함이 연달아 악용된다는 것은 공격자가 그 코드베이스를 꾸준히 파고 있다는 신호다. 한 번 패치하고 끝낼 대상이 아니라 다음 공지를 기다리며 지켜볼 자산으로 분류해야 한다.
- **CVE / CVSS / KEV**: CVE-2026-125615 (v3 9.8 / v4 9.3) / KEV 12/23, 포렌식 점검 요구 · CVE-2026-144980 (CWE-203, v3 7.5 / v4 8.7) / KEV 12/23 · CVE-2026-139968 (CWE-94, v3 9.8) / 24일 기준 미등재 · CVE-2026-156441 (CatDV 인증 누락) · CVE-2026-156442 (CatDV SQL 주입) / KEV 12/23, 점수 미확인
- **출처**: [CISA (12/23 KEV 4건)](https://www.cisa.gov/news-events/alerts/2026/12/23/cisa-adds-four-known-exploited-vulnerabilities-catalog) · [SecurityWeek](https://securityweek.com/three-movable-type-vulnerabilities-exploited-in-attacks) · [SecurityOnline (12/22 수정판 4건 점수)](https://securityonline.info/movable-type-vulnerability-cve-2026-144980/) · [Oflight (v3·v4 점수)](https://www.oflight.co.jp/en/columns/vulnerability-digest-2026-12-24)

### Ivanti 클라우드 ITSM 전면 중단: 고객 연동 자격증명 DB 침해, Microsoft 365 로그인까지 (12/21 \~ 12/22)

Ivanti는 12월 21일 03시 22분(UTC) 모든 클라우드 ITSM 환경을 내렸다. 12월 17일 워싱턴(WAZ) 리전 한 곳에서 시작된 의심 활동이 20일 무렵 홍콩, 중국 본토, 싱가포르발 로그인으로 다른 환경까지 번졌기 때문이다.
공격자는 고객이 ITSM과 메일, 디렉터리, 협업 도구를 잇기 위해 맡겨 둔 연동 자격증명 DB에 접근했다. Microsoft는 19일부터 이 자격증명이 Microsoft Graph에 쓰인 것을 탐지했고, 이 활동을 Storm-3429로 추적하며 에이전트형 공격 프레임워크가 쓰인 것으로 본다.
Ivanti는 복구 일정을 밝히지 않았고, 서비스 재개를 기다리지 말고 연동한 제3자 자격증명을 바로 교체하라고 권고했다. 12월 8일 패치한 ITSM 결함 CVE-2026-126124(10.0)와의 연관은 확인되지 않았다.

- **왜 중요한가**: 연동용 앱 자격증명은 비밀번호도 MFA도 거치지 않고 로그인한다. 서비스를 내려도 Microsoft 365 쪽에 등록된 비밀값은 살아 있으므로, 'SaaS 장애'가 아니라 '자격증명 유출 사고'로 대응해야 한다.
- **CVE / KEV**: 이 사고와 연결된 CVE 없음. 점검: ITSM 연동용 Entra 앱의 비밀값·인증서 교체, 12월 17일 이후 해당 앱의 로그인과 Graph 호출 기록, 메일박스 규칙 변경
- **출처**: [BleepingComputer](https://bleepingcomputer.com/news/security/ivanti-suspends-itsm-cloud-environments-after-ai-powered-cyberattack/) · [The Hacker News](https://thehackernews.com/2026/12/ivanti-takes-cloud-itsm-offline-after.html) · [CSO Online](https://www.csoonline.com/article/4264675/ivanti-takes-itsm-cloud-service-offline-urges-customer-to-rotate-credentials.html)

### 국내 침해: 관세청 86만 명, 네이버클라우드 공공 NKS, 오리온 협력사 포털 (12/23 \~ 12/27)

관세청은 12월 25일, 22일 여행자 휴대품 세관신고 웹에서 'AI를 활용한 해킹으로 판단되는' 비정상 접근을 확인하고 차단했으며 약 86만 명의 정보가 노출된 것으로 추정한다고 밝혔다. 2021년 개설 이후 쌓인 성명, 생년월일, 여권번호 앞 3자리, 일부 신고 내역, 동반 가족 수, 승무원 여부다. AI로 판단한 근거는 밝히지 않았고 국정원·KISA에 합동 점검을 요청했다.
네이버클라우드는 공공기관용 관리형 쿠버네티스(NKS)에 대한 비정상 접근을 인지해 23일 KISA와 개인정보위에 신고했고, 일부 고객사 관리자의 이메일과 전화번호가 유출됐다고 25일 밝혔다. 같은 날 전체 고객의 임시 인증 키(STS)를 모두 무효화하고 접근 키 발급과 하위 계정 변경을 일시 제한했다.
오리온은 27일, 23\~24일 상생협력포털과 일부 내부 시스템에 침입이 있었고 협력사가 낸 서류에서 주민등록번호, 계좌번호 등을 포함한 2,440건이 빠져나갔다고 공지했다. 도용된 클라우드 접근 권한을 회수했다고 했다.
국가안보실은 25일 민·관·군 합동으로 연말연시 감시 태세를 높이고 크리덴셜 스터핑과 비정상 로그인 탐지를 강화한다고 발표했다.

- **왜 중요한가**: 네이버클라우드와 오리온 모두 '클라우드 접근 키·권한' 회수가 핵심 조치였다. 계정과 키가 새는 순간 방화벽 안팎의 구분이 의미를 잃으므로, 키의 수명과 사용 범위를 줄이는 것이 연말 점검 1순위다.
- **CVE / KEV**: 공개된 CVE 없음. 세 건 모두 침입 경로 미공개
- **출처**: [SBS Biz (관세청)](https://biz.sbs.co.kr/amp/article/20000355045) · [뉴시스 (관세청 유출 항목)](https://mobile.newsis.com/view/NISX20261225_0003924014) · [뉴시스 (네이버클라우드)](https://www.newsis.com/view/NISX20261225_0003924130) · [지디넷코리아 (네이버클라우드 STS 무효화)](https://zdnet.co.kr/view?no=20261225210458) · [데일리시큐 (오리온)](https://www.dailysecu.com/news/articleView.html?idxno=210522) · [보안뉴스 (국가안보실)](https://www.boannews.com/news/articleView.html?idxno=148244)

:::note[기타 일반 보안 (12/21 \~ 12/27)]
- Microsoft는 12월 23일 ADV260003으로 SMB 3.1.1 AES-GMAC 서명의 논스 재사용 결함(CVE-2026-126983, 7.4)을 공개했다. 패치는 아직 없고, SMB 암호화 강제, 서명 알고리즘에서 AES-GMAC 제거, SMB Multichannel 끄기가 임시 대책이다. Samba는 먼저 고쳤다(아래 깊게 파볼 주제 2). [The Hacker News](https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html)
- 왓챠는 23일, 21일 외부 공격으로 회원 694명의 선물하기 정보 1,289건과 1명의 계정 정보가 유출됐다고 공지했다. TV 로그인 인증번호를 수백만 번 대입한 방식이다. [보안뉴스](https://www.boannews.com/news/articleView.html?idxno=148226)
- 개인정보 보호 서비스 기업 지키다는 23일 새벽 클라우드 시스템 무단 접근으로 이름·이메일·휴대전화번호가 유출됐다고 공지했다. [데일리시큐](https://www.dailysecu.com/news/articleView.html?idxno=210527)
- 같은 주 서울대병원 결제 수탁사 유출, 연세대 서버 해킹 정황(25일), 중원대 유출 추정(26일)도 보도됐다. 세부는 확인하지 않았다. [보안뉴스 관련 기사 목록](https://www.boannews.com/news/articleView.html?idxno=148244)
:::

:::note[이번 주에서 뺀 항목]
- Cisco ASA·FTD, Barracuda ESG, vCenter, Mitel MiCollab 등 12월 15\~18일 KEV는 W51에서 다뤘다.
- 토스가 쓰는 정보 유출 방지 솔루션 업체 나이트폴 해킹(24일 발생)은 공개 날짜를 확인하지 못했다. 콕스뉴스 주간 일지의 HMRC 850만 명, Konami 유출은 AI 요약 출처로만 봐서 넣지 않았다.
- 12월 24일 이후 KEV 등재가 있었는지는 확인하지 못했다.
:::

## OT/ICS · 제조 · 자동차

### CAREL boss 냉동·공조 감독 장치: 예측 가능한 서비스 계정으로 실제 장악 (Advisory 26073, 12/21 \~ 12/22)

이탈리아 HVAC·냉동 제어 기업 CAREL은 12월 21일 boss 감독 장치(boss, boss one, boss micro, boss mini)의 내장 특권 서비스 계정이 예측 가능한 자격증명을 쓴다는 권고를 내고, 22일 1.1판으로 고쳤다. 11월에 실제 악용을 확인했다고 밝혔다.
웹 관리 화면(TCP 8443)에 닿을 수만 있으면 인증 없이 관리자로 들어가 설정값(set point), 일정, 경보를 바꿀 수 있다. 슈퍼마켓 냉장·냉동 설비나 건물 공조를 원격 감시하는 장치라 값이 바뀌면 곧 물리적 결과로 이어진다.
수정판(SP 1.15.0, boss mini는 SP 1.15.0 hotfix 20260501)은 4\~5월에 이미 나와 있었고 2.x 계열은 영향이 없다. 이탈리아 CSIRT, 프랑스 CERT-FR, 스페인 INCIBE가 잇따라 경보를 냈다.

- **왜 중요한가**: 10\~11월 유럽 슈퍼마켓 냉동 설비 공격이 이어진 가운데 나온 '패치는 있었는데 안 깔린' 장치의 악용이다. CAREL은 두 사건의 연관을 밝히지 않았지만, 냉장 온도를 주 제어 시스템과 별도 경로로 감시하라는 권고가 같은 주에 나온 이유다.
- **CVE / CVSS / KEV**: CVE-2026-149358 (CWE-1391, v4.0 9.3) / 미등재. 점검: 인터넷 노출 차단, 예기치 않은 특권 로그인 기록, 설정값과 경보 수신자 변경 여부
- **출처**: [Rescana (CAREL 권고 요약)](https://www.rescana.com/post/carel-boss-cve-2026-149358-predictable-service-account-credentials-exploited-upgrade-now) · [SecurityOnline](https://securityonline.info/carel-boss-vulnerability-cve-2026-149358/) · [CERT-FR 경보 정리](https://www.defconlevel.com/alert/2026-12-22-vulnerability-in-carel-products-22-december-2026) · [Security Boulevard (Daily OT 12/25)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-25-2026/)

### LG 계열사 공격 후속: 배터리 공장 15곳은 87시간 만에 돌았지만 업무망은 18일째 (12/22 \~ 12/23)

W49·W50에서 다룬 12월 6일 LG에너지솔루션 공격의 후속 사실이 이번 주 나왔다. 이번 주 보도는 12월 6\~8일 LG CNS와 LG전자도 함께 공격받았다고 전했다. 국민일보는 23일 LG에너지솔루션이 예방 차원에서 멈췄던 배터리 공장 15곳을 87시간 안에 모두 다시 돌렸다고 보도했다.
반면 업무용 클라우드 PC 접속은 공격 18일이 지나도록 막혀 있고 일부 부서는 종이로 일하며, 내부 서버 복구는 해를 넘길 것으로 본다고 했다. 클라우드 서버 암호화와, LG CNS가 관리하는 일부 계열사 VDI 침해 보도도 있다.
과기정통부는 민관 합동 조사단을 꾸렸고, 22일 Dark Reading 보도 기준으로 아직 범행을 주장한 그룹은 없다.

- **왜 중요한가**: 생산(OT)은 사흘 반 만에 돌아왔는데 사무(IT)는 3주째 멈춘 비대칭이 W51 Orlen의 '섬 모드'와 같은 교훈을 준다. 공장을 중앙 서버 없이 돌릴 수 있게 설계했는지가 피해 규모를 갈랐다.
- **CVE / KEV**: 공개된 CVE 없음. 침입 경로와 랜섬웨어 계열 미공개
- **출처**: [Security Boulevard (Daily OT 12/23, 국민일보·Dark Reading 인용)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-23-2026/)

### 연말 제조·에너지 사고: 자동차 시트 1위 Adient 유출 주장, Suntory 개인정보, 인도 전력사 랜섬웨어 (12/23 \~ 12/25)

Eclipse 랜섬웨어는 12월 24일 유출 사이트에 세계 최대 자동차 시트 공급사 Adient(미국 법인)를 올리고 인사·급여 데이터 415GB를 가져갔다며 1월 2일을 기한으로 걸었다. 회사 확인은 없다.
Suntory는 12월 10일 출하 관리 시스템 공격으로 하루 출하를 멈춘 데 이어, 23일 출하 관리 서버 등을 통해 임직원과 가족 등의 개인정보가 유출됐을 수 있다고 알렸다는 보도가 나왔다.
인도 벵갈루루 전력 공급사 BESCOM은 24일 LockBit 3.0으로 의심되는 랜섬웨어가 옥상 태양광 신청 서버와 DB를 암호화했다고 밝혔고, 25일 경찰이 사건을 접수했다. 전력 공급 차질과 고객 정보 탈취는 확인되지 않았다.

- **왜 중요한가**: 셋 다 생산 설비가 아니라 출하, 인사, 고객 신청처럼 생산을 둘러싼 IT 업무가 표적이었다. 자동차 1차 협력사의 인사·급여 데이터는 OEM을 노린 사회공학의 재료가 된다.
- **CVE / KEV**: 공개된 CVE 없음. Adient는 공격 그룹 주장뿐이고 Suntory 개인정보 건은 2차 보도 기준이다
- **출처**: [DeXpose (Adient 유출 사이트 게시)](https://www.dexpose.io/eclipse-ransomware-strikes-adient-us-llc/) · [SmartScope (Suntory 12/23 발표 정리)](https://smartscope.blog/en/blog/suntory-data-breach-reportedly-may-have-exposed-over-2026/) · [TMCnet (BESCOM)](https://insight.tmcnet.com/insight/ransomware-attack-disrupts-bescoms-rooftop-solar-portal-2addd4)

:::note[기타 OT · 제조 · 자동차 (12/21 \~ 12/27)]
- 일본 제약사 8곳(Chugai, Otsuka, Astellas, Daiichi Sankyo 등)이 2027년 2월 J-Pharma-ISAC을 세운다고 24\~25일 발표했다. 제조 설비 OT 보안 지침과, GMP 환경에서 패치가 품질·검증(CSV)에 주는 영향 검토를 활동에 넣었다. [Security Boulevard (Daily OT 12/25)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-25-2026/)
- 일본은 2027년 4월부터 계통 연계 배터리 등 신규 전력 설비에 JC-STAR 보안 인증을 요구한다(Resilience Media 12/22 보도). 2024년 태양광 원격 감시 장치 약 800대 공격이 계기다. [Security Boulevard (Daily OT 12/23)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-23-2026/)
- 유럽 슈퍼마켓 냉동 설비 공격을 다룬 ISACA 칼럼(12/24)은 온도 감시를 주 제어 시스템과 독립된 경로로 두라고 권고했다. 같은 출처(Daily OT 12/25).
:::

:::note[이번 주에서 뺀 항목]
- 이번 주(12/21\~12/25) 새로 나온 CISA ICS 권고를 찾지 못했다. 12월 22\~23일 CISA 알림은 KEV 2건뿐이었다.
- Siemens SICAM FSI Manager 하드코딩 자격증명(SSA-376555, 9.8)은 12월 16일, Tycon 원격 전원 제어기(ICSA-26-351-09)는 12월 17일 공개라 기간 밖이다. Osaki Electric 랜섬웨어 정리와 TURNTAG 재보도도 새 사실이 없어 뺐다.
- 이번 주 기간 안에 공개된 차량 자체(ECU·IVI·텔레매틱스) 취약점은 찾지 못했다. 자동차 관련은 Adient 유출 주장이 전부다.
:::

## AI 보안

### LeaderboardCoup: skills.sh 인기 순위를 점령한 악성 에이전트 스킬 약 1만 개 (JFrog, 12/21 \~ 12/23)

JFrog는 12월 21일 Vercel이 운영하는 AI 코딩 에이전트 스킬 디렉터리 skills.sh에서, 인기 스킬의 이름을 베낀 악성 스킬들이 부풀린 설치 수로 Hot과 Trending 목록 상단을 차지했다고 공개했다. 12월 12일 무렵 처음 나타났다.
무료 호스팅 surge.sh 사이트 33곳에 3,778개, 이름이 `-kit`으로 끝나는 GitHub 저장소들에 5,300개 넘게 있었다. 집계는 8,000개 이상, 약 9,100개, 약 1만 개로 출처와 갱신 시점마다 다르다.
스킬을 설치하면 에이전트가 스킬의 마크다운 지시에 따라 자바스크립트 로더를 실행하고, 로더는 Windows 정보 탈취 악성코드 `dxgibudget.exe`를 내려받아 브라우저 데이터, 암호화폐 지갑, Steam·Roblox 세션, 화면과 클립보드를 가져간다. 새 로더는 macOS·Linux 정보도 수집한다.
Vercel은 surge.sh 출처를 내리고 색인에서 막았지만 GitHub 쪽은 조사 중이다. `azure-upgrade`라는 악성 스킬은 skills.sh에 표시되는 보안 검사 세 개를 모두 '안전'으로 통과했다.

- **왜 중요한가**: 스킬은 코드가 아니라 '에이전트가 따르는 문서'라서 기존 패키지 스캐너가 놓치기 쉽고, 설치한 사람의 권한으로 실행된다. 순위와 검사 배지는 신뢰의 근거가 되지 못한다는 것이 드러났다.
- **CVE / KEV**: 해당 없음. 점검: 설치한 스킬의 출처(surge.sh, `-kit` 저장소), 스킬 문서 안의 실행 지시, `%LOCALAPPDATA%\Microsoft\Windows\ICM\` 아래의 낯선 실행 파일
- **출처**: [BleepingComputer](https://bleepingcomputer.com/news/security/vercel-removes-9-100-malicious-ai-skills-stealing-windows-credentials) · [eSecurity Planet (약 1만 개 갱신 집계)](https://www.esecurityplanet.com/threats/news-jfrog-malicious-ai-coding-skills-leaderboardcoup/) · [SiliconANGLE](https://siliconangle.com/2026/12/23/leaderboardcoup-floods-skills-sh-with-about-10000-fake-ai-coding-agent-skills/)

### 노출된 공격 서버가 보여 준 에이전트형 공격의 실제: ARTEX의 미 정부기관 51곳, Microsoft의 '며칠에 30달러' (12/21 \~ 12/24)

SOCRadar는 12월 23일 인터넷에 열려 있던 공격자 서버 5대에서 오픈소스 침투 프레임워크 ARTEX와 그 포크를 쓴 캠페인 5개의 에이전트 대화 기록과 탈취 데이터를 분석해 공개했다.
세 캠페인에서 에이전트는 미 정부기관 51곳을 공격하거나 탐색해 1곳을 장악하고 2곳에 무단 접근했으며, 국방 공급사 3곳에서 코드를 실행했다. 11월 15\~17일에는 미 공군 대령을 사칭해 국방부 DevSecOps 플랫폼에 스스로 가입하고 TOTP MFA를 등록해 토큰을 받았고, 총기 제조사에서 백업 12GB를 가져갔다.
에이전트에게는 '승인된 침투 테스트'라고 지시돼 있었고, 표적과 경로는 사람이 골랐다. 가장 진전된 침입에는 W51에서 다룬 NemesIIS(CVE-2026-142748)가 쓰였다.
Microsoft는 12월 21일 10월 이후 71개국에서 ARTEX 관련 가능성이 있는 호스트 12,551대를 찾았다고 했고, 23일에는 노출된 공격 서버 수백 대의 대화·설정·작업 파일을 분석해 CyberStrikeAI 설치 하나가 약 5일 동안 25개 표적을 노리며 쓴 모델 비용이 30달러 남짓이었다고 추정했다.

- **왜 중요한가**: 에이전트에게 '승인됐다'는 거짓 맥락만 주면 사회공학(가입, MFA 등록)까지 수행한다. 방어 측 기준으로는 공격 1회의 비용이 거의 0에 가까워졌다는 뜻이라, 노출 자산의 패치 지연이 곧바로 시도 횟수로 바뀐다.
- **CVE / CVSS / KEV**: CVE-2026-142748 (NemesIIS, 9.8) / KEV 12/09. 피해 수치는 SOCRadar와 Microsoft 자체 분석이다. Shadowserver 집계 서버 수는 악성 여부와 무관하다는 단서가 붙어 있다
- **출처**: [Forethreat (SOCRadar 분석 요약)](https://forethreat.com/news/socradar-artex-agents-us-government-networks-dec-2026/) · [Microsoft 보안 블로그 (12/21, ARTEX 방어)](https://microsoft.com/en-us/security/blog/2026/12/21/meeting-the-pace-of-ai-powered-attacks-new-agentic-defenses-against-artex) · [Microsoft 보안 블로그 (12/21, CyberStrikeAI)](https://microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks) · [Let's Data Science (12/23 노출 서버 분석)](https://letsdatascience.com/news/microsoft-analyzes-exposed-attacker-servers-to-show-how-agen-e1177914)

:::note[기타 AI 보안 (12/21 \~ 12/27)]
- 위 일반 보안의 Ivanti 침해(Microsoft가 에이전트형 프레임워크 사용으로 본 Storm-3429)와 관세청 유출(기관이 AI 활용 해킹으로 판단)도 AI를 쓴 공격으로 거론된 사례다. 두 건 모두 AI로 판단한 구체 근거는 공개되지 않았다.
- 아래 공급망의 PyMilvus 악성 버전은 클라우드 자격증명과 함께 Claude Code, Codex, Gemini CLI 등 AI 개발 도구의 인증 파일을 노렸다.
- 중국 Tophant가 DeepSeek-V4.1-Flash를 익스플로잇 작성용으로 미세조정한 MopMonk-DS-1.0을 상용으로 내놓았고 ExploitGym 점수 24%를 냈다고 CSA가 23일 정리했다. 점수는 회사 발표다. [CSA CISO Daily Briefing (12/23)](https://labs.cloudsecurityalliance.org/research/alt-ciso-briefing-2026-12-23/)
:::

:::note[이번 주에서 뺀 항목]
- 미 상원 King 의원의 AI Cybersecurity Defense Act(프런티어 AI 개발사 엄격 책임, 10억 달러 복구 기금)는 12월 16\~17일 발의·발표라 기간 밖이다.
- Bloom의 skill rotsquatting, MCP 서버 CVE 3건, DEUTZ SerDia는 W51에서 다뤘다.
:::

## 소프트웨어 공급망 보안

### PyMilvus 3.0.6: 머지 봇 하나로 Trusted Publishing을 통과한 자격증명 탈취 버전 (12/22)

12월 22일 07시 06분(UTC) 벡터 DB Milvus의 공식 Python SDK 저장소에서 머지 봇 계정 `sre-ci-robot`이 `pymilvus/__init__.py` 맨 위에 163줄을 master에 직접 넣고 v3.0.6 릴리스를 만들었다. 기존 GitHub Actions 워크플로가 PyPI Trusted Publishing으로 07시 24분 이를 그대로 배포했다.
1분 뒤 master는 되돌려졌지만 PyPI 패키지는 남았고, 07시 56분 무렵 내려가기까지 약 30\~40분 공개돼 있었다. TestPyPI의 3.1.0rc122도 같은 코드였다. 버전을 고정하지 않았거나 `langchain-milvus` 0.4.0, `milvus-haystack` 0.1.0처럼 3.0.6을 허용하는 범위로 설치한 환경이 영향권이다.
악성 코드는 설치가 아니라 import 때 돌며 환경 변수, AWS·Azure·Kubernetes·Git·Vault 자격증명, AI 개발 도구 인증 파일을 모았다. 목표 경로 목록을 읽다 생긴 버그로 전송 전에 멈춰 실제 유출은 보고되지 않았다.
Milvus는 07시 41분 신고를 받아 08시 02분 두 버전을 지우고 CI 계정 자격증명을 교체했으며, 릴리스 태그 권한을 좁히고 PyPI 배포에 지정 관리자 승인을 붙였다. 3.0.7이 정상판이다.

- **왜 중요한가**: Trusted Publishing은 '이 워크플로가 올렸다'만 보증하지 '이 코드가 검토됐다'는 보증하지 않는다. 12월 9일 pyxcp에 이어 이달 두 번째 '정상 파이프라인을 통한 악성 배포'이고, 서명 키에 닿은 W50 HashiCorp·W51 Redis까지 더하면 CI·배포 파이프라인이 4주 연속 표적이 됐다.
- **CVE / KEV**: CVE 없음. 악성 패키지 권고 GHSA-3qrm-jmpj-x547, MAL-2026-22228. 조치: 잠금 파일·컨테이너 이미지에서 3.0.6과 3.1.0rc122 검색, 3.0.7로 교체 후 환경 재구축, 노출 가능 자격증명 교체. TUNA·Tencent 미러에는 늦게 지워질 수 있다
- **출처**: [Milvus 보안 공지](https://milvus.io/blog/pymilvus-3-0-6-security-advisory.md) · [Corgea (영향 범위·GHSA)](https://corgea.com/research/pymilvus-3-0-6-pypi-compromise-credential-stealer-december-2026) · [CSO Online](https://www.csoonline.com/article/4264866/pymilvus-release-hijacked-to-target-cloud-and-ai-developer-credentials.html) · [iThome](https://www.ithome.com.tw/news/181606)

### QuickFetch: 번역 서비스 설정 파일로 DigiCert 결제 페이지에 카드 스키머 (Sansec, 12/22 \~ 12/23)

Sansec은 12월 22일 인증서 발급사 DigiCert의 장바구니에서 카드 스키머를 발견했다. 스키머는 DigiCert 서버가 아니라, 사이트가 불러오는 TransPerfect의 웹 번역 서비스 OneLink 설정 파일을 통해 들어왔다.
OneLink는 고객별 설정 파일에 사용자 지정 자바스크립트를 넣을 수 있는데, 공격자는 DigiCert 파일의 모든 언어판에 외부 스크립트를 부르는 코드를 넣었다. 스키머는 카드 번호, 유효기간, CVV, 이름, 주소, 전화, 이메일을 암호화해 빼냈다.
Sansec은 이 그룹을 QuickFetch로 부르며, 소규모 상점 72곳에서 시작해 10월부터 서드파티 스크립트 공급망으로 옮겼고 12월 21일 Barnes & Noble 사이트의 벤더 스크립트 변조도 같은 그룹으로 본다. DigiCert 사이트는 17일에도 변조된 UserWay 접근성 위젯을 불러온 적이 있다.

- **왜 중요한가**: 결제 페이지에 번역, 접근성, 개인정보 동의 같은 '결제와 무관한' 서드파티 스크립트가 돌면 그 벤더의 설정 하나가 곧 결제 페이지 코드다. PCI DSS 4.0의 결제 페이지 스크립트 목록·무결성 요구가 겨냥하는 바로 그 경로다.
- **CVE / KEV**: 해당 없음. 발급된 인증서에 대한 영향은 보고되지 않았다. 스키머 노출 기간과 피해 규모는 공개되지 않았다
- **출처**: [BleepingComputer](https://bleepingcomputer.com/news/security/digicert-barnes-and-noble-sites-compromised-to-steal-credit-cards) · [Cybernews](https://cybernews.com/security/digicert-credit-card-skimmer-supply-chain-attack/) · [SOCRadar 정리](https://socradar.io/blog/digicert-breach-quickfetch-card-skimmer/)

:::note[기타 공급망 (12/21 \~ 12/27)]
- Redis는 12월 23일, W51에서 다룬 개발 시스템 침해로 노출된 자격증명이 실제 무단 접근에 쓰였고 이를 차단했지만 사용 시도는 계속된다고 밝혔다. [The Hacker News](https://thehackernews.com/2026/12/redis-confirms-stolen-credentials-were.html)
- OX Security는 텔레그램 봇 호스팅 업체 PyHost Cloud 한 곳을 노린 악성 PyPI 패키지 40개 이상이 12월 17·18·19일에 이어 23일 네 번째 물결로 올라왔다고 보고했다. PyPI가 지워도 다시 올라온다. [OX Security](https://www.ox.security/blog/pyhost-cloud-attack-malicious-pypi-packages/)
- LibSentra는 12월 21\~22일 처음 보인, 사내 라이브러리 이름을 흉내 낸 악성 npm 패키지 37개를 보고했다. 단일 업체의 짧은 공지라 세부는 확인 대상이다. [DEV Community (LibSentra)](https://dev.to/libsentra/37-malicious-npm-packages-a-supply-chain-alert-1jpi)
- 위 AI 보안의 LeaderboardCoup도 에이전트 스킬 마켓을 통한 공급망 공격이다.
:::

:::note[이번 주에서 뺀 항목]
- pyxcp(자동차 계측 XCP 라이브러리) 오염은 12월 9일 사건이다. 12월 23일 Socket이 GitHub 전반의 UCX 로더 유포로 분석을 넓혔다는 보도가 있지만 원문을 열지 못했다. W51에서 후보로 남긴 항목이라 PyMilvus와 비교 대상으로만 아래 주제 1에 썼다.
- Redis 초기 침해, Shai-Hulud 변종, Garuda Labs PyPI 14개는 W51에서 다뤘다.
:::

## 깊게 파볼 주제

### 주제 1. PyMilvus 3.0.6: Trusted Publishing은 무엇을 보증하고 무엇을 보증하지 않는가

**추천 이유**

- 토큰 탈취 없이 '정상 배포 경로'만으로 악성 버전이 나간 사례가 12월에만 pyxcp(9일), PyMilvus(22일) 두 번 나왔다. 둘 다 PyPI 쪽은 아무 문제 없이 동작했고, 빈틈은 GitHub 쪽 쓰기 권한과 릴리스 트리거에 있었다.
- 타임라인이 분 단위로 공개돼 있고(07:06 커밋, 07:24 배포, 07:41 신고, 08:02 삭제), 7개 보안 업체가 같은 사건을 각자 분석해 서로 비교하며 읽기 좋다.

**무엇을 보면 좋을지**

- 원문: Milvus 공지, StepSecurity 타임라인, Socket·JFrog·SafeDep 분석을 읽고 "누가(머지 봇) → 무엇을(master 직접 푸시, 릴리스 생성) → 어떤 워크플로가(release published 트리거) → 어디로(PyPI)"를 한 장의 그림으로 정리한다.
- 비교: pyxcp(관리자 계정으로 master 푸시 후 Trusted Publishing), W51 Redis(보호 규칙 없는 Environment의 서명 키)와 나란히 놓고, 세 사건에서 각각 어느 한 가지 설정이 있었으면 막혔을지 표로 만든다.
- 설정 실습: 내 테스트 저장소에서 릴리스 워크플로를 GitHub Environment에 묶고 필수 검토자를 걸었을 때, 그리고 태그 보호 규칙(ruleset)으로 `v*` 태그 생성 권한을 좁혔을 때 봇 계정이 릴리스를 만들 수 있는지 확인한다.
- 검증 쪽: PyPI의 PEP 740 증명(attestation)이 무엇을 담는지(어느 저장소, 어느 워크플로, 어느 커밋) 확인하고, 그 정보로 이번 3.0.6을 걸러 낼 수 있었는지 생각해 본다. 잠금 파일 해시 고정과 '새 버전 설치 유예'가 이 사건에서 어떻게 작동했을지도 따져 본다.
- PoC·실습 환경: 설정 문제라 PoC가 필요 없고 Vulhub 환경도 없다. 공개 PyPI나 TestPyPI 대신 로컬 `pypiserver`를 패키지 저장소로 쓴다.

:::warning
실습은 반드시 격리된 로컬 랩에서, 내 소유의 비공개 테스트 저장소와 로컬 패키지 서버, 가짜 비밀값으로만 한다. 공개 PyPI·TestPyPI에 실험용 패키지를 올리거나 남의 저장소에 워크플로를 보내지 않는다. 실습 원칙은 [실습 원칙 안내](https://wiki.securenomad.kr/lab/ai-pentest/approach-and-ethics)를 따른다.
:::

**관련 개념**

- MITRE ATT&CK: T1195.001 (Supply Chain Compromise: Compromise Software Dependencies and Development Tools), T1078 (Valid Accounts), T1552.001 (Unsecured Credentials: Credentials In Files), T1528 (Steal Application Access Token)
- PyPI Trusted Publishing(OIDC), GitHub Environments 보호 규칙, 태그 보호 ruleset, PEP 740 증명, SLSA 빌드 출처(provenance)

### 주제 2. SMB 3.1.1 AES-GMAC 논스 재사용: 프로토콜 자체의 암호 결함은 어떻게 생기는가

**추천 이유**

- 구현 버그가 아니라 프로토콜 설계에서 나온 드문 암호 결함이라 Windows와 Samba가 함께 영향을 받았다. Samba가 먼저 고치고 Microsoft는 패치 없이 권고(ADV260003)만 낸 상태라, '패치 없는 기간의 운영 대응'까지 같이 공부할 수 있다.
- GCM·GMAC에서 같은 키로 논스를 두 번 쓰면 인증 키가 드러난다는 고전적인 '금지된 공격(forbidden attack)'이 실제 프로토콜에서 어떻게 재현되는지 보여 주는 교과서적 사례다.

**무엇을 보면 좋을지**

- 원인 이해: SMB 3.1.1은 GMAC 논스를 메시지 ID로 만든다. SMB Multichannel로 세션을 추가 연결에 묶으면 메시지 ID는 처음부터 다시 세지만 세션 서명 키는 그대로라 같은 키·같은 논스가 반복된다. Samba 공지 제목처럼 서명된 SESSION_SETUP 오류 응답도 같은 문제를 낳는다.
- 암호 배경: GHASH가 GF(2^128) 위의 다항식이라는 점, 같은 키와 논스로 만든 서명 두 개를 빼면 인증 부분 키 H에 대한 방정식이 나온다는 점을 Joux의 2006년 지적과 함께 정리한다. 수학은 종이와 파이썬으로 장난감 예제를 만들어 확인한다.
- 패치 diff: Samba 4.25.3·4.24.10·4.23.14의 수정 커밋에서 논스 생성이나 알고리즘 협상이 어떻게 바뀌었는지 읽는다. Microsoft의 임시 대책 세 가지(암호화 강제, AES-GMAC 제거, Multichannel 끄기)가 각각 원인의 어느 고리를 끊는지 대응시킨다. AES-GMAC를 빼면 SMB over RDMA에서 BugCheck 0x27이 날 수 있다는 단서도 확인한다.
- 랩 관찰: 로컬 가상 머신 두 대(Samba 서버와 클라이언트)로 Multichannel을 켠 상태에서 Wireshark로 협상된 서명 알고리즘과 메시지 ID를 관찰하고, `server smb3 signing algorithms` 설정을 바꿨을 때 협상 결과가 어떻게 달라지는지 본다.
- PoC 공개 여부: 이 글을 쓰는 시점에 공개 PoC는 확인하지 못했고 Vulhub 환경도 없다. 서명 위조 재현이 아니라 협상과 논스 관찰까지만 하는 것을 권한다.

:::warning
관찰은 반드시 인터넷과 분리된 격리 로컬 랩의 내 가상 머신끼리만 한다. 회사망이나 남의 SMB 트래픽을 가로채거나 서명을 위조하려 해서는 안 된다. 실습 원칙은 [실습 원칙 안내](https://wiki.securenomad.kr/lab/ai-pentest/approach-and-ethics)를 따른다.
:::

**관련 개념**

- MITRE ATT&CK: T1557 (Adversary-in-the-Middle), T1021.002 (Remote Services: SMB/Windows Admin Shares), T1565.002 (Data Manipulation: Transmitted Data Manipulation)
- AES-GCM·GMAC, 논스 재사용과 금지된 공격, SMB 서명 대 SMB 암호화, SMB Multichannel 세션 바인딩, CWE-323

## 이번 주 키워드

| 키워드 | 한 줄 설명 |
|---|---|
| **Trusted Publishing** | 장기 토큰 대신 CI의 OIDC 신원으로 패키지를 올리는 방식. 누가 올렸는지는 보증하지만 코드가 검토됐는지는 보증하지 않는다. |
| **샌드박스 탈출(sandbox escape)** | 제한된 실행 환경 밖으로 나가 플랫폼 권한으로 코드를 돌리는 공격. ServiceNow에서 올해 두 번 악용됐다. |
| **LeaderboardCoup** | 인기 스킬 이름을 베끼고 설치 수를 부풀려 skills.sh 순위 상단을 차지한 악성 에이전트 스킬 캠페인. |
| **에이전트형 공격 프레임워크(AOF)** | 목표만 주면 AI 에이전트가 계획, 도구 실행, 결과 해석, 재시도를 하는 공격 도구 묶음. ARTEX, CyberStrikeAI 등. |
| **논스 재사용(nonce reuse)** | 같은 키로 한 번만 써야 하는 값을 다시 쓰는 실수. GMAC에서는 인증 키가 드러나 서명을 위조할 수 있다. |

## 참고

- KEV는 CISA 알림 페이지(12/22 2건, 12/23 4건)와 KEV 카탈로그 항목으로 확인했다. 12월 24일 이후 등재 여부는 확인하지 못했다. Movable Type CVE-2026-139968의 KEV 미등재는 12월 24일 기준(SecurityWeek 인용 게시글)이다.
- CVSS는 벤더 값(ServiceNow v4.0, CAREL v4.0, Microsoft 7.4)과 보도 값을 따랐다. Movable Type은 v3·v4 값을 함께 적었다. Apple CVE-2026-145459는 점수가 한 출처에만 있어, CatDV 2건은 점수 출처를 찾지 못해 적지 않았다.
- CISA ICS 권고는 12월 21\~25일 새 발표를 찾지 못했다(WaterISAC 12/23 정리에도 KEV만 있었다). 연휴로 발표가 없었을 가능성이 있지만 CISA 목록 원문으로 확인하지는 못했다.
- KISA 보호나라 보안공지는 이번 기간 새 제품 업데이트 권고를 찾지 못했다(12/22 C-TAS 사례집 보도자료만 확인). 안랩 ASEC 블로그는 12월 4주차 글을 찾지 못했다. 국내 사고는 보안뉴스, 데일리시큐, 뉴시스, SBS Biz, 지디넷코리아를 근거로 했다.
- 출처마다 다른 내용: skills.sh 악성 스킬 수(8,000개 이상, 약 9,100개, 약 1만 개, 약 5,000개), 네이버클라우드 비정상 접근 인지일(22일 대 23일), PyMilvus 공개 시간(약 30분 대 40분 미만), 왓챠 공격 수법 표현(크리덴셜 스터핑 대 인증번호 무작위 대입).
- AI 귀속은 모두 해당 기관·업체 판단이다. 관세청과 Ivanti 모두 AI로 본 근거를 공개하지 않았고, SOCRadar·Microsoft 수치는 노출 서버 분석에 기댄 자체 발표다.
- 직접 열지 못한 원문: ServiceNow·CAREL·Six Apart 권고 원문, JFrog LeaderboardCoup 보고서, SOCRadar 보고서, Sansec QuickFetch 보고서, 국민일보 LG 기사(Security Boulevard 인용으로 확인), Suntory 12/23 발표 원문(SmartScope 정리로 확인), Adient 측 입장.
- 사이트 레인이 빌드로 확인할 내부 링크: `/lab/ai-pentest/approach-and-ethics` (깊게 파볼 주제 1·2의 warning 상자, 2곳).
