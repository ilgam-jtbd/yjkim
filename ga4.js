/* GA4 방문 통계 — 측정 ID 를 받으면 아래 MEASUREMENT_ID 한 값만 바꾼다 (2026-12-13).
 * 자리표시자(G-XXXXXXXXXX) 상태에서는 아무것도 불러오지 않는다 — 외부 요청 0.
 * UTM 링크(utm_source·utm_medium·utm_campaign·utm_content·utm_id)는 GA4 가 자동으로 읽는다.
 * 안내 문구: index.html#privacy */
(function () {
  var MEASUREMENT_ID = 'G-XXXXXXXXXX';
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
})();
