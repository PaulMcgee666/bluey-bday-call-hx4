/* Network-First HTML/JS + On-Demand Offline Media Cache with HTTP Range (206) support for OPPO/Android */
const CACHE_NAME = 'bluey-call-hx4-v11';
const CORE_SHELL_URLS = [
  './',
  './index.html',
  './scenarios.js',
  './manifest.json',
];

self.addEventListener('install', (event) => {
  // 仅预缓存极小核心外壳 (<80KB)，0.2 秒闪电激活，彻底杜绝大媒体包阻塞导致手机卡死旧缓存
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_SHELL_URLS.map((u) => new Request(u, { cache: 'reload' }))))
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

function isCoreTextRequest(request) {
  if (request.mode === 'navigate') return true;
  const url = new URL(request.url);
  return url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.json');
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // HTML / JS / JSON 永远走 Network-First：有网必拉最新版本，断网才回退离线缓存
  if (isCoreTextRequest(event.request)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const netResp = await fetch(event.request, { cache: 'no-cache' });
        if (netResp && netResp.status === 200) {
          cache.put(event.request, netResp.clone()).catch(() => {});
        }
        return netResp;
      } catch (err) {
        const cached = await cache.match(event.request, { ignoreSearch: true });
        return cached || new Response('Offline', { status: 503 });
      }
    })());
    return;
  }

  // 音视频与图片走 Cache-First + Range 206，命中即离线秒播，未命中拉取后自动写入当前版本离线包
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(event.request, { ignoreSearch: true });
    if (cached) {
      return buildRangeResponse(event.request, cached.clone());
    }
    try {
      // 对带 Range 的视频首次请求，先拉完整体写入离线缓存再按 Range 返回，保证后续断网也能全片拖拽/播放
      const isRange = event.request.headers.has('range');
      const fullReq = isRange ? new Request(event.request.url, { mode: event.request.mode, credentials: event.request.credentials }) : event.request;
      const netResp = await fetch(fullReq);
      if (netResp && netResp.status === 200) {
        cache.put(fullReq, netResp.clone()).catch(() => {});
        return isRange ? buildRangeResponse(event.request, netResp) : netResp;
      }
      return netResp;
    } catch (err) {
      return cached || new Response('Offline', { status: 503 });
    }
  })());
});
