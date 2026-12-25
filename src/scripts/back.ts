// 뒤로: 홈이 아닌 페이지의 맨 위 왼쪽 링크(Base.astro)와, iPhone 홈 화면 웹앱의 가장자리 밀기.
// - 사이트 안의 다른 페이지에서 왔으면 브라우저의 뒤로와 같게 이전 페이지로 간다. 스크롤 위치도 브라우저가 되살린다.
// - 밖에서 바로 열었으면(검색, 공유 링크, 앱 바로 가기, 새 탭) 이전 페이지가 사이트 밖이거나 없으니, 링크대로 한 단계 위(용어 → 용어 목록, 주제·용어 목록 → 홈)로 간다.
//   스크립트가 없어도 이 링크로 동작한다.
// 제스처: Safari, 안드로이드(크롬, 설치한 웹앱, 시스템 뒤로), 앱(Capacitor, 네이티브 코드)은 시스템의 뒤로 제스처가 그대로 동작한다.
//   iPhone 홈 화면 웹앱만 시스템 제스처가 이전 페이지가 있을 때만 동작해서, 바로 연 페이지에서는 밀어도 아무 일이 없다.
//   그래서 그곳에서는 왼쪽 가장자리에서 오른쪽으로 민 손가락을 따로 보고, 다 밀면 이 단추와 같은 곳으로 간다.
//   시스템 제스처가 손가락을 가져가면 touchcancel이 오므로 그때는 아무것도 하지 않는다(두 번 돌아가지 않는다).
//   iPad에서는 하지 않는다. 스테이지 매니저를 켜면 왼쪽 가장자리 밀기가 최근 앱을 꺼내는 시스템 제스처라 둘이 번갈아 걸렸다.
//   웹 페이지는 시스템에 이 가장자리를 달라고 할 수 없고(앱은 preferredScreenEdgesDeferringSystemGestures로 한다),
//   스테이지 매니저를 켰는지도 알 수 없다. 그래서 iPad의 가장자리는 시스템에 두고, 뒤로는 단추가 맡는다.
import { isPlainClick } from '../lib/click.ts';

const back = document.querySelector<HTMLAnchorElement>('[data-back]');

function cameFromSite(): boolean {
  try {
    return Boolean(document.referrer) && new URL(document.referrer).origin === location.origin;
  } catch {
    return false;
  }
}

// 이 단추로 한 단계 위에 올라온 페이지, 언어를 바꿔 온 페이지에서는 ‘이전 페이지’가 방금 떠난 아래 페이지나 같은 페이지의 다른 언어다.
// 거기서 history.back()을 하면 제자리를 맴돌므로(용어 ↔ 용어 목록), 그런 페이지에서는 링크대로 한 단계 더 위로 간다.
// 표시는 이 기록 항목(history.state)에 남겨 새로 고쳐도 유지된다.
type BackState = { shUp?: boolean; shFirst?: boolean };
const state = () => (history.state ?? {}) as BackState;
const UP_KEY = 'sh-up';
try {
  // 갈 페이지의 주소를 적어 두고 그 페이지에서만 받는다. 이동이 취소되면(여는 중에 멈춤) 표시가 남아 다음에 연 다른 페이지가 받았다.
  const up = sessionStorage.getItem(UP_KEY);
  if (up) sessionStorage.removeItem(UP_KEY);
  // 이 탭의 첫 칸에도 표시한다. 여기로 돌아왔을 때는 사이트 안에서 왔어도(새 탭으로 연 용어) 뒤로 갈 곳이 없다.
  const marks: BackState = {};
  if (up === location.pathname) marks.shUp = true;
  if (history.length === 1) marks.shFirst = true;
  if (marks.shUp || marks.shFirst) history.replaceState({ ...state(), ...marks }, '');
} catch {}
const arrivedByUp = () => Boolean(state().shUp);
const markUp = (href: string) => {
  try {
    sessionStorage.setItem(UP_KEY, new URL(href, location.href).pathname);
  } catch {}
};
// 새 탭으로 연 언어 링크(Ctrl·⌘ 클릭)는 표시하지 않는다. 표시가 이 탭에 남아 이 탭의 다음 페이지가 ‘위로 온 페이지’가 됐다.
document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (isPlainClick(e)) markUp(a.href);
  }),
);

// 본문으로 건너뛰기(Base.astro): 주소에 #main을 붙여 기록 칸을 하나 더 만들지 않고 본문으로 초점만 옮긴다
// (그 칸이 생기면 위의 history.back()이 같은 페이지로 돌아갔다). 넓은 화면에서 검색 결과가 본문 자리에 나와 있으면 결과로 간다.
document.querySelector<HTMLAnchorElement>('[data-skip]')?.addEventListener('click', (e) => {
  if (!isPlainClick(e)) return;
  const main = document.getElementById('main');
  const results = document.getElementById('results');
  const target = main?.offsetParent || !results || results.hidden ? main : results;
  if (!target) return;
  e.preventDefault();
  target.tabIndex = -1;
  target.focus();
  target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
});

