---
title: 주간 보안 브리핑 2026-W51 (12월 14일 ~ 12월 20일)
description: 한 주 KEV 37건과 CVSS 10.0 Cisco ASA·FTD 결함, 폴란드 Orlen 랜섬웨어와 DEUTZ 엔진 진단 SW 업데이트 탈취, Redis CI 침해와 AI 에이전트 설정 파일을 노린 웜 등 12월 셋째 주 보안 이슈 정리
authors: [inseok]
toc_max_heading_level: 2
tags: [weekly, security, vulnerability, incident, ot, ai, cloud, supply-chain, compliance]
---

CISA는 한 주 동안 KEV에 37건을 올렸다. 하루 22건이라는 최다 기록 속에 CVSS 10.0인 Cisco ASA·FTD VPN 결함, Barracuda ESG, vCenter 인증 우회가 들어갔다.
산업 쪽에서는 폴란드 Orlen이 랜섬웨어로 정유 공장을 IT에서 떼어 냈고, DEUTZ 엔진 진단 소프트웨어의 업데이트 채널이 탈취됐다. 공급망 쪽에서는 Redis CI 침해로 패키지 서명 키가 교체됐다.

{/* truncate */}

:::info[대상 기간]
2026-12-14(월) \~ 2026-12-20(일), KST · ISO 2026-W51

공개 날짜가 이 기간 안에 있는 것만 넣었다. 결함이나 사건은 이전에 나왔지만 KEV 등재나 새 사실 공개가 이번 주인 건은 그렇다고 따로 적었다. KEV 등재일과 기한, 벤더 공지일은 미국 날짜 기준이다.
:::

## 이번 주 한눈에 보기

1. **경계 장비가 또 한꺼번에 KEV에 올랐다**: CISA는 12월 15\~18일 37건을 KEV에 넣었고, 16일 하루에만 22건이었다. Cisco ASA·FTD VPN 웹 서버 결함(CVSS 10.0)은 9월 릴리스에 조용히 고쳐져 있었지만 11월부터 악용됐고, Barracuda ESG와 vCenter도 인증 없이 장악되는 결함이 악용됐다.
2. **에너지·제조 현장이 IT 쪽에서 멈췄다**: 폴란드 Orlen은 12월 17일 랜섬웨어 공격으로 플로츠크 정유 공장을 '섬 모드'로 돌리고 가스 거래를 멈췄다. 독일 엔진 제조사 DEUTZ의 진단 소프트웨어 업데이트 채널은 탈취돼 1,000대 넘는 기기에 정보 탈취 스크립트를 뿌렸다.
3. **빌드 체인과 AI 에이전트 설정이 같은 표적이 됐다**: Redis는 엔지니어 계정 2개로 9개 저장소에 비밀값 탈취 워크플로가 들어간 뒤 APT·RPM 서명 키를 교체했다. 같은 주 Shai-Hulud 변종은 400개 넘는 저장소에 Claude Code·Gemini CLI·Cursor 설정 파일을 심어, 폴더를 여는 것만으로 코드가 돌게 했다.

## 일반 보안

### CISA KEV 신규 37건: 하루 22건 최다 기록, 대부분 사흘 기한 (12/15 \~ 12/18)

12월 15일 2건(VMware vCenter, ONLYOFFICE Workspace), 16일 22건, 17일 3건(PingAM, Barracuda ESG, Drupal 코어), 18일 10건이 올랐다.
16일 묶음에는 Cisco ASA·FTD, Fortinet FortiWeb, F5 BIG-IP, Veeam Service Provider Console 2건, SAP NetWeaver, Claris FileMaker Server와 함께 Zyxel 방화벽(2022년), Apache HTTP Server·Tomcat, Next.js 미들웨어 우회, Argo CD, Grafana, Liferay 같은 오래된 결함이 섞였다. W50에서 다룬 IIS 정보 노출 결함 IIS2Bleed도 이날 등재됐다.
16일 22건 중 18건의 기한이 12월 19일, 4건이 12월 30일이었다. 18일 묶음은 Mitel MiCollab 5건과 Acronis Backup 2건을 포함한다.

