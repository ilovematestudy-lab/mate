/* 메이트 학원앱 — 홈 화면 앱용 서비스 워커.
   화면·문제는 늘 인터넷에서 새로 받아요(저장해 두지 않음).
   인터넷이 끊겼을 때만 안내 화면을 보여 줘요. */
const OFFLINE = '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8">'
  + '<meta name="viewport" content="width=device-width, initial-scale=1"><title>메이트 학원앱</title></head>'
  + '<body style="margin:0;font-family:-apple-system,\'Malgun Gothic\',sans-serif;color:#5b6474;text-align:center;padding:90px 20px;font-size:16px">'
  + '<b style="color:#14275a;font-size:26px">Mate<span style="color:#2f55e0">.</span></b><br><br>'
  + '인터넷에 연결되어 있지 않아요.<br>연결한 뒤 다시 열어 주세요.<br><br>'
  + '<button onclick="location.reload()" style="font-size:16px;padding:10px 22px;border:0;border-radius:10px;background:#2f55e0;color:#fff">다시 열기</button>'
  + '</body></html>';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return; // 그림·문제·채점 요청은 건드리지 않아요
  e.respondWith(fetch(e.request).catch(() =>
    new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
