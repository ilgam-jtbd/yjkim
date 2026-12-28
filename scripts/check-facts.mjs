#!/usr/bin/env node
// 정본(.claude/facts.json)과 사이트 문서를 대조한다.
// 의존성 없음 — node scripts/check-facts.mjs
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const F = JSON.parse(readFileSync(join(ROOT, '.claude/facts.json'), 'utf8'));

const fail = [];
const warn = [];

const docs = Object.fromEntries(
  F.docs.map((d) => [d, readFileSync(join(ROOT, d), 'utf8')])
);
const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ');
const bodies = Object.fromEntries(Object.entries(docs).map(([k, v]) => [k, text(v)]));

// 1) 정본에 없는 연월이 문서에 등장하는가 (날짜 드리프트)
const known = new Set();
for (const c of F.career) for (const d of [c.from, c.to]) if (/^\d{4}\.\d{2}$/.test(d)) known.add(d);
for (const pr of F.press || []) if (pr.date) known.add(pr.date); // 언론 보도 일자도 정본
// 이력서는 학력·수상 등 정본 밖 연월을 담으므로 index만 엄격 검사
for (const d of ['index.html']) {
  for (const m of new Set(bodies[d].match(/\b20\d{2}\.\d{2}\b/g) || [])) {
    if (!known.has(m)) fail.push(`${d}: 정본에 없는 연월 "${m}" — .claude/facts.json 의 career 를 먼저 고치십시오`);
  }
}

// 2) 정본 경력 기간이 각 문서에서 일관된가 (기간을 전부 적는 문서에만 적용)
for (const c of F.career.filter((x) => /^\d{4}\.\d{2}$/.test(x.from))) {
  for (const d of F.strict_dates) {
    if (!bodies[d].includes(c.org.replace(/\s*\(.*\)$/, '').replace('㈜', ''))) continue;
    if (!bodies[d].includes(c.from)) {
      warn.push(`${d}: "${c.org}" 언급되나 시작 시점 ${c.from} 표기 없음`);
    }
  }
}

// 3) 같은 지표가 문서마다 다른 값으로 쓰였는가
for (const { k, v } of F.claims) {
  const seen = F.docs.filter((d) => bodies[d].includes(v));
  if (seen.length === 0) warn.push(`정본 수치 "${k} = ${v}" 가 어느 문서에도 없음 — 정본에서 지우거나 문서에 반영하십시오`);
}

// 4) 비공개 항목이 새어 나갔는가 (자문처 익명 유지)
//    예외: facts.advisory 의 회사(시놀)는 index·resume 에서만 공개한다. converted(자문 → 정규직 전환) 항목은 직함 검사를 건너뛴다 (2026-12-28).
for (const d of F.docs) {
  const allowAdv = ['index.html', 'resume.html'].includes(d);
  if (/SINOR|대웅개발|케어허브/i.test(bodies[d]) || (!allowAdv && /시놀/.test(bodies[d]))) {
    fail.push(`${d}: 비공개 대상(자문처·제휴사 실명)이 노출되었습니다`);
  }
  if (allowAdv) {
    for (const { org, converted } of F.advisory || []) {
      if (converted) continue;
      // 자문처 이름 앞뒤 40자 안에 재직으로 읽히는 직함이 붙으면 실패
      const re = new RegExp(`[^]{0,40}${org}[^]{0,40}`, 'g');
      for (const m of bodies[d].match(re) || []) {
        if (/부사장|CSO|출근|재직 중|현재|대표이사/.test(m.replace(/재직 아님/g, '')))
          fail.push(`${d}: 자문처 "${org}" 가 재직·현직으로 읽힙니다 — 자문으로만 표기하십시오 (…${m.trim().slice(0, 60)}…)`);
      }
    }
  }
}

