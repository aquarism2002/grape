// 말씀 암송 포도송이 — 스티커 그림 (아이 화면 index.html 과 선생님 화면 admin.html 이 함께 씀)
// 교회에서 자주 쓰는 소재를 따뜻한 손그림 느낌으로 직접 그린 그림. 기록에는 'crown' 같은 이름이 저장됨.
// 예전에 이모지(⭐ ❤️ …)로 붙인 스티커는 그 글자 그대로 보여 줌.
(() => {
  const INK = '#5a3b22';   // 외곽선: 진한 갈색
  const wrap = body => `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="${INK}" stroke-width="3" ` +
    `stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  // 여러 도형을 한 덩어리처럼: 먼저 굵은 선으로 테두리를 그리고, 같은 도형을 색으로 덮음
  const blob = (shapes, fill) => `<g stroke-width="6">${shapes}</g><g stroke="none" fill="${fill}">${shapes}</g>`;

  const ART = {
    crown: { name: '왕관', svg: wrap(
      '<path d="M9 45 7 21q0-2 2-1l12 11 10-18q1-2 2 0l10 18 12-11q2-1 2 1l-2 24z" fill="#f9cf4a"/>' +
      '<circle cx="7.5" cy="19" r="3.2" fill="#fbe08a"/><circle cx="32" cy="11" r="3.6" fill="#fbe08a"/><circle cx="56.5" cy="19" r="3.2" fill="#fbe08a"/>' +
      '<rect x="8" y="44" width="48" height="11" rx="4.5" fill="#f4a938"/>' +
      '<circle cx="32" cy="49.5" r="3" fill="#e5533d" stroke-width="2"/>' +
      '<circle cx="19" cy="49.5" r="2.4" fill="#4aa3df" stroke-width="2"/><circle cx="45" cy="49.5" r="2.4" fill="#4aa3df" stroke-width="2"/>' +
      '<path d="M15 27l2 12M49 27l-2 12" stroke="#fff3c4" stroke-width="2.5"/>') },

    sheep: { name: '양', svg: wrap(
      '<path d="M25 48v9M39 48v9" stroke-width="5"/>' +
      blob('<circle cx="21" cy="29" r="9"/><circle cx="32" cy="23" r="10"/><circle cx="43" cy="29" r="9"/>' +
           '<circle cx="18" cy="40" r="8"/><circle cx="46" cy="40" r="8"/><circle cx="32" cy="43" r="10"/><circle cx="32" cy="33" r="10"/>', '#fffaf0') +
      '<ellipse cx="20.5" cy="33" rx="4" ry="6" transform="rotate(35 20.5 33)" fill="#e9c49c"/>' +
      '<ellipse cx="43.5" cy="33" rx="4" ry="6" transform="rotate(-35 43.5 33)" fill="#e9c49c"/>' +
      '<ellipse cx="32" cy="37" rx="9.5" ry="10.5" fill="#f6dfc2"/>' +
      blob('<circle cx="28" cy="27" r="3.5"/><circle cx="32" cy="25.5" r="4"/><circle cx="36" cy="27" r="3.5"/>', '#fffaf0') +
      '<circle cx="28.5" cy="36" r="1.7" fill="' + INK + '" stroke="none"/><circle cx="35.5" cy="36" r="1.7" fill="' + INK + '" stroke="none"/>' +
      '<circle cx="25.5" cy="40.5" r="2.2" fill="#f6a5a5" stroke="none"/><circle cx="38.5" cy="40.5" r="2.2" fill="#f6a5a5" stroke="none"/>' +
      '<path d="M29.5 41.5q2.5 2.5 5 0" stroke-width="2"/>') },

    cross: { name: '십자가', svg: wrap(
      '<path d="M27 8h10a2 2 0 0 1 2 2v10h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H39v22a2 2 0 0 1-2 2H27a2 2 0 0 1-2-2V32H14a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h11V10a2 2 0 0 1 2-2z" fill="#cf9152"/>' +
      '<path d="M29.5 13v4M29.5 37v13M17 24h5M43 28h5" stroke="#e9b77e" stroke-width="2.5"/>' +
      '<path d="M32 30.5c-5-3.5-5.500-7-3.500-8.500 1.500-1.200 3-.3 3.500 1 .5-1.300 2-2.200 3.500-1 2 1.500 1.500 5-3.500 8.500z" fill="#ef5b5b" stroke-width="2"/>') },

    bible: { name: '성경책', svg: wrap(
      '<rect x="16" y="13" width="38" height="44" rx="4" fill="#fff6dc"/>' +
      '<path d="M41 55v7l3.500-3 3.500 3v-7" fill="#f9cf4a" stroke-width="2.5"/>' +
      '<rect x="10" y="8" width="39" height="46" rx="4.500" fill="#b5533c"/>' +
      '<path d="M16 9v44" stroke="#8f3d2b" stroke-width="2.5"/>' +
      '<path d="M32 19v24M24 27h16" stroke="#f9cf4a" stroke-width="5"/>') },

    dove: { name: '비둘기', svg: wrap(
      '<path d="M56 30q5 3 3 10" stroke="#4f9a4a" stroke-width="2.5"/>' +
      '<ellipse cx="60.500" cy="34" rx="2" ry="3.500" transform="rotate(-40 60.500 34)" fill="#7cc36e" stroke-width="2"/>' +
      '<ellipse cx="56" cy="38" rx="2" ry="3.500" transform="rotate(50 56 38)" fill="#7cc36e" stroke-width="2"/>' +
      '<path d="M52.500 26.500 59 29l-6.500 2.500z" fill="#f4a938" stroke-width="2.5"/>' +
      blob('<ellipse cx="29" cy="39" rx="18" ry="10.500" transform="rotate(-8 29 39)"/><circle cx="45" cy="28.500" r="8.500"/>' +
           '<path d="M16 35 4 29l3 10-4 7 15-3z"/>', '#ffffff') +
      '<path d="M21 36q3-20 21-25-2 14-8 27-7 3-13-2z" fill="#e3effb"/>' +
      '<path d="M28 27q4-6 9-9M27 33q4-4 8-6" stroke="#b9d0e8" stroke-width="2"/>' +
      '<circle cx="47.500" cy="27" r="1.700" fill="' + INK + '" stroke="none"/>' +
      '<circle cx="44" cy="31.500" r="2" fill="#f6a5a5" stroke="none"/>') },

    heart: { name: '하트', svg: wrap(
      '<path d="M32 55C9 39 7 24 15 16c7-6 15-2 17 5 2-7 10-11 17-5 8 8 6 23-17 39z" fill="#ef5b5b"/>' +
      '<path d="M16.500 25q.5-6 6-7.500" stroke="#ffd0d0" stroke-width="3"/>' +
      '<circle cx="25" cy="37" r="2.500" fill="#f79a9a" stroke="none"/><circle cx="39" cy="37" r="2.500" fill="#f79a9a" stroke="none"/>' +
      '<circle cx="27" cy="32" r="1.700" fill="' + INK + '" stroke="none"/><circle cx="37" cy="32" r="1.700" fill="' + INK + '" stroke="none"/>' +
      '<path d="M29 37.500q3 3 6 0" stroke-width="2"/>') }
  };

  window.STICKER_ART = ART;
  // 고를 수 있는 스티커 이름들
  window.STICKER_IDS = Object.keys(ART);
  // 스티커 값(이름 또는 예전 이모지)을 화면에 넣을 요소로 바꿈
  window.stickerNode = v => {
    const s = document.createElement('span'); s.className = 'sticker';
    if (ART[v]) s.innerHTML = ART[v].svg; else s.textContent = v;
    return s;
  };
  window.stickerName = v => ART[v] ? ART[v].name : v;
})();
