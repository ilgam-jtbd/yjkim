# 채용 관점 실측 — after · 2026-12-11 21:15 UTC

측정 도구: `scripts/audit-hiring.mjs` · 뷰포트 390 / 768 / 1200 · 1화면 = 844px · 로컬 폰트 주입


## 1–2. 커밋 · 파일 구조

- **main commit**: 3dd1678 기본 URL을 구직 페이지에서 시니어 비즈니스 협업 제안 페이지로 바꿈
- **브랜치**: claude/senior-business-refocus
```
"\352\271\200\354\227\260\354\236\254_\354\235\264\353\240\245\354\204\234_2026.pdf"
"\352\271\200\354\227\260\354\236\254_\354\236\220\352\270\260\354\206\214\352\260\234\354\204\234_2026.pdf"
.claude/audit/hiring-v3-after.md
.claude/audit/hiring-v3-audit.md
.claude/audit/hiring-v3-before.md
.claude/audit/senior-202612-after.md
.claude/facts.json
.claude/settings.json
.claude/skills/portfolio-update/SKILL.md
.github/workflows/check-facts.yml
.github/workflows/daily-recruit-email.yml
.github/workflows/static.yml
.nojekyll
CLAUDE.md
case-velor-ai.html
cover-letter.html
images/profile.jpg
images/velor-ai-edu.jpg
images/velor-ai-tools.jpg
images/velor-bm.jpg
images/velor-business.jpg
images/velor-listings.jpg
images/velor-recruit.jpg
images/velor-tenders.jpg
index.html
momois.html
og-image.png
resume.html
scripts/audit-hiring.mjs
scripts/check-facts.mjs
scripts/fetch-fonts.sh
scripts/render.mjs
sitemap.xml
```

## 3–8. 문서 · 정본 · 검사기

- **index.html**: 53,999 B · 759 줄
- **resume.html**: 26,835 B · 361 줄
- **cover-letter.html**: 14,166 B · 176 줄
- **case-velor-ai.html**: 17,021 B · 227 줄
- **momois.html**: 16,821 B · 236 줄
- **.claude/facts.json**: 20,278 B · 430 줄
- **scripts/check-facts.mjs**: 7,858 B · 159 줄
- **facts.json**: docs 5 · career 7 · claims 28 · rules 17 · dated_terms 12

## 9–11 · 25–27. 뷰포트별 높이 · 가로 오버플로 · JS 오류 · alt 누락

| 문서 | 폭 | 총 높이 | 화면 수 | scrollWidth | 오버플로 요소 | JS 오류 | alt 누락 |
|---|---|---|---|---|---|---|---|
| index.html | 390 | 12,944 | 15.3 | 390 ✓ | — | 0 | 0 |
| index.html | 768 | 10,899 | 12.9 | 768 ✓ | — | 0 | 0 |
| index.html | 1200 | 8,872 | 10.5 | 1200 ✓ | — | 0 | 0 |
| resume.html | 390 | 4,862 | 5.8 | 390 ✓ | — | 0 | 0 |
| resume.html | 768 | 2,949 | 3.5 | 768 ✓ | — | 0 | 0 |
| resume.html | 1200 | 2,808 | 3.3 | 1200 ✓ | — | 0 | 0 |
| cover-letter.html | 390 | 3,296 | 3.9 | 390 ✓ | — | 0 | 0 |
| cover-letter.html | 768 | 2,132 | 2.5 | 768 ✓ | — | 0 | 0 |
| cover-letter.html | 1200 | 2,132 | 2.5 | 1200 ✓ | — | 0 | 0 |
| case-velor-ai.html | 390 | 5,759 | 6.8 | 390 ✓ | — | 0 | 0 |
| case-velor-ai.html | 768 | 4,817 | 5.7 | 768 ✓ | — | 0 | 0 |
| case-velor-ai.html | 1200 | 4,857 | 5.8 | 1200 ✓ | — | 0 | 0 |
| momois.html | 390 | 2,529 | 3.0 | 390 ✓ | — | 0 | 0 |
| momois.html | 768 | 1,966 | 2.3 | 768 ✓ | — | 0 | 0 |
| momois.html | 1200 | 1,669 | 2.0 | 1200 ✓ | — | 0 | 0 |

