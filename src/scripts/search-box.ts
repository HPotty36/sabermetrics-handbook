// 검색.
// - 넓은 화면: 왼쪽 단 입력란에 검색어를 넣으면 본문 자리에 맞는 용어가 나온다. 지우면 보던 자리로 돌아간다.
// - 폰: 아래쪽 알약의 찾기 단추를 누르면 알약이 입력란과 닫기 단추로 바뀌고(iOS 26처럼 아래쪽), 용어 목록이 그 위로 화면을 덮는다.
//   검색어를 넣으면 목록을 거른다. 키보드가 올라오면 입력란도 키보드 위로 올린다.
import { ALL_CATS, norm, search, type SearchEntry } from '../lib/search.ts';

const entries: SearchEntry[] = JSON.parse(document.getElementById('search-index')!.textContent!);
const input = document.getElementById('q') as HTMLInputElement;
const results = document.getElementById('results')!;
const list = results.querySelector<HTMLUListElement>('.hits')!;
const rows = new Map(Array.from(list.querySelectorAll<HTMLLIElement>('li[data-id]'), (li) => [li.dataset.id!, li]));
const empty = results.querySelector<HTMLElement>('.empty')!;
const status = results.querySelector<HTMLElement>('[role="status"]')!;
// 찾기 화면을 여는 단추(아래쪽 알약). 닫으면 초점을 여기로 돌려준다.
const openButtons = Array.from(document.querySelectorAll<HTMLElement>('[data-open-search]'));
// 찾기 화면이 열린 동안 그 뒤에 있는 것(본문, 메뉴, 설정, 아래쪽 알약). 키보드와 스크린 리더가 닿지 않게 inert로 둔다.
const behind = Array.from(document.querySelectorAll<HTMLElement>('[data-skip], .rail-nav, .prefs, .main, .dock'));
/** 폰 레이아웃인지(찾기 화면이 있는 쪽). 넓은 화면은 왼쪽 단의 입력란을 쓴다. */
const narrowQuery = matchMedia('(max-width:1023px)');
const wide = () => !narrowQuery.matches;

const find = (q: string) => search(entries, { q, level: 0, cat: ALL_CATS });

type SheetState = { shSearch?: boolean; q?: string; shN?: number };

// 기록 칸의 차례. 칸마다 처음 생길 때 번호(sessionStorage의 다음 번호)를 붙이고, 마지막으로 있던 칸의 번호를 적어 둔다.
// 넓은 화면에서 찾기 화면 칸에 들어왔을 때 뒤로 왔는지 앞으로 왔는지 가르는 데 쓴다(그 칸을 온 쪽으로 건너뛴다).
// 번호는 만든 순서대로 늘고, 새 칸은 늘 지금 칸 바로 뒤에 생기므로(그 뒤의 칸은 지워진다) 기록 속 순서와 번호 순서가 같다.
const SEQ_KEY = 'sh-seq';
const POS_KEY = 'sh-pos';
function nextSeq(): number | undefined {
  try {
    const n = Number(sessionStorage.getItem(SEQ_KEY) ?? 0) + 1;
    sessionStorage.setItem(SEQ_KEY, String(n));
    return n;
  } catch {
    return undefined;
  }
}
/**
 * 지금 칸에 들어왔다고 적고, 앞서 있던 칸과 견준 방향을 준다. −1 뒤로, 1 앞으로, 0 모름(번호를 적을 수 없음),
 * null 이미 이 칸에 있었음(같은 칸을 새로 고쳤거나, 이 칸을 두 번 알렸다).
 */
