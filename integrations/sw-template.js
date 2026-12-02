// 서비스 워커 본체. 빌드 때 integrations/service-worker.mjs가 맨 앞에 VERSION, FONTS_VERSION, BASE, CORE_URLS, PAGE_URLS, FONT_URLS를 붙여
// dist/sw.js로 내보낸다.
/* global VERSION, FONTS_VERSION, BASE, CORE_URLS, PAGE_URLS, FONT_URLS */

const PRECACHE = `sh-precache-${VERSION}`;
// 글꼴 조각(woff2)은 파일 이름에 해시가 있어 사이트 버전이 바뀌어도 그대로 쓴다. 쓰인 조각은 처음 받을 때 저장하고,
// 사이트 글자에 필요한 나머지 조각(FONT_URLS)은 페이지를 다 받은 뒤 하나씩 저장한다(오프라인에서 처음 여는 페이지도 같은 글꼴로).
// 저장분의 이름은 글꼴 파일 목록이 바뀔 때만 바뀐다(FONTS_VERSION). 바뀌면 예전 저장분은 새 조각을 다 받은 뒤 지운다.
// 예전에는 이름이 하나(sh-fonts)라 글꼴 패키지를 올릴 때마다 옛 조각이 지워지지 않고 쌓였다.
const FONTS = `sh-fonts-${FONTS_VERSION}`;
const NETWORK_TIMEOUT_MS = 3000;
// 이름에 내용 해시가 있는 파일(CSS, JS, 글꼴). 어느 버전의 저장분에 있든 내용이 같다.
const HASHED_PREFIX = `${BASE}_astro/`;

// 설치 때는 CSS·JS·아이콘·manifest와 두 홈만 받는다. 나머지 페이지는 warmPages가 그 뒤에 받는다.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PRECACHE)
      .then((cache) => cache.addAll(CORE_URLS))
      .then(() => self.skipWaiting()),
  );
});

// 페이지가 다 열리고 조금 지나면 ‘warm’을 보낸다(Base.astro). 그때 나머지 페이지를 하나씩 저장한다.
// 한 번에 하나만 받으므로 느린 연결에서도 브라우저의 설치 검사나 다른 요청을 밀어내지 않는다.
// 연결이 끊기면 멈추고, 다음에 ‘warm’이 오면 아직 없는 것부터 잇는다.
let warming = null;
self.addEventListener('message', (event) => {
  // 첫 방문에는 워커가 자리 잡기 전에 페이지가 글꼴을 받는다. 페이지가 쓴 글꼴 주소를 알려 주면 없는 것만 저장한다.
  if (event.data && Array.isArray(event.data.fonts)) {
    event.waitUntil(cacheFonts(event.data.fonts));
    return;
  }
  if (event.data !== 'warm') return;
  warming ??= warmPages().finally(() => (warming = null));
  event.waitUntil(warming);
});

// 없는 글꼴 조각만 받는다. 연결이 끊기면 멈추고, 다음에 이어서 받는다.
async function cacheFonts(urls) {
  const cache = await caches.open(FONTS);
  for (const u of urls) {
    const url = new URL(u, self.location.href);
    if (url.origin !== self.location.origin || !url.pathname.endsWith('.woff2')) continue;
    if (await cache.match(url.href, { ignoreVary: true })) continue;
    // 예전 글꼴 저장분에 같은 파일이 있으면 받지 않고 옮겨 담는다.
    const response = (await caches.match(url.href, { ignoreVary: true })) ?? (await fetch(url.href).catch(() => null));
    if (!response) return false;
    if (response.ok) await cache.put(url.href, response);
  }
  return true;
}

async function warmPages() {
  const cache = await caches.open(PRECACHE);
  for (const url of PAGE_URLS) {
    if (await cache.match(url, { ignoreVary: true })) continue;
    const response = await fetch(url).catch(() => null);
    if (!response) return;
    if (response.ok) await cache.put(url, response);
  }
  if (!(await cacheFonts(FONT_URLS))) return;
  // 새 버전의 페이지와 글꼴을 다 받았으니 예전 버전의 저장분을 지운다.
  // 그 전에 지우면 배포 직후 오프라인이 됐을 때 저장해 둔 페이지가 한동안 사라진다.
  const keys = await caches.keys();
  const old = (k) => (k.startsWith('sh-precache-') && k !== PRECACHE) || (k.startsWith('sh-fonts') && k !== FONTS);
  await Promise.all(keys.filter(old).map((k) => caches.delete(k)));
}