// 이 탭에 이전 칸이 있는지. history.length는 앞쪽(앞으로 가기) 칸까지 세므로, 첫 칸으로 돌아온 페이지에서는 1보다 커도 뒤로 갈 곳이 없다.
// Navigation API로 알고, 없는 브라우저에서는 첫 칸 표시로 안다.
const hasPrevious = () =>
  (window as { navigation?: { canGoBack?: boolean } }).navigation?.canGoBack ?? (history.length > 1 && !state().shFirst);
const canGoBackInSite = () => cameFromSite() && !arrivedByUp() && hasPrevious();

back?.addEventListener('click', (e) => {
  // 새 탭·새 창으로 여는 클릭은 브라우저에 맡긴다.
  if (!isPlainClick(e)) return;
  if (canGoBackInSite()) {
    e.preventDefault();
    history.back();
  } else {
    markUp(back.href);
  }
});

/** 가장자리 밀기가 시작돼야 하는 왼쪽 띠(px). iOS의 시스템 제스처와 같은 폭이다. */
const EDGE = 24;
/** 이만큼 밀고 떼면 돌아간다(px). */
const COMMIT = 72;

// iPad는 사용자 에이전트에 iPhone이 없다(iPadOS는 Mac처럼, 예전 iPad는 iPad로 알린다).
const onIPhone = /iPhone|iPod/.test(navigator.userAgent);
// 홈 화면 웹앱. 앱(Capacitor)의 웹뷰는 navigator.standalone이 없어서 여기 들지 않는다.
const homeScreenApp = (navigator as { standalone?: boolean }).standalone === true;

if (onIPhone && homeScreenApp) {
  const main = document.getElementById('main');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let start: { x: number; y: number; id: number } | null = null;
  let dx = 0;

  // 민 만큼 본문을 오른쪽으로 조금 따라 보낸다(최대 80px). 손을 떼고 돌아가지 않으면 제자리로 돌린다.
  const follow = (x: number) => {
    if (!main || still.matches) return;
    main.style.transition = 'none';
    main.style.transform = x > 0 ? `translateX(${Math.min(x, 160) / 2}px)` : '';
  };
  const settle = (animate: boolean) => {
    if (!main) return;
    main.style.transition = animate ? 'transform .18s ease-out' : '';
    main.style.transform = '';
  };
  const stop = () => {
    start = null;
    settle(true);
  };
  // 이동이 안 되면(오프라인, 취소) 본문이 밀린 채 남지 않게 잠시 뒤 제자리로 돌린다. 이동하면 이 페이지는 사라진다.
  const settleLater = () => window.setTimeout(() => settle(true), 600);

  addEventListener(
    'touchstart',
    (e) => {
      // 미는 중에 다른 손가락이 닿으면 그만둔다. 본문도 제자리로 돌린다.
      if (start) stop();
      const t = e.touches[0];
      if (e.touches.length !== 1 || t.clientX > EDGE) return;
      // 찾기 화면이나 설치 안내가 열려 있으면 그쪽 손짓이다.
      if (document.body.hasAttribute('data-search-open') || document.querySelector('dialog[open]')) return;
      // 갈 곳이 없다(바로 연 홈).
      if (!back && !canGoBackInSite()) return;
      start = { x: t.clientX, y: t.clientY, id: t.identifier };
      dx = 0;
    },
    { passive: true },
  );

  addEventListener(
    'touchmove',
    (e) => {
      if (!start) return;
      const t = Array.from(e.changedTouches).find((c) => c.identifier === start!.id);
      if (!t) return;
      dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      // 세로로 더 움직였으면 스크롤이다.
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        stop();
        return;
      }
      follow(dx);
    },
    { passive: true },
  );

  addEventListener(
    'touchend',
    () => {
      if (!start) return;
      const go = dx >= COMMIT;
      start = null;
      if (!go) {
        settle(true);
        return;
      }
      if (canGoBackInSite()) history.back();
      else if (back) {
        markUp(back.href); // 단추로 올라간 것과 같다. 표시가 없으면 다음 뒤로가 방금 떠난 페이지로 돌아온다.
        location.href = back.href;
      }
      settleLater();
    },
    { passive: true },
  );

  addEventListener('touchcancel', stop, { passive: true });
  // 뒤로 간 페이지가 저장본(bfcache)에서 돌아오면 밀던 자리에 멈춰 있지 않게 한다.
  addEventListener('pageshow', (e) => {
    if (e.persisted) settle(false);
  });
}