type Dir = -1 | 0 | 1 | null;
function arrive(): Dir {
  const here = (history.state as SheetState | null)?.shN;
  if (here === undefined) return 0;
  try {
    const from = Number(sessionStorage.getItem(POS_KEY));
    sessionStorage.setItem(POS_KEY, String(here));
    return !from ? 0 : here === from ? null : here < from ? -1 : 1;
  } catch {
    return 0;
  }
}
/**
 * 지금 칸보다 큰 번호가 나갔는지. 나갔으면 이 칸 다음에(앞으로 가기 쪽에) 칸이 있다. 이전 칸에서 새 칸이 생겼다면 이 칸은 지워졌을 테니,
 * 이 칸이 남아 있는 동안 나간 번호는 모두 이 칸 다음 칸의 것이다. 새 탭으로 연 결과나 열리기 전에 취소한 결과는 이 탭의 번호를 쓰지 않는다.
 */
function hasLater(): boolean {
  const here = (history.state as SheetState | null)?.shN;
  try {
    return here !== undefined && Number(sessionStorage.getItem(SEQ_KEY)) > here;
  } catch {
    return false;
  }
}
// 이 페이지의 칸에 번호가 없으면 붙인다(새로 연 페이지). 뒤로·앞으로·새로 고침으로 온 칸은 번호가 그대로 있다.
if ((history.state as SheetState | null)?.shN === undefined) {
  const n = nextSeq();
  if (n !== undefined) {
    try {
      history.replaceState({ ...(history.state ?? {}), shN: n }, '');
    } catch {}
  }
}

let open = false; // 폰의 검색 화면이 열려 있는지
let shown = false; // 결과 목록이 보이는지
let inPlace = false; // 결과가 본문 자리에 나와 있는지(넓은 화면). 폰의 검색 화면은 본문 위를 덮으므로 스크롤을 건드리지 않는다.
let scrollBefore = 0;
let drawn = ''; // 지금 그려 둔 결과의 검색어(정규화한 것)
let emptyTimer = 0;

/** @param typing 글자를 치는 중에 부르면 'composing'(한글 조합 중) 또는 'typed'. 그 밖(열기, 닫기, 돌아옴)에는 비운다. */
function render(typing?: 'composing' | 'typed') {
  clearTimeout(emptyTimer);
  const q = input.value.trim();
  const nq = norm(q);
  // 구두점만 있으면(‘-’, ‘|’) 검색어가 없는 것과 같다. 넓은 화면에서 본문을 용어 전체 목록으로 바꾸지 않는다.
  const hasQuery = Boolean(nq);
  const found = find(q);
  // 한글을 조합하는 중(‘ㅂ’)에는 맞는 게 없다는 말이 깜박이지 않게 앞의 결과를 그대로 둔다.
  // Safari는 한글을 칠 때 조합 중이라고 알려 주지 않으므로(WebKit 274700), 한글로 끝나는 검색어는 잠깐 멈춘 뒤에 알린다.
  if (typing && hasQuery && found.length === 0) {
    if (typing === 'composing') return;
    if (/[ㄱ-ㆎ가-힣]$/.test(q)) {
      emptyTimer = window.setTimeout(render, 400);
      return;
    }
  }

  const show = open || hasQuery;
  if (show !== shown) {
    shown = show;
    results.hidden = !show;
    document.body.toggleAttribute('data-searching', show);
    // 넓은 화면에서는 결과가 본문 자리에 나오므로 맨 위로 올렸다가, 닫으면 보던 자리로 돌려놓는다.
    if (show) {
      inPlace = !open;
      if (inPlace) {
        scrollBefore = window.scrollY;
        window.scrollTo(0, 0);
      }
    } else if (inPlace) {
      window.scrollTo(0, scrollBefore);
    }
  }
  // 검색어가 바뀌면 맨 위부터 보인다. 예전에는 목록을 내려 둔 채 검색어를 바꾸면 맨 앞의 결과가 화면 위로 숨었다.
  // 같은 검색어로 다시 그릴 때(뒤로 와서 저장본에서 돌아왔을 때)는 보던 자리를 그대로 둔다.
  if (show && nq !== drawn) {
    results.scrollTop = 0;
    if (inPlace) window.scrollTo(0, 0);
  }
  drawn = nq;
  if (!show) return;

  const ids = new Set(found.map((e) => e.id));
  for (const e of found) list.append(rows.get(e.id)!);
  for (const [id, li] of rows) li.hidden = !ids.has(id);
  list.hidden = found.length === 0;
  empty.hidden = found.length > 0;
  empty.textContent = (results.dataset.noMatch ?? '').replace('{q}', () => q); // 함수로 넣어야 검색어의 $&, $'가 글자 그대로 나온다
  status.textContent = found.length ? (results.dataset.found ?? '').replace('{n}', String(found.length)) : empty.textContent;
}

