# yjkim — 김연재 시니어 비즈니스 포트폴리오 사이트

정적 사이트입니다. 빌드 없음, 프레임워크 없음, 손으로 쓴 HTML 3개. GitHub Pages 로 배포합니다.

| 경로 | 내용 |
| --- | --- |
| `index.html` | 포트폴리오 — 시니어 비즈니스 중점 (사례 4건, 390px ≤ 12화면). 링크드인에 걸린 기본 URL이라 외부 경영진·사업 파트너가 먼저 연다 |
| `resume.html` | 이력서 — **A4 2쪽 고정**, 상단 PORTFOLIO·VELOR 하이퍼링크. 경력 순서 애즈유 → 웍스메이트 → Smart Wisdom → 어바웃피싱 → VELOR |
| `cover-letter.html` · `momois.html` | 옛 자기소개서·모모는 페이지. 2026-12-12 부터 noindex 이동 안내 페이지(원문은 git 기록). sitemap 에 넣지 않고 어디서도 링크하지 않는다. `김연재_자기소개서_2026.pdf` 는 2026-12-12 은실장 지시로 저장소에서 삭제했다. 다시 만들거나 올리지 않는다 |
| `case-velor-ai.html` | VELOR 사례 상세 (index CASE 04 에서 링크) |
| `insights.html` · `insights/` | 인사이트(글 원문) 목록과 글. 상단 탭은 390px 폭 때문에 3개로 두고 인사이트는 하단 `.docnav` 에만 둔다. 첫 글 공개 전까지 목록은 noindex. 새 글은 `insights/_template.html`(배포 제외)을 복사해 쓰고, 공개(머지)는 은실장 확인 뒤 |
| `.claude/facts.json` | **사실의 정본** — 경력·수치·비공개 목록·디자인 토큰 |
| `scripts/check-facts.mjs` | 정본 ↔ 문서 대조 (의존성 없음) |
| `scripts/render.mjs` | 반응형 검증 + PDF 재생성 (puppeteer) |
| `scripts/audit-hiring.mjs` | 채용 관점 실측 30항목 → `.claude/audit/*.md` (수정 전·후 같은 잣대) |
| `scripts/fetch-fonts.sh` | 렌더용 로컬 폰트 캐시 — Chromium 이 CDN 폰트를 못 받는 환경 대응 |
| `harness/velor/` | VELOR 하네스 패키지 — 이 저장소에서는 보관용, 실행하지 않음 |

## 문서를 고칠 때

`.claude/skills/portfolio-update/SKILL.md` 를 따릅니다. 요약하면:

1. `.claude/facts.json` 을 먼저 고친다
2. 문서 3종에 반영한다
3. `node scripts/check-facts.mjs` — `✗` 가 있으면 커밋 금지
4. `bash scripts/fetch-fonts.sh` 후 `node scripts/render.mjs` — 오버플로 0 + PDF 재생성, 새 블록은 캡처를 눈으로 확인
5. PR → 머지 → Actions 배포 성공 확인

## 배포 범위와 공유 이미지

- 사이트에는 `.github/workflows/static.yml` 이 `_site` 에 모은 공개 파일만 올라갑니다(HTML 5개, sitemap, llms.txt, ga4.js, og-image, images/). 로컬 이력서 PDF 는 2026-12-28 부터 배포하지 않습니다(인쇄 검증용, 사이트 다운로드는 Drive 링크).
  `CLAUDE.md` · `.claude/` · `harness/` · `scripts/` 는 사이트 주소로 열리지 않습니다. 공개 파일을 새로 만들면 그 목록에 추가하십시오.
  저장소 자체는 공개이므로 GitHub 에서는 여전히 보입니다.
- `og-image.png` (링크 공유 미리보기)는 `scripts/make-og.py` 로 만듭니다. 상단 포지셔닝이나 대표 수치를 바꾸면 이 이미지도 다시 만드십시오.

## 문서 4종은 서로 오갈 수 있어야 합니다