// 예전 버전의 저장분은 여기서 지우지 않고 warmPages가 끝난 뒤에 지운다.
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(fromNetworkFirst(request));
  } else if (url.pathname.endsWith('.woff2')) {
    event.respondWith(fromCacheFirst(request, FONTS));
  } else if (url.pathname.startsWith(`${BASE}screenshots/`)) {
    // 설치 창의 화면 사진. 안드로이드 크롬은 페이지를 열 때마다 받으므로 처음 받은 것을 이 버전의 저장분에 둔다.
    event.respondWith(fromCacheFirst(request, PRECACHE));
  } else {
    event.respondWith(fromCacheFirst(request, null));
  }
});

// 페이지: 온라인이면 새 내용을 받고(받은 것은 저장), 오프라인이거나 느리면 저장해 둔 것을 보여 준다.
async function fromNetworkFirst(request) {
  const cache = await caches.open(PRECACHE);
  // 쿼리를 뺀 주소로 저장한다(정적 사이트라 /?lang=ko와 /는 같은 페이지다). 찾을 때도 쿼리를 보지 않는다.
  // 예전에는 쿼리까지 넣어 저장해서 공유 링크의 ?utm=… 같은 주소마다 저장분이 하나씩 늘었다.
  const key = new URL(request.url);
  key.search = '';
  const network = fetch(request).then((response) => {
    if (response.ok) cache.put(key.href, response.clone());
    return response;
  });
  network.catch(() => {}); // 캐시로 먼저 응답한 뒤 실패해도 오류로 남기지 않는다.
  const timeout = new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT_MS));
  try {
    const response = await Promise.race([network, timeout]);
    if (response) return response;
  } catch {
    // 오프라인: 아래에서 저장된 페이지를 찾는다.
  }
  // 이 버전에 없으면 예전 버전의 저장분도 찾고, 끝의 ‘/’를 빠뜨린 주소(/terms/fip)도 찾는다.
  const opts = { ignoreSearch: true, ignoreVary: true };
  const path = new URL(request.url).pathname;
  const cached =
    (await cache.match(request, opts)) ??
    (await caches.match(request, opts)) ??
    (path.endsWith('/') ? undefined : (await cache.match(`${path}/`, opts)) ?? (await caches.match(`${path}/`, opts)));
  if (cached) return cached;
  try {
    return await network;
  } catch {
    // 저장해 둔 적 없는 주소는 그 언어의 홈으로 대신한다(영어는 /en/ 아래).
    const home = new URL(request.url).pathname.startsWith(`${BASE}en/`) ? `${BASE}en/` : BASE;
    return (await cache.match(home)) ?? (await cache.match(BASE)) ?? Response.error();
  }
}

// 정적 파일: 저장된 것이 있으면 바로 쓰고, 없으면 받아서(runtimeCache가 있으면) 저장한다.
// - 이 버전의 저장분을 먼저 찾는다. caches.match는 저장분을 만든 순서(예전 버전 먼저)로 찾아서, 이름이 그대로인 파일
//   (manifest, 아이콘, favicon, 설치 창의 화면 사진)은 새 워커가 자리를 잡은 뒤에도 예전 버전의 저장분을 다 지울 때까지 옛것이 나왔다.
// - 이름에 해시가 있는 파일은 어느 버전의 저장분에 있든 같으므로 이어서 다른 저장분도 찾는다(예전 버전의 페이지가 쓰는 CSS·JS).
// - 이름이 그대로인 파일은 이 버전에 없으면 네트워크에서 받고, 오프라인이면 예전 버전의 것이라도 쓴다.
// 모듈 스크립트는 Origin 헤더를 붙여 요청하므로, 서버가 Vary: Origin을 보내면 미리 저장한 것과 짝이 안 맞는다. 그래서 Vary는 보지 않는다.
async function fromCacheFirst(request, runtimeCache) {
  const opts = { ignoreVary: true };
  const current = await (await caches.open(PRECACHE)).match(request, opts);
  if (current) return current;
  if (new URL(request.url).pathname.startsWith(HASHED_PREFIX)) {
    const any = await caches.match(request, opts);
    if (any) return any;
  }
  let response;
  try {
    response = await fetch(request);
  } catch (error) {
    const any = await caches.match(request, opts);
    if (any) return any;
    throw error;
  }
  if (runtimeCache && response.ok) {
    const cache = await caches.open(runtimeCache);
    cache.put(request, response.clone());
  }
  return response;
}