// 키보드 높이. 화면 아래에 붙은 입력란을 키보드 위로 올린다(브라우저가 키보드만큼 화면을 줄여 주지 않을 때).
const viewport = window.visualViewport;
function syncKeyboard() {
  const kb = open && viewport ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) : 0;
  document.documentElement.style.setProperty('--kb', `${Math.round(kb)}px`);
}
viewport?.addEventListener('resize', syncKeyboard);
viewport?.addEventListener('scroll', syncKeyboard);

// 찾기 화면이 열린 동안: 뒤의 페이지는 inert, 여는 단추는 aria-expanded. 넓은 화면에는 찾기 화면이 없으므로 풀어 둔다
// (폰에서 열고 태블릿을 돌린 경우).
function syncSheet() {
  const covered = open && !wide();
  for (const el of behind) el.inert = covered;
  for (const b of openButtons) b.setAttribute('aria-expanded', String(open));
}
// 태블릿을 돌리거나 창 폭을 바꿔 두 배치를 오갈 때.
narrowQuery.addEventListener('change', () => {
  if (wide()) {
    // 넓은 화면에는 닫기 단추가 없어서, 열린 채로 두면 본문이 숨은 채 돌아갈 길이 안 보였다.
    if (open) close();
  } else if (!open && input.value) {
    // 폰 배치에서는 입력란이 숨는다. 결과만 본문 자리에 남지 않게 검색을 지우고 보던 자리로 돌아간다.
    input.value = '';
    render();
  }
  syncSheet();
});

// 닫을 때 초점을 돌려줄 곳. 단추로 열었으면 그 단추, ‘/’로 열었으면 그때 초점이 있던 곳이다.
let returnTo: HTMLElement | null = null;
// 마지막 조작이 키보드로 옮겨 다니기였는지. 닫은 뒤 돌려준 초점의 테두리는 그때만 보인다
// (손가락으로 ×를 누르거나 시스템 뒤로로 닫은 뒤 단추에 테두리가 남지 않게). 글자를 치는 것은 세지 않는다(폰의 화면 키보드).
let byKeyboard = false;
document.addEventListener('keydown', (e) => {
  if (/^(Tab|Escape|Enter| |Arrow\w+)$/.test(e.key)) byKeyboard = true;
}, true);
document.addEventListener('pointerdown', () => (byKeyboard = false), true);

function openSheet(from?: HTMLElement | null) {
  // 시스템 뒤로(안드로이드 단추·제스처)가 페이지를 떠나지 않고 이 화면을 닫도록 기록에 한 칸을 넣는다.
  if (!open && !(history.state as { shSearch?: boolean } | null)?.shSearch) {
    history.pushState({ ...(history.state ?? {}), shSearch: true, shN: nextSeq() }, '');
    arrive();
  }
  const active = document.activeElement;
  returnTo = from ?? (active instanceof HTMLElement && active !== document.body && active !== input ? active : null);
  open = true;
  document.body.toggleAttribute('data-search-open', true);
  syncSheet();
  // iOS는 누른 순간에 바로 focus해야 키보드가 올라온다.
  input.focus();
  render();
  results.scrollTop = 0;
  syncKeyboard();
}

// 닫기 단추와 Esc: 넣어 둔 기록 한 칸을 되돌린다. 실제로 닫는 일은 popstate에서 한다.
function close() {
  if (open && (history.state as { shSearch?: boolean } | null)?.shSearch) history.back();
  else shut();
}