`index` · `resume` · `case-velor-ai` 는 **상단 `.doctabs` 탭**(현재 문서는 `.on`)과
**하단 `.docnav` 이동 링크**로 연결돼 있습니다. 외부 경영진이 어느 페이지를 열어도 포트폴리오·경력 요약·VELOR 상세로
바로 넘어갈 수 있어야 하기 때문입니다. 페이지를 새로 만들면 두 곳 모두에 추가하고,
기존 4종의 `.docnav` 에도 새 페이지를 넣으십시오. 인쇄에서는 둘 다 `display:none` 입니다.

## 커밋

무엇을 바꿨는지가 아니라 **왜 바꿨는지**를 남깁니다. 제목 한 줄, 본문에 근거.
파일 목록은 diff 가 이미 말하므로 적지 않습니다.

## 절대 하지 않는 것

- Sealo · 모모는 · 자문 · 아키마켓을 index · resume 에 올리는 것 (모모는은 2026-12 부터 index·resume 비노출, momois.html 은 이동 안내 페이지). VELOR 는 사례 02와 이력서 '현재 프로젝트'로만, "실거래 3건 · 초기 검증 단계"로 쓰고 공고 수를 성과로 쓰지 않는다
- 이력서 PDF 를 2쪽 넘기는 것. 사이트 다운로드는 `facts.json` 의 `downloads`(Google Drive 공개 링크)만 쓴다 — 성적증명서(생년월일·학번 노출)와 Drive 폴더 링크는 걸지 않는다
- index 에 "직접"을 10회 넘게 쓰는 것 — 재직 사례는 총괄·주도·설계·조직을 통해 실행
- 조직 규모·보고 라인·예산을 추측해 채우는 것 — 정본 `scope` 에 값이 있을 때만 표시

- `.claude/facts.json` 의 `never_publish` 항목을 문서에 넣는 것 — 자문처 회사명, 제휴사 실명, 미공개 지표, 계약·보상 조건. 예외: `advisory` 의 시놀은 2026-12-28 부터 **자문 → 정규직 전환(부사장)** 으로 쓴다("내정" 금지, 최근 업무는 공개 가능 항목만, 내부 수치·협력사 실명·내부 도구명 금지). 대웅제약은 사이트 전체에서 삭제했다 — 다시 넣지 않는다
- 확인되지 않은 수치를 쓰는 것 — 캡처값은 `(캡처 시점)` 을 붙이고, 근거가 없으면 아예 쓰지 않는다
- 진행 중인 것을 완료처럼 쓰는 것
- 구직 프레이밍 — 상단 포지셔닝은 **시니어 비즈니스 · 커머스 · 플랫폼 매칭 | 신사업 파트너 · 사업총괄** 입니다 (2026-12 은실장 지시). "CSO · CBO 포지션을 찾고 있습니다" · "채용 문의" · "지분 중시" 같은 표현을 되살리지 않는다. 문의는 "협업 · 사업개발 문의"
- `facts.json` 의 `forbidden_terms`(협업 검토 대상 회사·브랜드·인명, 시놀·피클·모모는, 구버전 수치 25만·350억 등)를 index·resume 에 넣는 것 — check-facts 가 막는다. 협업 검토 대상 이름은 원문 대신 `forbidden_terms.hashed`(sha256·글자 수)로만 둔다 — 이 공개 저장소에 원문을 다시 쓰지 않는다
- 시크릿을 채팅·커밋·PR 본문에 적는 것 (`MAIL_USERNAME` / `MAIL_PASSWORD` 는 GitHub Settings 에서만)

## 환경 메모

- `ilgam-jtbd.github.io` 는 이 실행 환경의 프록시에서 **403** 이 납니다. 배포 확인은 Actions 결과로 합니다.
- `.github/workflows/daily-recruit-email.yml` (이름 「YJ 사이트 다이제스트」, 파일 이름은 기록 연속성 때문에 유지) 은 평일 11:00 KST (`cron: 0 2 * * 1-5`) 발송. 시크릿이 없으면 건너뜁니다.
- headless Chromium 은 프록시를 타지 못해 CDN 폰트(jsdelivr·Google Fonts)를 받지 못합니다. `scripts/fetch-fonts.sh` 로 로컬 캐시를 만든 뒤 렌더하십시오 — 없으면 PDF 가 대체 서체로 나갑니다.