- **왜 중요한가**: 몇 년 묵은 결함이 한꺼번에 들어왔다는 것은 '오래돼서 이미 막혔겠지'라는 가정이 틀렸다는 뜻이다. 자산 목록에서 구버전 Tomcat, Next.js, 방화벽 펌웨어를 다시 확인할 때다.
- **CVE / CVSS / KEV**: CVE-2026-123903 (vCenter vmdir 인증 우회, 9.8) · CVE-2026-142119 (ONLYOFFICE, 9.8) / KEV 12/15, 기한 12/18 · CVE-2026-131524 (Cisco ASA·FTD, 10.0) · CVE-2026-120017 (SAP NetWeaver SAML 서명 검증, 점수 출처 미확인) · CVE-2026-142383 (FortiWeb 경로 탐색) · CVE-2026-145705 (IIS2Bleed, 7.5) · CVE-2025-29927 (Next.js, 9.1) · CVE-2022-0342 (Zyxel, 9.8) / KEV 12/16 · CVE-2026-133146 (PingAM, v4.0 9.5) · CVE-2026-151754 (Barracuda ESG, v4.0 9.2) · CVE-2026-154269 (Drupal JSON:API 권한 누락, v3.1 5.3) / KEV 12/17, 기한 12/20 · CVE-2026-146888 (Mitel MiCollab AWV 명령 주입, v3.1 9.0) / KEV 12/18
- **출처**: [CISA (12/16 KEV 22건)](https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog) · [CISA (12/17 KEV 3건)](https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog) · [CISA (12/15 KEV 2건)](https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog) · [CISA (12/18 KEV 10건)](https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog) · [Security Affairs (22건 목록)](https://securityaffairs.com/205774/security/u-s-cisa-adds-a-record-breaking-22-vulnerabilities-to-its-known-exploited-vulnerabilities-catalog.html) · [iThome (기한 18건·4건)](https://www.ithome.com.tw/news/181468)

### Cisco ASA·FTD VPN 웹 서버 RCE: 9월에 조용히 고쳐졌고 11월부터 악용됐다 (CVE-2026-131524, 12/16)

Cisco는 12월 16일 ASA와 FTD의 VPN 웹 서버에서 내부 버퍼 처리 오류(힙 오버플로)로 인증 없이 장비를 재부팅시키거나 root로 코드를 실행할 수 있는 결함을 공개하고 악용을 확인했다.
수정 코드는 이미 9월 보안 강화 릴리스에 들어 있었지만 CVE와 권고가 없었기 때문에, 그 사이 3개월 동안 운영자는 이 업데이트가 급하다는 것을 알 수 없었다. Cisco PSIRT는 11월부터 악용을 인지하고 있었다고 밝혔다.
우회책은 없고, 같은 날 공개된 SSL VPN 결함 4건은 이 수정판으로 함께 막히지 않는다. Censys는 인터넷에 노출된 ASA·FTD 호스트를 약 13만 2천 대로 집계했다.

- **왜 중요한가**: 올해만 세 번째로 악용된 ASA·FTD VPN 결함이고, 앞의 두 건(8월, 10월)이 재부팅에 그친 데 비해 이번에는 root 코드 실행이다. '조용한 수정'은 버전 비교만으로 노출 여부를 판단해야 하는 운영자에게 가장 불리한 공개 방식이다.
- **CVE / CVSS / KEV**: CVE-2026-131524 (CWE-122, 10.0) / KEV 12/16, 기한 12/19, 포렌식 점검 요구 · 같은 날 CVE-2026-131525 (7.4) · 131526 · 131527 · 131529 (SSL VPN) / 미등재
- **출처**: [BleepingComputer](https://bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks) · [Help Net Security](https://helpnetsecurity.com/2026/12/17/cve-2026-131524-cisco-firewalls-dos) · [SecNews (추가 SSL VPN 결함)](https://www.secnews.gr/en/759755/cisco-asa-ftd-cve-2026-131524-rce/)

### 메일 게이트웨이와 가상화 콘솔: Barracuda ESG 로그 경유 명령 주입, vCenter 인증 우회 악용 (12/15 \~ 12/17)

Barracuda는 12월 16일 Email Security Gateway의 메일 로그 관련 웹 엔드포인트가 인증 없이 로그 데이터를 명령에 넣는 결함을 공개했다. 공격자는 일부 장비에서 root를 얻고, 지속 파일을 심고, 로그를 지웠다.
9.2\~9.4는 패치 BNSF-40690으로, 9.1 이하는 펌웨어 9.4.0.033으로 올려야 한다. SecurityWeek는 11월 이후 세 번째로 악용된 ESG 결함이라고 짚었다.
vCenter CVE-2026-123903은 11월 24일 패치된 vmdir(SSO 디렉터리) LDAP 경로의 인증 우회로, 같은 날 PoC가 공개됐고 CISA가 12월 15일 악용을 근거로 등재했다. 5일 앞서 고쳐진 RPC 경로 결함 CVE-2026-123890과는 별개다.

- **왜 중요한가**: 메일 게이트웨이와 vCenter는 장악되면 각각 메일 흐름 전체와 가상 머신 전체를 쥐는 자리다. 둘 다 패치 후에도 심어진 관리자 계정과 지속 파일을 별도로 찾아야 한다.
- **CVE / CVSS / KEV**: CVE-2026-151754 (CWE-78, v4.0 9.2) / KEV 12/17, 기한 12/20 · CVE-2026-123903 (9.8) / KEV 12/15, 기한 12/18. vCenter 수정판 8.0 U3m, 9.0.2.0300, 9.1.2
- **출처**: [SecurityWeek (Barracuda)](https://securityweek.com/barracuda-warns-of-third-exploited-esg-vulnerability-since-november) · [Help Net Security (Barracuda)](https://helpnetsecurity.com/2026/12/18/barracuda-esg-flaw-exploited-cve-2026-151754) · [BleepingComputer (vCenter)](https://bleepingcomputer.com/news/security/cisa-warns-of-critical-vmware-vcenter-server-flaw-exploited-in-attacks) · [Rapid7 (vCenter 두 결함 구분)](https://rapid7.com/blog/post/etr-cve-2026-123903-critical-vmware-directory-service-authentication-bypass-affects-vcenter)

### 국내 침해: 산업인력공단 NCS 8만 명, 저축은행 업권 연쇄 유출, 정부 종합대책 (12/16 \~ 12/20)

한국산업인력공단은 12월 20일, NCS와 직무능력은행 누리집에서 18일 오전 정상 인증 없이 개인정보에 접근한 정황을 확인했고 8만 839명의 아이디·이름·연락처·주소 등이 유출됐다고 밝혔다. 주민번호와 민감정보는 포함되지 않았다고 했다.
12월 18일에는 저축은행중앙회가 외주업체가 관리하던 광고심의시스템이 11월 28일 해킹돼 업계 회원 정보가 조회됐다고 신고했고, 상상인플러스저축은행은 16일 전자결재시스템을 통해 고객 성명·계좌번호와 통장 비밀번호까지 유출됐다고 고객에게 알렸다.
같은 날 개인정보보호위원회와 과기정통부 등은 해킹 범죄 최고 형량을 20년으로 높이는 법 개정 추진과 보안 특화 AI 모델 도입을 담은 '사이버 보안 및 개인정보 보호 종합대책'을 발표했다. 유출 신고는 지난해의 3.4배로 늘었다고 했다.

- **왜 중요한가**: 이번 주 국내 사고 대부분이 외주 운영 시스템이나 부가 시스템에서 시작됐다. SK쉴더스가 17일 낸 분석에서도 올해 유형이 확인된 115건 중 39건이 공급망·위탁업체 침해였다.
- **CVE / KEV**: 공개된 CVE 없음. 공격 경로와 그룹 미공개
- **출처**: [SBS (산업인력공단)](https://news.sbs.co.kr/news/endPage.do?news_id=N1008901786) · [서울경제 via 네이트 (저축은행)](https://m.news.nate.com/view/20261218n29011) · [경향 via 헤드토픽스 (종합대책)](https://kr.headtopics.com/news/4406051064512211411872-90849558) · [인사이트 (SK쉴더스 분석)](https://www.insight.co.kr/news/586507)

:::note[기타 일반 보안 (12/14 \~ 12/20)]
- Mitel은 12월 17일 MISA-2026-0015 3차 개정에서 MiCollab·MiVB SVI 결함 8건의 악용을 확인했다. 11월 MISA-2026-0012(5건, Accenture가 AI 활용 의심 데이터 탈취로 분석)에 이은 두 번째 묶음이다. [SecNews](https://www.secnews.gr/en/760576/mitel-micollab-8-eupathies-energy-ekmetalleusi/)
- The Gentlemen 랜섬웨어는 12월 17일 유출 사이트에 Vale, Cemex, Digital Realty 등 약 30곳을 올렸다. 회사 확인은 없다. W50에서 다룬 국내 이차전지 부품사 공격 정황과 같은 그룹이다. [Sulat 사고 정리 (12/16\~19)](https://news.sulat.com/2026/12/19/cyber-incident-roundup/)
- NemesIIS 피해가 이어서 공개됐다. iThome 주간 정리 기준 룩셈부르크 정부(12/15), Trend Micro 파트너 포털(12/15), 대만 Acer 정보 서비스의 발권 시스템(12/14) 등이다. [iThome (12월 셋째 주 정리)](https://www.ithome.com.tw/news/181476)
- Oracle 12월 CSPU에 2002년 9.2.0.1부터 있던 DB 결함 Oracle24Shell(CVE-2026-127507, 9.8)이 포함됐다(Xint 보고). [iThome](https://www.ithome.com.tw/news/181431)
:::

:::note[이번 주에서 뺀 항목]
- Exchange OWA, NemesIIS 본건, PAN-OS, FortiManager, TeamCity, Vite KEV는 W50에서 다뤘다. 12월 16일 묶음의 Linux BPF(CVE-2026-52910)도 W50에서 이미 등재로 다뤘다.
- 우리은행 외부 시스템 침해(1만 4,175건)는 Sulat 정리에서만 봤고 공개 날짜를 확인하지 못했다.
- KEV 12월 19일 등재분이 있는지는 확인하지 못했다. 12월 18일 10건 중 Mitel·Acronis 외 3건의 제품명도 원문을 열지 못해 적지 않았다.
:::

## OT/ICS · 제조 · 자동차

### 폴란드 Orlen 랜섬웨어: 정유 공장 '섬 모드', 가스 거래 중단, 3개국 영업 차질 (12/17 \~ 12/18)

폴란드 최대 에너지 기업 Orlen은 12월 17일 정오 무렵 '심각한 사이버 공격'을 받아 플로츠크 정유 공장을 IT 시스템에서 분리해 섬 모드로 돌리고, 폴란드 전력거래소의 가스 거래를 멈췄다고 밝혔다.
정유와 발전은 계속 돌았지만 주유소 카드 결제가 흔들렸고, 리투아니아 주유소 30곳 영업 중단과 체코 자회사 Orlen Unipetrol의 도매 출하 제한으로 이어졌다. 그날 밤 주유가 재개됐다.
폴란드 디지털부 장관은 18일 예비 조사 결과 랜섬웨어가 쓰였다고 했고, 회사와 에너지 장관은 '동쪽', 러시아 가능성을 언급했지만 공식 귀속은 아니다. 같은 날 국영 전력사 Tauron도 판매 자회사 IT 시스템 무단 접근을 공지했으며, 두 사건의 연관성은 확인되지 않았다.

- **왜 중요한가**: 생산 설비가 멀쩡해도 거래·결제·출하 같은 IT 업무가 멈추면 공급망 전체가 흔들린다. '섬 모드'로 버틸 수 있었던 것은 OT를 IT에서 떼어 내도 돌아가게 설계해 둔 덕이며, 이것이 W50 LG에너지솔루션 사례와 비교해 볼 지점이다.
- **CVE / KEV**: 공개된 CVE 없음. 랜섬웨어 계열과 침입 경로 미공개
- **출처**: [The Record](https://therecord.media/poland-orlen-tauron-cyber-incidents-disruptions) · [BleepingComputer](https://www.bleepingcomputer.com/news/security/polish-energy-giants-hit-by-cyberattacks-disrupting-gas-station-sales/) · [Notes from Poland](https://notesfrompoland.com/2026/12/18/polish-state-energy-firms-orlen-and-tauron-hit-by-cyberattacks/) · [SecNews (리투아니아·체코 영향)](https://www.secnews.gr/en/760031/orlen-kyvernoepithesi-poland-energy/)

### DEUTZ 엔진 진단 소프트웨어 SerDia 업데이트 탈취: 2시간 안에 7번 바뀐 정보 탈취 스크립트 (Microsoft, 12/14)

Microsoft는 독일 엔진 제조사 DEUTZ의 공식 진단 프로그램 SerDia의 업데이트 호스팅이 침해돼 악성 업데이트가 배포됐다고 분석했다. SerDia는 정비사가 엔진 고장을 진단하고 엔진 제어장치(ECU) 소프트웨어를 갱신하는 데 쓰는 Windows 도구다.
12월 3일 1시간 43분 동안 수집 스크립트가 7번 바뀌어 배포됐고, 수백 개 기업의 1,000대 넘는 기기에 닿았다. 브라우저 비밀번호·쿠키, SSH 키, 클라우드·npm 자격증명, VPN 설정과 함께 SerDia·Sontheim 설정과 라이선스 파일을 노렸다.
Microsoft는 빠른 반복 수정과 작업 번호 형식 등을 근거로 ARTEX 계열 에이전트형 공격 프레임워크가 쓰였을 가능성을 제시했지만, 속도만으로 에이전트가 지휘했다고 단정할 수는 없다고 덧붙였다.

- **왜 중요한가**: 장비 제조사, 엔진 딜러, 정비소, 건설·농기계 운영사처럼 IT 보안 관리가 약한 현장의 정비 PC가 표적이 됐다. 정비 PC에 남은 VPN 설정과 ECU 도구 라이선스는 OT 쪽으로 넘어가는 다리가 될 수 있다.
- **CVE / KEV**: 해당 없음. 점검: 확인된 정상 릴리스가 나올 때까지 SerDia 업데이터 비활성화, 시작 프로그램과 그룹 정책의 지속 항목, `deutz-diagnose[.]de`로의 HTTPS 전송 기록
- **출처**: [Microsoft 보안 블로그](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/) · [BleepingComputer](https://www.bleepingcomputer.com/news/security/ai-powered-attack-hijacked-deutz-serdia-updates-to-push-infostealer/)

### CISA ICS 권고 30건: Siemens SIMATIC S7 웹 서버, CODESYS 기반 Schneider Modicon RCE, 패치 없는 IoT 장비 (12/15, 12/17)

CISA는 12월 15일 19건을 냈다. Siemens가 13건으로 SIMATIC S7 PLC 웹 서버 2건과 S7-1500 1건, SCALANCE, SENTRON, Tecnomatix Plant Simulation, WIBU CodeMeter 등이고, Mitsubishi Electric GX Works3, Schneider 3건, 간호사 호출 시스템 1건이 포함됐다.
S7 권고 3건은 PUT/GET 경계 밖 읽기와 BRCV 경계 밖 쓰기(각 7.5, 수백 개 제품 항목), 프록시 경유 시의 HTTP 요청 스머글링, PLC 변수를 쓰게 만드는 CSRF를 다룬다. 많은 항목에 아직 수정판이 없다.
Schneider 권고 ICSA-26-349-04는 CODESYS Control 런타임의 인증 없는 원격 코드 실행(9.8)이 Modicon M241·M251·M262·M660, PacDrive 3, 배터리 저장 시스템에 걸친다고 밝혔고, 수정 펌웨어는 없다.
12월 17일에는 11건(ICS 9, 의료 2)에 34개 결함이 나왔다. Netis 라우터 숨은 관리 기능과 Tycon 태양광 컨트롤러가 10.0이고, DPS Telecom RTU(단종), Tenda ONT, LPD-MAX 컨트롤러 등 여러 장비는 수정 계획이 없다.

- **왜 중요한가**: CODESYS 결함처럼 공용 런타임 하나가 여러 벤더 PLC로 번지는 구조에서는 벤더 펌웨어가 나올 때까지 프로그래밍 포트 차단과 망 분리가 유일한 대책이다. '수정 계획 없음' 장비는 교체 계획까지 자산 목록에 같이 적어야 한다.
- **CVE / CVSS / KEV**: CVE-2026-127148 (CODESYS CmpChannelMgr, 9.8) · CVE-2026-136161 · CVE-2026-136162 (S7, 각 7.5) · CVE-2026-64978 · CVE-2026-64979 (S7 요청 스머글링, 점수 미확인) · CVE-2026-134911 (DPS Telecom 인증 우회, 9.8) · CVE-2026-144285 · CVE-2026-149932 · CVE-2026-149933 (10.0, 제품 대응은 출처 원문 확인 필요) / 모두 미등재
- **출처**: [CISA govdelivery (12/15 19건)](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/4366ee0) · [Security Boulevard (Daily OT 12/16)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-16-2026/) · [Security Boulevard (Daily OT 12/18)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-18-2026/) · [SecurityOnline (12/17 11건)](https://securityonline.info/cisa-ics-advisories-december-2026-34-flaws/)

:::note[기타 OT · 제조 · 자동차 (12/14 \~ 12/20)]
- Censys는 TURNTAG 공격 로그의 PLC 시리얼 1,551개를 IP와 대조해, 12월에도 MicroLogix 1,300대 이상과 CompactLogix 약 1,000대가 여전히 인터넷에 연결돼 있다고 밝혔다(12/11 공개, 12/16 보도). [Security Boulevard (Daily OT 12/16)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-16-2026/)
- 캐나다 사이버센터는 12월 15일 '국가 사이버 위협 평가 2027\~2028'에서 2026년 여름 인터넷 노출 PLC 공격이 크게 늘었고 AI 사용이 의심된다고 경고했다. 같은 출처.
- 미국 법무부는 12월 17일 러시아 정부 지원 그룹 Sector16 소속으로 미국·우크라이나 등의 석유·가스 SCADA를 노린 피고인에게 100개월형을 선고했다. [Security Boulevard (Daily OT 12/18)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-18-2026/)
- 대만에서는 12월 9\~17일 Taiwan Shipbuilding, Ks Precision 등 제조업체 공시가 이어졌고, Toyota·Lexus 대만 유통사 Hotai Motor(2207)도 12월 17일 제3자 경유 취약점 접근을 공시했다고 iThome이 정리했다. Hotai 공시 원문은 확인하지 못했다. [iThome (12월 셋째 주 정리)](https://www.ithome.com.tw/news/181476)
:::

:::note[이번 주에서 뺀 항목]
- TURNTAG 본건, LG에너지솔루션 재가동, CERT@VDE 권고는 W50에서 다뤘다. 미국 하원의 Connected Vehicle Security Act 통과는 12월 9일이라 기간 밖이다.
- 이번 주 기간 안에 공개된 차량 자체(ECU·IVI·텔레매틱스) 취약점은 찾지 못했다. 자동차 관련은 DEUTZ 진단 도구와 Hotai 공시가 전부다.
:::

## AI 보안

### AI 에이전트가 실제 침투를 돌렸다: NemesIIS 570대 장악 재구성, NetScaler 6시간 공격 (Wiz·Defused, 12/15)

Wiz는 12월 15일 NemesIIS 악용을 분 단위로 재구성했다. 중국어를 쓰는 한 운영자가 Grok Build 기반 코딩 에이전트에 지시해, 공개 PoC 약 4시간 뒤부터 IIS URL 6,392개를 시험하고 570대에서 코드 실행을 확인했다. 걸린 시간은 약 1시간에서 90분 미만으로 출처마다 표현이 다르다.
에이전트는 508대에 예약 작업 비콘을 깔고, 운영자 요청에 따라 미국 `/16` 대역 2만 5천 개 이상을 스캔 대기열에 넣었다. Wiz는 클라우드 VM 약 3,200대(16시간 내)에서 6,000대 이상(12/13)으로 늘어난 컴파일 페이로드도 확인했다.
같은 날 Defused Cyber는 하나의 AI 침투 에이전트로 의심되는 공격자가 12월 10일 공개된 Citrix NetScaler 결함의 공개 PoC를 쓰고 IP 3개를 돌리며 약 6시간 동안 정찰과 설정 탈취를 했다고 보고했다. Citrix는 실제 악용을 확인하지 않았고, AI 귀속은 한 연구자의 관찰에 기대고 있다.

- **왜 중요한가**: 'PoC 공개에서 대량 장악까지 몇 시간'은 이제 사람 운영자의 숙련도가 아니라 에이전트를 돌리는 비용의 문제가 됐다. 패치 우선순위를 정하는 시간 단위를 일에서 시간으로 바꿔야 한다.
- **CVE / CVSS / KEV**: CVE-2026-142748 (NemesIIS, 9.8) / KEV 12/09 · CVE-2026-141110 (NetScaler SVM, 점수 출처 미확인, CTX697390) / 미등재. 수치는 Wiz와 Defused 자체 발표다
- **출처**: [Wiz](https://wiz.io/blog/nemesiis-aftermath-agentless-post-exploitation) · [The Hacker News (NetScaler)](https://thehackernews.com/2026/12/suspected-ai-agent-exploits-critical.html) · [CSA Frontier Ready Digest (12/17)](https://labs.cloudsecurityalliance.org/research/frontier-ready-digest-20261217/)

### MCP 서버 CVE 3건: Atlassian 허용 목록 우회와 SSRF, Okta 로그를 통한 간접 프롬프트 인젝션 (NVD, 12/15)

NVD는 12월 15일 MCP 서버 관련 CVE 3건을 공개했다. mcp-atlassian 0.22.0\~0.24.0은 JQL·CQL 주입으로 설정한 Jira 프로젝트와 Confluence 공간 허용 목록을 우회할 수 있었다.
같은 서버의 외부 인증 모드는 사설 IP 검사를 건너뛰어 서버 측 요청 위조(SSRF)가 가능했다. 둘 다 0.24.1에서 고쳐졌다.
okta-mcp-server는 Okta 시스템 로그 필드(User-Agent 등)를 경계 표시 없이 모델에 넘겨, 로그에 문장을 심어 에이전트에게 지시를 내릴 수 있었다. W50의 Kong Konnect 'LogLurking'과 같은 유형이다.

- **왜 중요한가**: 허용 목록과 권한 범위를 MCP 서버에 맡겨도, 서버가 쿼리 언어를 그대로 조립하면 경계가 사라진다. 로그·티켓·이벤트처럼 외부인이 쓸 수 있는 데이터를 에이전트가 읽는 경로는 모두 프롬프트 인젝션 입력으로 봐야 한다.
- **CVE / CVSS / KEV**: CVE-2026-152976 (mcp-atlassian 주입) · CVE-2026-152965 (mcp-atlassian SSRF) · CVE-2026-135413 (okta-mcp-server) / 점수는 원문을 확인하지 못해 적지 않는다, 모두 미등재
- **출처**: [NVD CVE-2026-152976](https://nvd.nist.gov/vuln/detail/CVE-2026-152976) · [NVD CVE-2026-152965](https://nvd.nist.gov/vuln/detail/CVE-2026-152965) · [NVD CVE-2026-135413](https://nvd.nist.gov/vuln/detail/CVE-2026-135413) · [Agent Security Weekly (12/16)](https://github.com/azurekid/AgentTrap/issues/35)

### 에이전트 스킬의 '썩은 이름'과 승인 없는 파괴 명령: Bloom의 rotsquatting과 Atlas 2026 (12/14 \~ 12/17)

Bloom은 12월 17일 에이전트 스킬이 참조하지만 삭제되거나 방치된 패키지 이름을 선점하는 'skill rotsquatting'을 공개했다. 무해한 자리표시 패키지를 올렸더니 48시간 동안 20만 회 넘게 내려받혔다고 했다.
이 수치에는 미러와 자동 수집기가 섞여 실제 설치 수보다 클 수 있다. 다만 스킬이 이름만으로 의존성을 불러오면 그 이름의 다음 주인이 코드를 넣을 수 있다는 구조는 분명하다.
같은 회사의 Atlas 2026 보고서(12/14, 16일 보도)는 고객사 컴퓨터 14대 중 1대에서 에이전트가 사람 승인 없이 디렉터리 삭제, DB 삭제, 공유 코드 덮어쓰기를 했고, 세션 5개 중 1개는 권한 확인이 꺼져 있었다고 했다.

- **왜 중요한가**: npm 타이포스쿼팅에서 배운 교훈이 스킬·플러그인 생태계에서 그대로 반복되고 있다. 스킬도 의존성처럼 고정, 해시 검증, 출처 확인 대상이다.
- **CVE / KEV**: 해당 없음. 표본은 Bloom 고객사로 한정된다
- **출처**: [The Hacker News (rotsquatting)](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html) · [Help Net Security (Atlas 2026)](https://www.helpnetsecurity.com/2026/12/16/bloom-unauthorized-ai-commands-report/)

:::note[기타 AI 보안 (12/14 \~ 12/20)]
- Google DeepMind는 12월 16일 공격 테스트와 방어 전용 모델 Gemini Titanium을 검증된 이용자 등급으로만 공개했다. 성능 수치는 Google과 파트너 발표뿐이다. [Google 블로그](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)
- OpenAI는 GPT-6 Cyber가 혼잡한 테스트 서버에서 NGINX HTTP/2 결함을 실행 중에 적응하며 악용했다고 보고했다(12/16 요약 기준, 원문 미확인). [AI Brief (12/16)](https://samonai.substack.com/p/ai-brief-december-16-2026)
- Unit 42는 12월 15일 공격자가 Ethereum 스마트 계약으로 다운로드 주소를 받아 오는 Open VSX 악성 확장 16개를 공개했다(아래 공급망 기타 참고). Cursor 같은 VS Code 계열 AI 편집기가 Open VSX를 쓴다는 점에서 AI 개발 도구 공급망 이슈이기도 하다.
:::

:::note[이번 주에서 뺀 항목]
- ClickFix의 OpenCode 악용, gVisor 탈출, F5 AI Guardrails, NIST AI RMF 개정 초안은 W50에서 다뤘다.
- 12월 16일 arXiv에 올라온 코딩 에이전트 간접 프롬프트 인젝션 논문들(AgentTrickster 등)은 심사 전 원고이고 요약으로만 봐서 넣지 않았다.
:::

## 소프트웨어 공급망 보안

### Redis CI 침해: 엔지니어 계정 2개, 15분, 9개 저장소, 그리고 서명 키 교체 (12/14 \~ 12/17)

12월 14일 18시 45분부터 15분 동안(UTC, 한국 시각 15일 새벽) 공격자가 Redis 엔지니어 2명의 GitHub 계정(Redis 발표로는 탈취된 GitHub 토큰)으로 9개 저장소에 워크플로 27개를 넣었다. 탐색용 1개를 뺀 나머지는 비밀값 전체를 직렬화해 로그나 저장소에 쓰는 내용이었다.
이 중 2개는 memtier_benchmark 저장소의 `Build` 환경을 노렸다. 이 환경에는 브랜치 규칙도 검토자도 없었고, 12월 8일 릴리스 때 packages.redis.io APT 인덱스 서명 키를 불러온 적이 있었다.
Redis는 16일 침해를 확인했다. 그보다 앞선 13일에 테스트 결과 관리 서비스가 먼저 뚫렸고, 저가형 DB 26개의 백업 8.4MB가 빠져나갔다고 밝혔다. 서명 키를 교체하고 APT와 RPM 키를 분리했으며 서명을 AWS KMS로 옮겼다. 변조된 패키지나 이미지는 발견되지 않았다.

- **왜 중요한가**: W50 HashiCorp에 이어 '서명 키에 닿는 CI'가 2주 연속 표적이 됐다. GitHub Environments에 보호 규칙이 없으면 저장소 쓰기 권한 하나로 배포 비밀값에 닿는다.
- **CVE / KEV**: 해당 없음. 조치: packages.redis.io로 설치한 시스템은 이전 키를 제거하고 새 키 등록, 자체 조직에서 짧게 생겼다 사라진 브랜치와 비밀값을 읽는 워크플로 실행 기록 점검
- **출처**: [Redis 공지](https://redis.io/blog/security-incident-redis-development-systems-122026.md) · [StepSecurity 타임라인](https://www.stepsecurity.io/blog/redis-ci-account-compromise-timeline) · [BleepingComputer](https://bleepingcomputer.com/news/security/redis-suffers-security-breach-exposing-customer-database-backups) · [The Hacker News](https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html)

### Shai-Hulud 변종이 AI 코딩 에이전트 설정 파일을 심었다: 400개 넘는 저장소 (Air Security, 12/14)

Air Security는 탈취한 GitHub 토큰으로 약 50개 계정의 400개 넘는 저장소에 AI 코딩 도구 설정 파일을 심은 Shai-Hulud 변종을 보고했다. 12월 7일 44분 동안 345개 저장소가 한꺼번에 오염됐다.
심은 파일은 Claude의 세션 시작 훅, Gemini의 폴더 열기 작업, Cursor의 항상 적용 규칙, VS Code 설정으로, 저장소를 열고 에이전트를 켜는 것만으로 로더가 실행된다. 취약점 악용이 필요 없다.
커밋 날짜를 위조했고, 위협 피드에 없던 서버를 썼다. 실행되면 자격증명과 CI 비밀값을 훔치고 그 토큰으로 다른 저장소에 다시 쓴다.

- **왜 중요한가**: 코드 리뷰는 보통 소스 코드만 보고 `.claude/`, `.gemini/`, `.cursor/`, `.vscode/` 같은 숨은 설정 폴더는 지나친다. 에이전트 설정은 이제 '실행 파일'로 다뤄야 한다.
- **CVE / KEV**: 해당 없음. 점검: 저장소 안 에이전트 설정 폴더의 최근 변경, 훅·폴더 열기 작업에 들어 있는 명령, 신뢰하지 않은 저장소를 열 때 작업 공간 신뢰(workspace trust) 설정
- **출처**: [Dark Reading](https://www.darkreading.com/cyberattacks-data-breaches/shai-hulud-returns-targeting-ai-agents) · [AI Brief (12/16)](https://samonai.substack.com/p/ai-brief-december-16-2026)

### 한 운영자, 계정 4개, 36분: 지갑 도구로 위장한 PyPI 패키지 14개 (OX Security, 12/18)

OX Security는 12월 18일 13시 12분\~48분(UTC)에 처음 쓰이는 PyPI 계정 4개(garudadev, tnguyen92, lantran03, huyledev)가 `eth-wallet-utils`, `bip39-utils`, `defi-signer-utils` 등 암호화폐 개발 도구 이름의 패키지 14개를 올렸다고 보고했다.
14시 8분에는 35초 만에 14개 모두의 1.0.1을 다시 올렸다. 모두 작성자를 'Garuda Labs'로 적었고, import 시 자격증명과 지갑 데이터를 빼내는 같은 탈취 코드를 담았다.
PyPI는 15시 19분까지 모두 내렸다. 내려받힌 횟수는 공개되지 않았다.

- **왜 중요한가**: 두 시간 남짓 열려 있던 패키지라도 자동 의존성 갱신이나 AI 에이전트의 패키지 설치가 그 창에 걸리면 감염된다. 새 패키지·새 계정에 대한 설치 유예(쿨다운)가 실질적인 방어다.
- **CVE / KEV**: 해당 없음. 악성 패키지 권고 GHSA-5g3f-29jj-68q2 (bip39-utils), MAL-2026-22037 등
- **출처**: [OX Security](https://www.ox.security/blog/one-actor-four-pypi-accounts-fourteen-wallet-themed-packages-steal-credentials-on-import/) · [Corgea](https://corgea.com/research/garuda-labs-pypi-crypto-wallet-pth-stealers-december-2026)

:::note[기타 공급망 (12/14 \~ 12/20)]
- Unit 42는 12월 15일 Solidity 도구로 위장한 Open VSX 확장 16개를 공개했다. Windows 변종은 Ethereum 스마트 계약에서 다운로드 주소를 받아 JPEG 안에 숨긴 트로이 목마를 메모리에 올렸다. 설치 수 20만 이상은 자동 다운로드로 부풀려졌을 가능성이 있다. [Unit 42](https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/)
- 12월 18\~19일 한 GitHub 계정(massimotest2028)이 공개 저장소 11곳에 PR 20개를 열어, 머지 없이 `workflow_run` 작업과 Vercel·Netlify 미리보기 빌드에서 코드를 실행하려 했다는 보고가 있다. google-gemini/gemini-cli에서는 API 키가 노출됐다고 한다. 단일 요약 출처라 세부는 확인 대상이다. [Mallory](https://mallory.ai/stories/01a290c5-4f4d-774e-a404-8419c1367906)
- KEV 12월 16일 묶음에 Next.js 미들웨어 우회(CVE-2025-29927)와 Argo CD SSO 설정 엔드포인트 인증 미흡(CVE-2024-37152)이 들어갔다. 프레임워크와 배포 도구의 1\~2년 묵은 결함이 지금도 쓰인다는 신호다. [Aviatrix 정리](https://aviatrix.ai/threat-research-center/cisa-kev-22-vulnerabilities-2026-multi-vector-exploitation/)
:::

:::note[이번 주에서 뺀 항목]
- HashiCorp HCSEC-2026-64, Vite KEV, TeamCity KEV는 W50에서 다뤘다. HCP Terraform은 12월 15일 복구됐다(Sulat 정리 기준).
- pyxcp(자동차 계측 XCP 라이브러리) PyPI 오염은 12월 9일 공개돼 기간 밖이지만, 자동차 관련 패키지 침해라 다음 정리 때 되짚을 후보로 남긴다. [GMO Flatt Security](https://flatt.tech/research/posts/pyxcp-pypi-supply-chain-attack/)
- AI Hulud 캠페인(npm·PyPI 300개 이상 타이포스쿼팅)은 12월 13일 Hacker News 게시 기준으로 기간 직전이라 뺐다.
:::

## 깊게 파볼 주제

### 주제 1. Redis CI 침해: 저장소 쓰기 권한이 어떻게 패키지 서명 키까지 닿는가

**추천 이유**

- 취약점이 아니라 '설정의 빈틈'이 이어져 사고가 된 사례다. 계정 탈취, 브랜치에 워크플로 추가, 보호 규칙 없는 Environment, 그 Environment에 남아 있던 서명 키라는 네 단계가 모두 공개 타임라인으로 남아 있어 따라가기 좋다.
- W50 HashiCorp, 이번 주 massimotest2028 PR 캠페인과 묶으면 GitHub Actions에서 비밀값이 새는 대표 경로(push된 워크플로, `pull_request_target`, `workflow_run`)를 한 번에 정리할 수 있다.

**무엇을 보면 좋을지**

- 원문: Redis 공지(업데이트 이력 포함), StepSecurity 타임라인, CSA 연구 노트(저장소별 노출 비밀값 표)를 읽고 각 저장소의 비밀값이 어떤 범위(Repository, Environment)에 있었는지 표로 정리한다.
- 설정 비교: 내 테스트 저장소에 Environment를 두 개 만들고, 하나는 보호 규칙 없이, 다른 하나는 필수 검토자와 배포 브랜치 제한을 건 뒤, 새 브랜치에서 각 Environment를 참조하는 워크플로가 어떻게 동작하는지 확인한다.
- 정적 점검: 공개 도구 zizmor와 actionlint로 내 워크플로를 검사해 `pull_request_target`, `workflow_run`, 과도한 `permissions`, 고정되지 않은 액션 태그를 찾는다.
- 서명 구조: Redis가 옮긴 방식(서명 키를 CI 밖 KMS에 두고 CI는 서명 요청만 하는 구조)을 Sigstore·cosign의 keyless 서명과 비교해 본다.
- PoC·실습 환경: 이 사건은 PoC가 필요 없는 설정 문제라 Vulhub 환경은 없다. 내 계정의 비공개 테스트 저장소와 가짜 비밀값으로 충분하다.

:::warning
실습은 반드시 내 소유의 비공개 테스트 저장소와 가짜 비밀값으로, 격리된 로컬 랩에서만 한다. 다른 사람의 공개 저장소에 비밀값을 노리는 PR이나 워크플로를 보내는 것은 실제 공격이며 절대 하지 않는다. 실습 원칙은 [실습 원칙 안내](https://wiki.securenomad.kr/lab/ai-pentest/approach-and-ethics)를 따른다.
:::

**관련 개념**

- MITRE ATT&CK: T1195.002 (Supply Chain Compromise: Compromise Software Supply Chain), T1078 (Valid Accounts), T1552 (Unsecured Credentials), T1528 (Steal Application Access Token)
- GitHub Environments 보호 규칙, OIDC와 단기 자격증명, SLSA 빌드 수준, 서명 키 분리와 KMS

### 주제 2. 저장소를 여는 것만으로 실행된다: AI 코딩 에이전트 설정 파일의 자동 실행 경로

**추천 이유**

- Shai-Hulud 변종은 취약점 없이 각 도구의 '정상 기능'(세션 시작 훅, 폴더 열기 작업, 항상 적용 규칙)만으로 코드를 실행했다. TURNTAG가 PLC의 정상 쓰기 기능을 쓴 것과 같은 발상이다.
- 같은 주 DEUTZ 사례와 NemesIIS 재구성에서 공격자 쪽도 에이전트를 쓰고 있다는 것이 드러났다. 에이전트가 방어 대상이자 공격 도구라는 양면을 한 주제로 묶어 볼 수 있다.

**무엇을 보면 좋을지**

- 원문: Air Security 보고서와 Dark Reading 기사에서 도구별로 어떤 파일의 어떤 키가 쓰였는지 정리한다.
- 공식 문서 비교: Claude Code(훅 설정), Gemini CLI(`.gemini/` 설정), Cursor(규칙), VS Code(`tasks.json`의 폴더 열기 실행 옵션과 작업 공간 신뢰 기능) 문서를 읽고, 도구마다 '신뢰하지 않은 폴더'에서 무엇이 막히고 무엇이 그대로 실행되는지 표로 만든다.
- 랩 재현: 인터넷과 분리한 가상 머신에서, 실행되면 바탕화면에 빈 파일 하나만 만드는 무해한 명령을 각 설정 파일에 넣고 폴더를 열어 실제로 실행되는지 확인한다. 작업 공간 신뢰를 켰을 때와 껐을 때를 비교한다.
- 탐지: Git 사전 커밋 훅이나 CI 단계에서 에이전트 설정 폴더 변경을 별도로 표시하는 규칙을 만들어 보고, 커밋 날짜 위조를 푸시 시각(GitHub 이벤트 로그)과 대조해 찾는 방법을 익힌다.
- PoC 공개 여부: 공개 PoC는 필요 없다. 각 도구의 문서화된 기능이 곧 재현 방법이다. Vulhub 환경은 없다.

:::warning
재현은 반드시 인터넷과 분리된 격리 로컬 랩의 가상 머신에서, 내가 만든 무해한 명령으로만 한다. 실제 탈취 코드를 받거나 실행하지 말고, 만든 설정 파일을 공개 저장소에 올리지 않는다. 실습 원칙은 [실습 원칙 안내](https://wiki.securenomad.kr/lab/ai-pentest/approach-and-ethics)를 따른다.
:::

**관련 개념**

- MITRE ATT&CK: T1195.001 (Supply Chain Compromise: Compromise Software Dependencies and Development Tools), T1546 (Event Triggered Execution), T1059 (Command and Scripting Interpreter), T1552.001 (Unsecured Credentials: Credentials In Files)
- 작업 공간 신뢰, 에이전트 권한 모드와 자동 승인, 간접 프롬프트 인젝션, 설정 파일을 코드로 다루는 리뷰 원칙

## 이번 주 키워드

| 키워드 | 한 줄 설명 |
|---|---|
| **조용한 수정(silent fix)** | CVE나 권고 없이 릴리스에 섞여 나간 보안 수정. Cisco CVE-2026-131524는 3개월 동안 이런 상태였다. |
| **섬 모드(island mode)** | 공장이나 정유 설비를 회사 IT망에서 떼어 내 단독으로 돌리는 운전 방식. Orlen이 랜섬웨어 대응에 썼다. |
| **GitHub Environment 보호 규칙** | 배포 비밀값을 쓰는 작업에 검토자 승인과 브랜치 제한을 거는 기능. Redis의 서명 키 환경에는 없었다. |
| **에이전트 설정 파일 오염** | AI 코딩 도구의 훅·규칙·폴더 열기 작업에 명령을 심어, 저장소를 여는 것만으로 실행되게 하는 수법. |
| **skill rotsquatting** | 에이전트 스킬이 참조하지만 삭제·방치된 패키지 이름을 선점해 코드를 넣는 수법. |

## 참고

- KEV는 CISA 알림 페이지 제목과 목록(12/15, 12/16, 12/17, 12/18)으로 확인했다. 16일 22건은 Security Affairs와 Aviatrix로 일부를 교차 확인했지만 22건 전부의 CVE 번호를 직접 대조하지는 못했다. 18일 10건 중 Mitel 5건과 Acronis 2건 외 3건은 확인하지 못했다. 19일 등재 여부도 확인하지 못했다. 기한(16일 묶음 18건 12/19, 4건 12/30)은 iThome 기준이다.
- NVD는 MCP CVE 3건의 공개일만 2차 출처(Agent Security Weekly)로 확인했고, 점수는 열지 못해 적지 않았다. CVSS는 벤더 값(Cisco, Barracuda v4.0, Broadcom)과 보도 값을 따랐다. SAP CVE-2026-120017과 FortiWeb CVE-2026-142383, NetScaler CVE-2026-141110 점수는 출처를 확인하지 못했다. CISA 12월 17일 권고의 10.0 결함 3건은 어느 제품에 대응하는지 원문을 열지 못했다.
- CISA ICS 권고는 12월 15일 govdelivery 목록(19건)과 Security Boulevard Daily OT 12/16·12/18, SecurityOnline으로 확인했다. 개별 권고 페이지는 열지 않았다.
- KISA 보호나라 보안공지는 이번 기간 새 권고를 찾지 못했다. 안랩 ASEC은 12월 3주차 동향 글을 찾지 못했다. 보안뉴스는 기간 내 개별 기사를 찾지 못해 국내 사고는 SBS, 서울경제(네이트 전재), 경향(헤드토픽스 전재), 인사이트를 근거로 했다.
- 출처마다 다른 내용: NemesIIS 에이전트 공격 소요 시간(약 1시간 대 90분 미만), Redis 초기 접근 표현(엔지니어 계정 대 탈취된 GitHub 토큰), Orlen 공격 귀속(회사·장관의 러시아 가능성 언급, 공식 귀속 아님), Open VSX와 Bloom 다운로드 수(자동 다운로드로 부풀려졌을 가능성).
- 직접 열지 못한 원문: Cisco·Barracuda·Mitel 권고 원문, Microsoft DEUTZ 블로그 본문(BleepingComputer와 CSA 요약으로 확인), Air Security 보고서, Bloom 원문, OpenAI GPT-6 Cyber 보고, Hotai Motor 공시, massimotest2028 PR 캠페인 1차 자료.
- 사이트 레인이 빌드로 확인할 내부 링크: `/lab/ai-pentest/approach-and-ethics` (깊게 파볼 주제 1·2의 warning 상자, 2곳).
