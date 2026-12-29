/* Offline-first Service Worker with full HTTP Range (206 Partial Content) support for Android/OPPO offline <video> playback! */
const CACHE_NAME = 'bluey-call-hx4-v8';
const PRECACHE_URLS = [
  './',
  './index.html',
  './scenarios.js',
  './manifest.json',
  './assets/audio/bday4/line_01_hello.mp3',
  './assets/audio/bday4/line_02_mall.mp3',
  './assets/audio/bday4/line_03a_food.mp3',
  './assets/audio/bday4/line_03b_toys.mp3',
  './assets/audio/bday4/line_03c_spec.mp3',
  './assets/audio/bday4/line_04_bday.mp3',
  './assets/audio/bday4/line_05a_bingo.mp3',
  './assets/audio/bday4/line_05b_reply.mp3',
  './assets/audio/bday4/line_06_byeexit.mp3',
  './assets/audio/sfx_connect.mp3',
  './assets/audio/sfx_hangup.mp3',
  './assets/audio/sfx_ringtone.mp3',
  './assets/audio/tiga_dyc/line_00_pilot.mp3',
  './assets/audio/tiga_dyc/line_01_open.mp3',
  './assets/audio/tiga_dyc/line_02_greet.mp3',
  './assets/audio/tiga_dyc/line_03_lead.mp3',
  './assets/audio/tiga_dyc/line_04_reassure.mp3',
  './assets/audio/tiga_dyc/line_05_protect.mp3',
  './assets/audio/tiga_dyc/line_06_fistbump.mp3',
  './assets/audio/tiga_dyc/line_07_redalert.mp3',
  './assets/audio/tiga_dyc/line_08_bye_fly.mp3',
  './assets/audio/tiga_dyc/sfx_ring_tiga_op.mp3',
  './assets/img/bluey_avatar.png',
  './assets/img/bluey_call_base_9x16.png',
  './assets/img/bluey_call_empty_9x16.png',
  './assets/img/tiga_avatar.png',
  './assets/img/tiga_field_back_9x16.png',
  './assets/img/tiga_field_blue_9x16.png',
  './assets/img/tiga_field_empty_9x16.png',
  './assets/img/tiga_field_red_9x16.png',
  './assets/video/clip_exit_sofa.mp4',
  './assets/video/clip_idle_listen.mp4',
  './assets/video/clip_talk_curious.mp4',
  './assets/video/clip_talk_excited.mp4',
  './assets/video/clip_talk_happy.mp4',
  './assets/video/clip_talk_wave.mp4',
  './assets/video/clip_tiga_back_hover.mp4',
  './assets/video/clip_tiga_blue_to_red.mp4',
  './assets/video/clip_tiga_fly_away.mp4',
  './assets/video/clip_tiga_hero_beam.mp4',
  './assets/video/clip_tiga_hero_fistbump.mp4',
  './assets/video/clip_tiga_hero_oath.mp4',
  './assets/video/clip_tiga_idle_attentive.mp4',
  './assets/video/clip_tiga_idle_calm.mp4',
  './assets/video/clip_tiga_open_turn.mp4',
  './assets/video/clip_tiga_red_farewell.mp4',
  './assets/video/clip_tiga_talk_instruct.mp4',
  './assets/video/clip_tiga_talk_reassure.mp4',
  './assets/video/clip_tiga_talk_steady.mp4',
  './assets/video/clip_turn_bingo.mp4',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function buildRangeResponse(request, fullResponse) {
  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) return fullResponse;
  const buf = await fullResponse.arrayBuffer();
  const total = buf.byteLength;
  const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
  if (!match) return new Response(buf, { status: 200, headers: fullResponse.headers });
  const start = match[1] ? parseInt(match[1], 10) : 0;
  const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
  if (start > end || start >= total) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
  }
  const sliced = buf.slice(start, end + 1);
  const headers = new Headers(fullResponse.headers);
  headers.set('Content-Range', `bytes ${start}-${end}/${total}`);
  headers.set('Content-Length', String(sliced.byteLength));
  headers.set('Accept-Ranges', 'bytes');
  return new Response(sliced, { status: 206, statusText: 'Partial Content', headers });
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(event.request, { ignoreSearch: true });
    if (cached) {
      return buildRangeResponse(event.request, cached.clone());
    }
    try {
      const netResp = await fetch(event.request);
      if (netResp && netResp.status === 200) {
        cache.put(event.request, netResp.clone()).catch(() => {});
      }
      return netResp;
    } catch (err) {
      return cached || new Response('Offline', { status: 503 });
    }
  })());
});
