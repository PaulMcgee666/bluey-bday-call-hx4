/* Network-First HTML/JS + On-Demand Offline Media Cache with HTTP Range (206) support for OPPO/Android */
const CACHE_NAME = 'bluey-call-hx4-v12';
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

  // 音视频与图片：已缓存就离线秒播；没缓存时带 Range 的请求（iPhone 播视频/音频都是这样）直接走网络，
  // 让浏览器边下边播。不能先下完整文件再返回，否则 iPhone 慢网下会一直卡住不播。
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(event.request, { ignoreSearch: true });
    if (cached) {
      return buildRangeResponse(event.request, cached.clone());
    }
    if (event.request.headers.has('range')) {
      return fetch(event.request);
    }
    try {
      const netResp = await fetch(event.request);
      if (netResp && netResp.status === 200) {
        cache.put(event.request, netResp.clone()).catch(() => {});
      }
      return netResp;
    } catch (err) {
      return new Response('Offline', { status: 503 });
    }
  })());
});
