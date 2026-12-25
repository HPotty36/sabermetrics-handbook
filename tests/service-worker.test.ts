import { test } from 'node:test';
import assert from 'node:assert/strict';
import { precacheUrls, splitPrecache } from '../integrations/service-worker.mjs';

test('빌드 파일을 미리 저장할 URL로 바꾼다', () => {
  const files = [
    'index.html',
    'terms/fip/index.html',
    '_astro/Base.abc123.css',
    '_astro/ibm-plex-sans-kr-0-400-normal.Xy12.woff2',
    'icons/icon-192.png',
    'manifest.webmanifest',
    'favicon.svg',
    'sw.js',
    'splash/apple-1290x2796-light.png',
    'screenshots/ko-home.webp',
  ];
  assert.deepEqual(precacheUrls(files, '/'), [
    '/',
    '/_astro/Base.abc123.css',
    '/favicon.svg',
    '/icons/icon-192.png',
    '/manifest.webmanifest',
    '/terms/fip/',
  ]);
});

test('base 경로를 앞에 붙인다', () => {
  assert.deepEqual(precacheUrls(['index.html', 'terms/ops/index.html'], '/handbook/'), ['/handbook/', '/handbook/terms/ops/']);
});

test('두 홈과 페이지가 아닌 파일은 설치 때, 나머지 페이지는 그 뒤에 받는다', () => {
  const urls = ['/', '/_astro/Base.abc123.css', '/en/', '/en/manifest.webmanifest', '/en/terms/fip/', '/ladders/', '/terms/fip/'];
  assert.deepEqual(splitPrecache(urls, '/'), {
    core: ['/', '/_astro/Base.abc123.css', '/en/', '/en/manifest.webmanifest'],
    pages: ['/en/terms/fip/', '/ladders/', '/terms/fip/'],
  });
  assert.deepEqual(splitPrecache(['/handbook/', '/handbook/en/', '/handbook/terms/ops/'], '/handbook/'), {
    core: ['/handbook/', '/handbook/en/'],
    pages: ['/handbook/terms/ops/'],
  });
});

test('사이트 글자와 겹치는 글꼴 조각만 고른다', async () => {
  const { fontUrls } = await import('../integrations/service-worker.mjs');
  const css =
    '@font-face{font-family:P;src:url(/_astro/P.0.aa.woff2)format("woff2");unicode-range:U+AC00-AC0F}' +
    '@font-face{font-family:P;src:url(/_astro/P.1.bb.woff2)format("woff2");unicode-range:U+2018-2019,U+00B0}' +
    '@font-face{font-family:P;src:url(/_astro/P.2.cc.woff2)format("woff2");unicode-range:U+3000-30FF}' +
    '@font-face{font-family:B;src:url(/_astro/B.dd.woff2)format("woff2")}' +
    '@font-face{font-family:W;src:url(/_astro/W.ee.woff2)format("woff2");unicode-range:U+00??}';
  // 가(U+AC00), ’(U+2019, &#8217;로 적음), A(U+0041). 일본어 가나는 없다.
  assert.deepEqual(fontUrls([{ path: '_astro/a.css', text: css }], '<p>가 &#8217; A</p>', '/'), ['/_astro/B.dd.woff2', '/_astro/P.0.aa.woff2', '/_astro/P.1.bb.woff2', '/_astro/W.ee.woff2']);
});

test('글에 없어도 CSS가 그리는 줄임표와 하이픈의 조각을 고른다', async () => {
  const { fontUrls } = await import('../integrations/service-worker.mjs');
  const faces =
    '@font-face{font-family:P;src:url(/_astro/P.6.aa.woff2)format("woff2");unicode-range:U+2026}' +
    '@font-face{font-family:P;src:url(/_astro/P.7.bb.woff2)format("woff2");unicode-range:U+2010}';
  assert.deepEqual(fontUrls([{ path: '_astro/a.css', text: faces }], '<p>A</p>', '/'), []);
  const css = '.a{overflow:hidden;text-overflow:ellipsis}.b{hyphens:auto}' + faces;
  assert.deepEqual(fontUrls([{ path: '_astro/a.css', text: css }], '<p>A</p>', '/'), ['/_astro/P.6.aa.woff2', '/_astro/P.7.bb.woff2']);
});

test('CSS content에만 나오는 글자의 조각도 고르고, 상대 주소는 CSS 파일 자리에서 푼다', async () => {
  const { fontUrls } = await import('../integrations/service-worker.mjs');
  const css =
    '.a::after{content:"›" / ""}.b::before{content:"\\2192"}' +
    '@font-face{font-family:P;src:url(./P.3.cc.woff2)format("woff2");unicode-range:U+203A}' +
    '@font-face{font-family:P;src:url(fonts/P.4.dd.woff2)format("woff2");unicode-range:U+2192}' +
    '@font-face{font-family:P;src:url(/_astro/P.5.ee.woff2)format("woff2");unicode-range:U+3040-309F}';
  assert.deepEqual(fontUrls([{ path: '_astro/x.css', text: css }], '<p>A</p>', '/'), ['/_astro/P.3.cc.woff2', '/_astro/fonts/P.4.dd.woff2']);
});