## 12–15. index 390px — 섹션별 · 사례별 높이, 사례 순서

총 높이 **12,944px = 15.3화면** (목표 ≤ 13,000px)

| 섹션 | 높이 | 화면 |
|---|---|---|
| top | 972 | 1.15 |
| solve | 1,084 | 1.28 |
| cases | 4,793 | 5.68 |
| advisory | 1,021 | 1.21 |
| how | 565 | 0.67 |
| plan | 1,927 | 2.28 |
| ip | 243 | 0.29 |
| career | 984 | 1.17 |
| press | 399 | 0.47 |
| contact | 753 | 0.89 |
| footer | 142 | 0.17 |

| 사례 | 제목 | 높이 | 화면 | 이미지 |
|---|---|---|---|---|
| 01 | 애즈유 (환인제약 자회사) — 중장년 고객의 자사몰을 다시 짜 회원 +8 | 1,061 | 1.26 | 0 |
| 02 | 웍스메이트 · VELOR — 공급자 신뢰부터 세워 거래액 250억, 같은 | 1,579 | 1.87 | 2 |
| 03 | Smart Wisdom — 결제·물류가 갖춰지지 않은 시장에서 연 매출  | 658 | 0.78 | 0 |
| 04 | 어바웃피싱 — 체류 트래픽을 거래로 잇는 퍼널로 MAU 4.3만 → 11 | 1,093 | 1.30 | 0 |
| A1 | 시놀 — 시니어 라이프(5060 모임 · 만남 · 여행) 비즈니스 자문 | 387 | 0.46 | 0 |
| A2 | 대웅제약 — 시니어 레지던스 관련 자문 | 365 | 0.43 | 0 |
- **사례 순서**: 01 애즈유 → 02 웍스메이트 → 03 Smart → 04 어바웃피싱 → A1 시놀 → A2 대웅제약

## 30. 390px 첫 3화면(0–2,532px)에 노출되는 정보

- 협업 · 사업개발 문의
- 시니어 비즈니스 · 커머스 · 매칭 사업개발
- 양면 시장을 설계하고손익과 Exit까지 책임진 사업 리더.
- 시니어 커머스와 전문인력 매칭 비즈니스를 만듭니다.
- 거래가 안 되는 시장에도 수요와 공급은 있습니다. 없는 것은 믿을 근거입니다. 저는 그 근거를 구조로 만듭니다.
- 김연재 YJ Kim · 시니어 D2C 커머스 · 건설 인력 매칭 · 인도네시아 이커머스 · 레저 플랫폼에서 사업과 손익을 총괄했고, 시니어 커뮤니티·레지던스 사업
- +827%시니어 D2C 회원매출 +187% · 월 매출 3배
- 13만 건누적 매칭거래액 250억 · 지분매각 Exit
- 11억 → 207억커머스 연 매출인도네시아 · 5개국 현지화
- 4.3만 → 11만MAU체류 트래픽 수익화
- 이력서 PDF (2쪽)
- 시니어 비즈니스 포트폴리오 PDF (5쪽)
- 시니어 비즈니스에서 풀어 온 문제 네 가지.
- 회사 이름이 아니라 반복해서 풀어 온 문제로 정리했습니다.
- 시니어 커머스 · 전환 설계
- 중장년 고객이 실제로 사는 상품을 큐레이션(MD)하고, 가입·구매 동선을 줄이고, 재고·물류(SCM)까지 함께 운영합니다.
- 공급자 신뢰 기반 매칭 구조
- 공급자 신뢰를 제도로 먼저 세워 거래가 쌓이는 양면 시장을 설계합니다. 수요를 모으는 일은 그다음입니다.
- 체류 트래픽의 수익화 전환
- 커뮤니티·콘텐츠에 머무는 트래픽을 실제 구매와 B2B 거래로 잇는 측정 체계와 퍼널을 만듭니다.
- 대기업 · 유통 · 기관 파트너십 구축
- 공공·대기업·유통 파트너십과 B2B·커머스 제휴 파이프라인을 만들고, 그룹 승인과 투자 협상까지 끌고 갑니다.
- 시니어 비즈니스로 이어지는 네 개의 사례.
- 각 사례는 문제 → 결정 → 결과 순서이고, 끝에 확인 가능한 근거와 90일 파일럿 적용 포인트를 한 쌍으로 붙였습니다.
- 애즈유 (환인제약 자회사) — 중장년 고객의 자사몰을 다시 짜 회원 +827%.
- 제품은 있는데 자사몰이 팔리지 않았습니다. 중장년 고객이 실제로 쓰는 화면과 상품 구성으로 다시 설계하고, 재고·물류를 자동화하고, B2B와 B2C 영업을 함께 