function shut() {
  const wasOpen = open;
  input.value = '';
  open = false;
  document.body.toggleAttribute('data-search-open', false);
  syncSheet();
  input.blur();
  render();
  syncKeyboard();
  // 초점을 연 단추로 돌려준다. 다시 연 화면(뒤로 와서 새로 읽은 페이지)은 연 단추가 없으니 찾기 단추로.
  const to = returnTo?.isConnected ? returnTo : openButtons[0];
  returnTo = null;
  if (wasOpen && !wide() && to) to.focus({ preventScroll: true, focusVisible: byKeyboard } as FocusOptions);
}

openButtons.forEach((b) => b.addEventListener('click', () => openSheet(b)));
document.querySelectorAll('[data-close-search]').forEach((b) => b.addEventListener('click', close));

// 검색 화면의 기록 칸에 검색어를 적어 둔다. 다른 페이지에 갔다가 뒤로 와서 화면을 다시 열 때 쓴다.
// 글자마다 적지 않고 입력이 멈춘 뒤 한 번 적는다. Safari는 replaceState를 짧은 시간에 너무 많이 부르면 오류를 던진다
// (한글은 자모마다 input이 온다). 적지 못해도 검색은 그대로 되도록 결과를 먼저 그리고, 오류는 삼킨다.
let saveTimer = 0;
function saveQuery() {
  clearTimeout(saveTimer);
  saveTimer = 0;
  removeEventListener('beforeunload', flushQuery);
  if (!open || !(history.state as SheetState | null)?.shSearch) return;
  try {
    history.replaceState({ ...history.state, q: input.value }, '');
  } catch {}
}
const saveLater = () => {
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(saveQuery, 400);
  // 새로 고침은 pagehide 때 적은 것이 남지 않아서(Chromium은 그때 바뀐 기록 칸을 버린다) 떠나기 직전에 적는다.
  // 기다리는 동안에만 붙인다(beforeunload가 늘 붙어 있으면 뒤로 가기 저장본에 들지 못하는 브라우저가 있다).
  addEventListener('beforeunload', flushQuery);
};
input.addEventListener('input', (e) => {
  render((e as InputEvent).isComposing ? 'composing' : 'typed');
  saveLater();
});
input.addEventListener('compositionend', () => render('typed'));
// 결과를 눌러 다른 페이지로 갈 때는 기다리지 않고 바로 적는다.
results.addEventListener('click', saveQuery);
// 기다리는 중에 페이지를 떠나거나 숨기면(새로 고침, 탭 바꾸기. iOS는 뒤에 둔 탭을 버렸다가 새로 읽는다) 그때 적는다.
function flushQuery() {
  if (saveTimer) saveQuery();
}
window.addEventListener('pagehide', flushQuery);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') flushQuery();
});

input.addEventListener('keydown', (e) => {
  if (e.isComposing) return;
  if (e.key === 'Enter') {
    const first = find(input.value)[0];
    if (norm(input.value) && first) {
      saveQuery();
      input.blur();
      location.href = first.href;
    }
  } else if (e.key === 'Escape' && !open) {
    // 넓은 화면: 검색어를 지우고 보던 자리로 돌아간다. 초점은 입력란에 둔다.
    e.preventDefault();
    input.value = '';
    render();
  }
});

// 찾기 화면이 열려 있으면 Esc는 어디서 눌러도 닫는다(결과로 옮긴 초점, 뒤로 와서 다시 연 화면).
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && open && !e.isComposing && !e.defaultPrevented) {
    e.preventDefault();
    close();
  }
});

// ‘/’를 누르면 찾기로 간다. 넓은 화면은 왼쪽 단의 입력란, 폰 레이아웃은 찾기 화면을 연다(입력란이 숨어 있다).
document.addEventListener('keydown', (e) => {
  const t = e.target as HTMLElement;
  if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
  if (document.querySelector('dialog[open]')) return; // 앱 설치 안내가 떠 있으면 그 뒤에서 찾기를 열지 않는다.
  e.preventDefault();
  if (wide() || open) input.focus();
  else openSheet();
});

