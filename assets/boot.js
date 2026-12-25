document.documentElement.classList.add("js");
/* 카운터(ADR-0004, 지우 전용 GoatCounter 사이트)는 공개 주소(https)에서만 센다 — http 점검 미리보기에서 누른 것이 지표에 섞이지 않게.
   방문 경로는 "/" 로 고정(Pages 하위 경로·인스타가 붙이는 ?fbclid 같은 꼬리를 한 줄로 모음). 클릭 이벤트는 이름이 곧 경로라 영향 없음.
   카운터(count.v5.js)가 먼저 실행돼 등록한 함수를 덮지 않게 기존 객체에 합친다. index.html 에서도 이 파일이 카운터 태그보다 앞. */
(window.goatcounter = window.goatcounter || {});
if (location.protocol === "https:") window.goatcounter.path = "/";
else { window.goatcounter.no_onload = true; window.goatcounter.no_events = true; }
/* 옛 주소(1225 전 인스타 프로필·공유 링크)로 들어오면 새 주소로 — 옛 주소 방문은 세지 않는다(새 주소에서 한 번만 셈) */
if (location.hostname === "jiwoo-afterwork.github.io") {
  window.goatcounter.no_onload = true; window.goatcounter.no_events = true;
  location.replace("https://jiwoo-afterwork.pages.dev/" + location.search + location.hash);
}

function openLinkedReel() {
  const id = location.hash.slice(1);
  if (!/^jw[0-9]+$/.test(id)) return;
  const reel = document.getElementById(id);
  if (!(reel instanceof HTMLDetailsElement)) return;
  reel.open = true;
  reel.scrollIntoView();
}
document.addEventListener("DOMContentLoaded", openLinkedReel);
window.addEventListener("hashchange", openLinkedReel);
