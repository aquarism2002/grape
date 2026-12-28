/**
 * 말씀 암송 포도송이 — 구글 시트 수집 스크립트
 *
 * 설치 방법
 *  1. 새 구글 시트를 만들고  확장 프로그램 > Apps Script  를 엽니다.
 *  2. 이 파일 내용을 전부 붙여 넣고, 아래 ADMIN_KEY 를 선생님만 아는 값으로 바꿉니다.
 *  3. 배포 > 새 배포 > 유형: 웹 앱
 *       - 다음 사용자 인증 정보로 실행: 나
 *       - 액세스 권한이 있는 사용자: 모든 사용자
 *  4. 나온 웹 앱 URL(.../exec)을 index.html 의 DEFAULT_CFG.hook 과 admin.html 의 HOOK 에 넣습니다.
 *  5. admin.html 을 열면 ADMIN_KEY 를 묻습니다.
 *
 * 코드를 고친 뒤에는  배포 > 배포 관리 > 수정 > 새 버전  으로 다시 배포해야 반영됩니다.
 */
const ADMIN_KEY = '여기를-바꿔주세요';
const SHEET_NAME = '진행현황';
const CONFIG_SHEET = '설정';
const HEADER = ['이름', '제목', '붙인 개수', '전체', '스티커', '전송 시각', '최근 변경'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SHEET_NAME);
  if (!s) {
    s = ss.insertSheet(SHEET_NAME);
    s.appendRow(HEADER);
    s.getRange('A:G').setNumberFormat('@'); // 날짜 자동 변환 방지 (전부 텍스트)
  }
  return s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: '잘못된 요청' }); }

  // 선생님 화면: 전체 목록 조회
  if (d.action === 'list') {
    if (d.key !== ADMIN_KEY) return json_({ ok: false, error: '관리자 키가 맞지 않아요' });
    const rows = sheet_().getDataRange().getValues().slice(1).filter(r => r[0] !== '').map(r => {
      let stickers = {};
      try { stickers = JSON.parse(r[4] || '{}'); } catch (err) {}
      return { name: String(r[0]), title: String(r[1]), count: Number(r[2]) || 0, total: Number(r[3]) || 0,
               stickers: stickers, sentAt: String(r[5] || ''), updatedAt: String(r[6] || '') };
    });
    return json_({ ok: true, rows: rows });
  }

  // 설정(영상·말씀·포도알): '설정' 탭 A1 칸에 저장. 읽기는 누구나, 쓰기는 관리자 키 필요
  if (d.action === 'getConfig') {
    const cs = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG_SHEET);
    let config = null;
    try { if (cs) config = JSON.parse(cs.getRange('A1').getValue() || 'null'); } catch (err) {}
    return json_({ ok: true, config: config });
  }
  if (d.action === 'setConfig') {
    if (d.key !== ADMIN_KEY) return json_({ ok: false, error: '관리자 키가 맞지 않아요' });
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let cs = ss.getSheetByName(CONFIG_SHEET);
    if (!cs) { cs = ss.insertSheet(CONFIG_SHEET); cs.getRange('A1').setNumberFormat('@'); }
    cs.getRange('A1').setValue(JSON.stringify(d.config || {}));
    return json_({ ok: true });
  }

  // 아이 화면: 로그인할 때 그 아이의 기록 불러오기 (다른 기기에서 이어 하기)
  if (d.action === 'load') {
    const who = String(d.who || '').trim();
    if (!who) return json_({ ok: false, error: '이름 없음' });
    const r = sheet_().getDataRange().getValues()
      .find((x, i) => i > 0 && String(x[0]) === who && String(x[1]) === String(d.title || ''));
    if (!r) return json_({ ok: true, found: false });
    let stickers = {};
    try { stickers = JSON.parse(r[4] || '{}'); } catch (err) {}
    return json_({ ok: true, found: true, stickers: stickers, sentAt: String(r[5] || ''), updatedAt: String(r[6] || '') });
  }
  // 선생님 화면: 한 아이의 기록 지우기
  if (d.action === 'delete') {
    if (d.key !== ADMIN_KEY) return json_({ ok: false, error: '관리자 키가 맞지 않아요' });
    const dl = LockService.getScriptLock();
    dl.waitLock(10000);
    try {
      const s = sheet_();
      const i = s.getDataRange().getValues()
        .findIndex((x, idx) => idx > 0 && String(x[0]) === String(d.who) && String(x[1]) === String(d.title || ''));
      if (i > 0) s.deleteRow(i + 1);
      return json_({ ok: true, deleted: i > 0 });
    } finally {
      dl.releaseLock();
    }
  }
  if (d.action && d.action !== 'save') return json_({ ok: false, error: '알 수 없는 요청' });

  // 아이 화면: 진행 상황 저장 (이름 + 제목이 같으면 덮어씀)
  const name = String(d.name || '').trim().slice(0, 20);
  if (!name) return json_({ ok: false, error: '이름 없음' });
  const row = [name, String(d.title || ''), Number(d.count) || 0, Number(d.total) || 0,
               JSON.stringify(d.stickers || {}), String(d.sentAt || ''), String(d.updatedAt || '')];
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = sheet_();
    const values = s.getDataRange().getValues();
    const i = values.findIndex((r, idx) => idx > 0 && String(r[0]) === row[0] && String(r[1]) === row[1]);
    if (i < 0) s.appendRow(row);
    else s.getRange(i + 1, 1, 1, row.length).setValues([row]);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}