// 기록 칸이 ‘검색 화면’인데 화면이 닫혀 있으면 다시 연다(뒤로 와서 페이지를 새로 읽었을 때, 앞으로 가기로 그 칸에 들어왔을 때).
// 넓은 화면에는 그 화면이 없으므로(폰에서 열고 태블릿을 돌린 경우) 그 칸을 온 쪽으로 건너뛴다. 그대로 두면 뒤로를 한 번 더 눌러야 했다.
// 예전에는 늘 뒤로 건너뛰어서, 앞으로 가기로 들어오면 다시 뒤로 튕겨 그 칸 너머로 앞으로 갈 수 없었다.
function skip(dir: -1 | 0 | 1) {
  // 앞쪽에 칸이 없으면 앞으로 가도 제자리라 아무것도 안 보이는 칸에 남는다. 그때는 온 곳으로 돌아간다.
  // 앞쪽 칸이 있는지는 Navigation API로 알고, 없는 브라우저(Safari·Firefox 일부)에서는 칸 번호로 안다(hasLater).
  const canForward = (window as { navigation?: { canGoForward?: boolean } }).navigation?.canGoForward;
  const ahead = canForward ?? hasLater();
  if (dir > 0 && ahead) history.forward();
  else history.back();
}
function reopen(st: SheetState, dir: Dir) {
  if (wide()) {
    if (dir === null) render();
    else skip(dir);
    return;
  }
  // 키보드는 올리지 않는다(누른 순간이 아니면 iOS는 focus로 키보드를 올리지 않고, 결과 목록이 먼저 보이는 게 낫다).
  input.value = st.q ?? '';
  returnTo = null;
  open = true;
  document.body.toggleAttribute('data-search-open', true);
  syncSheet();
  render();
  syncKeyboard();
}

window.addEventListener('popstate', () => {
  const dir = arrive();
  const st = history.state as SheetState | null;
  if (open && !st?.shSearch) shut();
  else if (!open && st?.shSearch) reopen(st, dir);
});

// 뒤로 가기로 저장된 페이지가 돌아오면 떠날 때의 검색 화면과 검색어대로 다시 그린다.
// 넓은 화면에서 찾기 화면 칸으로 돌아왔으면 위와 같이 건너뛴다.
window.addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  const dir = arrive();
  const st = history.state as SheetState | null;
  if (st?.shSearch && dir === null) nextSeq(); // 사이트 밖에 다녀왔다(아래 첫 읽기와 같다).
  if (st?.shSearch && wide() && dir !== null) skip(dir);
  else render();
});

// 검색 화면에서 용어를 열었다가 뒤로 왔는데 브라우저가 페이지를 새로 읽었으면(뒤로 가기 저장본이 없을 때),
// 기록 칸은 아직 ‘검색 화면’이다. 떠날 때처럼 화면을 다시 연다.
const back = history.state as SheetState | null;
const dir = arrive();
// 처음 읽은 칸이 이미 있던 칸(dir === null: 이 칸을 새로 고쳤거나, 사이트 밖에서 돌아왔다)이면, 넓은 화면에서는 뒤로 건너뛴다.
// 두 번 알릴 일이 없는 첫 읽기라서 그렇다. popstate와 pageshow에서는 null을 ‘이미 처리함’으로 보고 그대로 둔다.
// 사이트 밖의 페이지는 번호를 붙이지 못하므로, 거기서 뒤로 돌아왔으면 대신 번호를 하나 쓴다. 그래야 이 칸 앞쪽에 칸이 있는 것을 안다(hasLater).
if (back?.shSearch && dir === null) {
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (nav?.type === 'back_forward') nextSeq();
}
if (back?.shSearch) reopen(back, dir ?? -1);
else render();
