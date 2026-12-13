/* GA4 방문 통계 — 측정 ID 를 받으면 아래 MEASUREMENT_ID 한 값만 바꾼다 (2026-12-13).
 * 자리표시자(G-XXXXXXXXXX) 상태에서는 아무것도 불러오지 않는다 — 외부 요청 0.
 * UTM 링크(utm_source·utm_medium·utm_campaign·utm_content·utm_id)는 GA4 가 자동으로 읽는다.
 * 방문 통계 안내(data-ga-note)는 측정이 켜질 때만 보인다 — 측정하지 않는 동안 '집계합니다' 문구를 노출하지 않기 위해서다.
 * 2026-12-13 은실장 지시로 측정을 켰다: YJ 전용 GA 계정 「YJ」 · 속성 「YJ 포트폴리오 (yjkim)」 · 측정 ID G-6RY71ZKGYV (VELOR·모모는 속성과 분리). */
(function () {
  var MEASUREMENT_ID = 'G-6RY71ZKGYV';
  if (MEASUREMENT_ID === 'G-XXXXXXXXXX' || !/^G-[A-Z0-9]{4,}$/.test(MEASUREMENT_ID)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
  document.head.appendChild(s);
  var notes = document.querySelectorAll('[data-ga-note]');
  for (var i = 0; i < notes.length; i++) notes[i].hidden = false;
})();