// 5) 디자인 토큰 — 금지된 빨강 계열
for (const d of F.docs) {
  const reds = docs[d].match(/#D71921/gi);
  if (reds) fail.push(`${d}: 금지 색상 #D71921 사용 ${reds.length}회`);
}

// 6) 내려받기 링크가 정본(downloads)의 Drive 공개 링크를 가리키는가
//    로컬 PDF 는 인쇄 검증용으로만 남기고 사이트에서 걸지 않는다 (2026-12).
{
  const D = F.downloads || {};
  for (const d of ['index.html', 'resume.html']) {
    // index 는 포트폴리오 PDF, resume 는 이력서 PDF 를 건다 (2026-12-12 은실장 지시 — index 에 이력서 PDF 버튼을 두지 않는다)
    if (d === 'resume.html' && D.resume && !docs[d].includes(D.resume)) fail.push(`${d}: 이력서 내려받기가 정본 Drive 링크(downloads.resume)를 가리키지 않습니다`);
    if (d === 'index.html' && D.portfolio && !docs[d].includes(D.portfolio)) fail.push(`${d}: 포트폴리오 내려받기가 정본 Drive 링크(downloads.portfolio)를 가리키지 않습니다`);
    if (/19ypa-ASIeD5kxV_J2--2vubUOybLctIL|1uwp3MtjCbuPR-3ELRzBrX1ODXNszrivN|1p3s17mdjBkudn5uHaQfJw4yR5nQcnG29/.test(docs[d]))
      fail.push(`${d}: 웹과 내용이 다른 Drive 원본 PDF(이력서·포트폴리오·자기소개서 구 링크)를 겁니다 — downloads 의 새 파일만 거십시오`);
    for (const [k, pdf] of Object.entries(F.pdfs).filter(([key]) => key.endsWith('.html'))) {
      if (docs[d].includes(`href="${pdf}"`)) fail.push(`${d}: 로컬 PDF "${pdf}" 를 링크합니다 — downloads 의 Drive 링크로 바꾸십시오`);
    }
    if (/1YH9tDMu5cgvpHQH67Y6ulBz5V0I9A0W8|1hCIxCLurJ6MTHKv9lx79nwPS6j18Q9dV/.test(docs[d]))
      fail.push(`${d}: 성적증명서 또는 Drive 폴더 링크 — 생년월일·학번이 보이는 문서라 걸지 않습니다`);
  }
}

// 6a) 금지어 — 협업 검토 대상 회사·브랜드·인명, 비노출 브랜드, 구버전 수치, 구직 프레이밍
{
  const FT = F.forbidden_terms;
  // 문서 3종 밖의 공개 파일(llms.txt 등)도 금지어 대조 대상이다 (2026-12-13)
  const extra = {};
  if (FT) for (const d of FT.files) if (!(d in docs)) {
    try { extra[d] = readFileSync(join(ROOT, d), 'utf8'); } catch { fail.push(`${d}: forbidden_terms.files 에 있지만 파일이 없습니다`); }
  }
  const src = (d) => docs[d] ?? extra[d] ?? '';
  if (FT) for (const d of FT.files) {
    const raw = src(d);
    for (const t of FT.terms) {
      const n = raw.split(t).length - 1;
      if (n) fail.push(`${d}: 금지어 "${t}" ${n}회`);
    }
  }
  // 협업 검토 대상 이름은 해시로만 보관한다 (2026-12-13) — 문서 3종 전체를 글자 수별로 훑어 대조
  if (FT && FT.hashed) {
    const byLen = new Map();
    for (const { len, sha256 } of FT.hashed) {
      if (!byLen.has(len)) byLen.set(len, new Set());
      byLen.get(len).add(sha256);
    }
    for (const d of [...new Set([...F.docs, ...FT.files])]) {
      const raw = src(d);
      const hits = new Map();
      for (const [len, set] of byLen) {
        for (let i = 0; i + len <= raw.length; i++) {
          const h = createHash('sha256').update(raw.slice(i, i + len)).digest('hex');
          if (set.has(h)) hits.set(h, (hits.get(h) || 0) + 1);
        }
      }
      for (const [h, n] of hits) fail.push(`${d}: 해시 금지어(${h.slice(0, 8)}…) ${n}회 — 협업 검토 대상 이름이 들어 있습니다`);
    }
  }
}

// 6b) 낡은 용어가 다시 들어왔는가
for (const [term, alt] of Object.entries(F.dated_terms || {})) {
  if (term.startsWith('_')) continue;
  for (const d of F.docs) {
    if (bodies[d].includes(term)) fail.push(`${d}: 낡은 용어 "${term}" — 대신 ${alt}`);
  }
}

// 7) 상단 포지셔닝(타이틀·메타·h1)이 Founder 프레이밍으로 새지 않았는가
// 과거 직함으로서의 Founder 표기는 사실이므로 통과시킨다 — 대상은 '지금 무엇으로 지원하는가'뿐이다.
for (const d of F.docs) {
  const top = [
    ...(docs[d].match(/<title>[\s\S]*?<\/title>/gi) || []),
    ...(docs[d].match(/<meta[^>]+(?:description|og:title|og:description)[^>]*>/gi) || []),
    ...(docs[d].match(/<h1[\s\S]*?<\/h1>/gi) || []),
  ].join(' ');
  if (/Founder|파운더/i.test(top)) warn.push(`${d}: 상단 포지셔닝에 Founder 프레이밍 — 상단 포지셔닝은 ${F.person.target}`);
}

// 8) '직접' 과다 — 임원 채용에서 "내가 다 했다"로 읽힌다 (지시서 V3 §16)
{
  const max = F.limits?.jikjeop_index_max ?? 10;
  const n = (bodies['index.html'].match(/직접/g) || []).length;
  if (n > max) fail.push(`index.html: "직접" ${n}회 — 상한 ${max}회. 총괄·주도·설계·조직을 통해 실행으로 바꾸십시오`);
}

// 9) 이력서 PDF 페이지 수 — A4 2쪽을 넘기면 제출물이 아니다 (지시서 V3 §22·§26)
{
  const max = F.pdfs?.resume_pages_max;
  const pdf = F.pdfs?.['resume.html'];
  if (max && pdf) {
    const p = join(ROOT, pdf);
    try {
      const buf = readFileSync(p, 'latin1');
      const pages = (buf.match(/\/Type\s*\/Page(?!s)/g) || []).length;
      const uris = (buf.match(/\/URI\s*\(/g) || []).length;
      if (pages > max) fail.push(`${pdf}: ${pages}쪽 — 한도 ${max}쪽. 이력서는 A4 2쪽이어야 합니다`);
      if (uris < 2) fail.push(`${pdf}: 클릭 가능한 링크 ${uris}건 — PORTFOLIO·VELOR 두 링크가 하이퍼링크로 살아 있어야 합니다`);
    } catch { warn.push(`${pdf}: 파일이 없어 페이지 수를 검사하지 못했습니다`); }
  }
}

// 10) Sealo 는 사례 카드가 아니라 타임라인 1행만 (지시서 V3 §12)
{
  const h = docs['index.html'];
  if (/<article class="case"[\s\S]*?(Sealo|씰로)[\s\S]*?<\/article>/.test(h) && /<h3>[^<]*(Sealo|씰로)/.test(h))
    fail.push('index.html: Sealo 가 사례 카드로 노출됨 — 타임라인 1행만 허용');
  if (/sealo-offer\.jpg/.test(h)) fail.push('index.html: 고객 모집용 이미지(sealo-offer) 노출');
  const top = (h.match(/<header[\s\S]*?<\/header>/) || [''])[0];
  if (/Sealo|씰로/.test(top)) fail.push('index.html: 첫 화면(hero)에 Sealo 노출');
}

// 11) 옛 페이지(자기소개서·모모는)는 noindex 이동 안내만 두고 sitemap 에 올리지 않는다 (2026-12-12)
{
  let sm = '';
  try { sm = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8'); } catch { warn.push('sitemap.xml 없음'); }
  for (const d of F.legacy_pages || []) {
    let h = '';
    try { h = readFileSync(join(ROOT, d), 'utf8'); } catch { continue; }
    if (!/<meta name="robots" content="noindex/.test(h)) fail.push(`${d}: 옛 페이지에 noindex 가 없습니다 — 이동 안내 페이지로 두십시오`);
    if (/자기소개서|CSO|CBO|모모는|momois/.test(text(h))) fail.push(`${d}: 옛 페이지 본문이 남아 있습니다 — 이동 안내만 두십시오`);
    if (sm.includes(d)) fail.push(`sitemap.xml: 옛 페이지 ${d} 가 올라 있습니다`);
  }
  try { readFileSync(join(ROOT, '김연재_자기소개서_2026.pdf')); fail.push('김연재_자기소개서_2026.pdf: 2026-12-12 삭제한 옛 자기소개서 PDF 가 다시 들어왔습니다'); } catch {}
  for (const d of F.docs) for (const l of F.legacy_pages || []) {
    if (docs[d].includes(`href="${l}"`)) fail.push(`${d}: 옛 페이지 ${l} 를 링크합니다`);
  }
}

// 12) 사이트 배포는 공개 파일만 — 정본·금지어·감사 기록(.claude/, CLAUDE.md)이 사이트 주소로 열리면 안 된다 (2026-12-13)
{
  let wf = '';
  try { wf = readFileSync(join(ROOT, '.github/workflows/static.yml'), 'utf8'); } catch {}
  if (/path:\s*'\.'/.test(wf)) fail.push(".github/workflows/static.yml: 저장소 전체를 배포합니다 — _site 에 공개 파일만 모아 올리십시오");
  if (/cp[^\n]*(CLAUDE\.md|\.claude|harness|scripts)/.test(wf)) fail.push('.github/workflows/static.yml: 내부 파일을 _site 로 복사합니다');
}

const out = (label, arr) => arr.forEach((m) => console.log(`${label} ${m}`));
out('✗', fail);
out('!', warn);
console.log(
  fail.length === 0
    ? `\n정본 대조 통과 — 문서 ${F.docs.length}종, 경력 ${F.career.length}건, 수치 ${F.claims.length}건${warn.length ? ` (경고 ${warn.length}건)` : ''}`
    : `\n실패 ${fail.length}건 · 경고 ${warn.length}건`
);
process.exit(fail.length ? 1 : 0);