// 서비스 워커 본체(sw-template.js)를 가짜 caches·fetch로 돌린다.
async function worker(old: Record<string, Record<string, string>> = {}) {
  const { readFile } = await import('node:fs/promises');
  const vm = await import('node:vm');
  const ORIGIN = 'https://site.test';
  const abs = (u: string | { url: string }) => new URL(typeof u === 'string' ? u : u.url, ORIGIN).href;
  const bare = (u: string) => u.replace(/[?].*$/, '');
  class FakeCache {
    store = new Map<string, Response>();
    async match(req: string | { url: string }, opts: { ignoreSearch?: boolean } = {}) {
      const key = abs(req);
      for (const [k, v] of this.store) if (k === key || (opts.ignoreSearch && bare(k) === bare(key))) return v.clone();
      return undefined;
    }
    async put(req: string | { url: string }, res: Response) {
      this.store.set(abs(req), res);
    }
    async addAll(urls: string[]) {
      for (const u of urls) this.store.set(abs(u), await net(u));
    }
  }
  const all = new Map<string, FakeCache>();
  const caches = {
    async open(name: string) {
      if (!all.has(name)) all.set(name, new FakeCache());
      return all.get(name)!;
    },
    async match(req: string | { url: string }, opts?: { ignoreSearch?: boolean }) {
      for (const c of all.values()) {
        const hit = await c.match(req, opts);
        if (hit) return hit;
      }
      return undefined;
    },
    keys: async () => [...all.keys()],
    delete: async (name: string) => all.delete(name),
  };
  for (const [name, files] of Object.entries(old)) for (const [u, body] of Object.entries(files)) await (await caches.open(name)).put(u, new Response(body));

  const state = { online: true, requests: [] as string[] };
  async function net(req: string | { url: string }) {
    const url = abs(req);
    if (!state.online) throw new TypeError('offline');
    state.requests.push(url.slice(ORIGIN.length));
    return new Response(`new ${bare(url).slice(ORIGIN.length)}`);
  }
  const on: Record<string, (e: unknown) => void> = {};
  const self = {
    location: new URL('/sw.js', ORIGIN),
    addEventListener: (type: string, fn: (e: unknown) => void) => (on[type] = fn),
    skipWaiting: async () => {},
    clients: { claim: async () => {} },
  };
  const source = await readFile(new URL('../integrations/sw-template.js', import.meta.url), 'utf8');
  const header = `const VERSION='v2',FONTS_VERSION='f2',BASE='/',CORE_URLS=['/','/en/','/manifest.webmanifest'],PAGE_URLS=['/terms/fip/','/en/terms/fip/'],FONT_URLS=['/_astro/a.woff2'];`;
  vm.runInNewContext(header + source, { self, caches, fetch: net, URL, Response, Promise, setTimeout: (fn: () => void) => setTimeout(fn, 5) });
  const send = async (type: string, event: object) => {
    const waits: Promise<unknown>[] = [];
    let answer: Promise<Response> | undefined;
    on[type]({ ...event, waitUntil: (p: Promise<unknown>) => waits.push(p), respondWith: (p: Promise<Response>) => (answer = p) });
    await Promise.all(waits);
    return answer;
  };
  const get = async (path: string, mode = 'no-cors') => (await send('fetch', { request: { url: ORIGIN + path, method: 'GET', mode } }))!.text();
  return { state, all, send, get };
}

test('서비스 워커: 설치 때는 core만, warm을 받으면 나머지를 받고 예전 저장분을 지운다', async () => {
  const w = await worker({ 'sh-precache-v1': { '/manifest.webmanifest': 'old manifest' }, 'sh-fonts': { '/_astro/a.woff2': 'font a' }, 'other-app': { '/x': 'x' } });
  await w.send('install', {});
  assert.deepEqual(w.state.requests, ['/', '/en/', '/manifest.webmanifest']);
  // 이름이 그대로인 파일은 예전 저장분이 남아 있어도 이 버전의 것이 나온다
  assert.equal(await w.get('/manifest.webmanifest'), 'new /manifest.webmanifest');
  await w.send('message', { data: 'warm' });
  assert.deepEqual(w.state.requests.slice(3), ['/terms/fip/', '/en/terms/fip/'], '글꼴은 예전 저장분에서 옮겨 담는다');
  assert.deepEqual([...w.all.keys()].sort(), ['other-app', 'sh-fonts-f2', 'sh-precache-v2']);
});

test('서비스 워커: 받다가 끊기면 예전 저장분을 지우지 않는다', async () => {
  const w = await worker({ 'sh-precache-v1': { '/terms/fip/': 'old fip' } });
  await w.send('install', {});
  w.state.online = false;
  await w.send('message', { data: 'warm' });
  assert.ok(w.all.has('sh-precache-v1'));
  assert.equal(await w.get('/terms/fip/', 'navigate'), 'old fip');
});

test('서비스 워커: 오프라인에서 저장한 페이지, 끝의 /를 빠뜨린 주소, 없는 주소를 연다', async () => {
  const w = await worker();
  await w.send('install', {});
  await w.send('message', { data: 'warm' });
  w.state.online = false;
  assert.equal(await w.get('/terms/fip/?utm=x', 'navigate'), 'new /terms/fip/');
  assert.equal(await w.get('/terms/fip', 'navigate'), 'new /terms/fip/');
  assert.equal(await w.get('/nope/', 'navigate'), 'new /');
  assert.equal(await w.get('/en/nope/', 'navigate'), 'new /en/');
});

test('서비스 워커: 페이지는 온라인이면 새로 받고 쿼리를 뺀 주소 하나로 저장한다', async () => {
  const w = await worker({ 'sh-precache-v2': { '/terms/fip/': 'stale' } });
  assert.equal(await w.get('/terms/fip/?utm=1', 'navigate'), 'new /terms/fip/');
  await w.get('/terms/fip/?utm=2', 'navigate');
  assert.deepEqual([...w.all.get('sh-precache-v2')!.store.keys()], ['https://site.test/terms/fip/']);
});