첫 3화면 체크 — 누구인가 ✓ · 포지션 ✗ · 해결할 문제 ✓ · 숫자 근거 ✓ · 연락 ✓ · **Sealo 노출 ✓ 없음**

## 16 · 19 · 20 · 리더십/자랑 표현 — 문서별 출현 횟수

| 문서 | "직접" | "파일럿" | 최상급 | 자랑성 표현 | "혼자" | Sealo/씰로 | 조직 인원(명) | 직보/보고 | 예산 |
|---|---|---|---|---|---|---|---|---|---|
| index.html | 2 | 14 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| resume.html | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| cover-letter.html | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| case-velor-ai.html | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| momois.html | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## 17–18. Sealo 노출 위치 · 이미지

- **images/sealo-proto.jpg**: 없음
- **images/sealo-offer.jpg**: 없음

## 21. PDF 페이지 수

- **김연재_이력서_2026.pdf**: 2 페이지 · 427 KB · URI 링크 8건 (한도 2)
- **김연재_자기소개서_2026.pdf**: 2 페이지 · 294 KB · URI 링크 2건

## 22–24. 링크 — 포트폴리오 · VELOR · 내부 링크/이미지 존재

- **index.html**: velor.kr 1개 · 포트폴리오 링크 1개 · 내부 참조 8개 · **깨진 내부 참조 0**
  - velor.kr: https://velor.kr
- **resume.html**: velor.kr 1개 · 포트폴리오 링크 2개 · 내부 참조 5개 · **깨진 내부 참조 0**
  - velor.kr: https://velor.kr/
- **cover-letter.html**: velor.kr 1개 · 포트폴리오 링크 2개 · 내부 참조 8개 · **깨진 내부 참조 0**
  - velor.kr: https://velor.kr
- **case-velor-ai.html**: velor.kr 5개 · 포트폴리오 링크 1개 · 내부 참조 11개 · **깨진 내부 참조 0**
  - velor.kr: https://velor.kr/ai · https://velor.kr/ai-claude · https://velor.kr/ai-chatgpt · https://velor.kr/ai-gemini-google · https://velor.kr/ai/tools
- **momois.html**: velor.kr 0개 · 포트폴리오 링크 1개 · 내부 참조 9개 · **깨진 내부 참조 0**

외부 링크(velor.kr·언론)는 이 실행 환경의 프록시가 차단해 HTTP 상태를 직접 확인할 수 없다. 09-02 기준값(velor.kr 8개 전부 200)을 참고값으로 둔다.

## 28. CI 상태 (main 최신 실행)

```
Daily Recruit Digest Email | completed | success | 9346cc6
Daily Recruit Digest Email | completed | success | 9346cc6
Daily Recruit Digest Email | completed | success | 9346cc6
Daily Recruit Digest Email | completed | success | 9346cc6
```

## 29. 정본 ↔ 문서 대조 (check-facts)

```
정본 대조 통과 — 문서 5종, 경력 7건, 수치 28건
```
