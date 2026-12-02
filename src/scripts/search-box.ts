// 검색.
// - 넓은 화면: 왼쪽 단 입력란에 검색어를 넣으면 본문 자리에 맞는 용어가 나온다. 지우면 보던 자리로 돌아간다.
// - 폰: 아래쪽 알약의 찾기 단추를 누르면 알약이 입력란과 닫기 단추로 바뀌고(iOS 26처럼 아래쪽), 용어 목록이 그 위로 화면을 덮는다.
//   검색어를 넣으면 목록을 거른다. 키보드가 올라오면 입력란도 키보드 위로 올린다.
import { ALL_CATS, search, type SearchEntry } from '../lib/search.ts';

const entries: SearchEntry[] = JSON.parse(document.getElementById('search-index')!.textContent!);
const input = document.getElementById('q') as HTMLInputElement;
const results = document.getElementById('results')!;
const list = results.querySelector<HTMLUListElement>('.hits')!;
const rows = new Map(Array.from(list.querySelectorAll<HTMLLIElement>('li[data-id]'), (li) => [li.dataset.id!, li]));
const empty = results.querySelector<HTMLElement>('.empty')!;
const status = results.querySelector<HTMLElement>('[role="status"]')!;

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

function render(composing = false) {
  const q = input.value.trim();
  const found = find(q);
  // 한글을 조합하는 중(‘ㅂ’)에는 맞는 게 없다는 말이 깜박이지 않게 앞의 결과를 그대로 둔다.
  if (composing && q && found.length === 0) return;

  const show = open || Boolean(q);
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
  if (!show) return;

  const ids = new Set(found.map((e) => e.id));
  for (const e of found) list.append(rows.get(e.id)!);
  for (const [id, li] of rows) li.hidden = !ids.has(id);
  list.hidden = found.length === 0;
  empty.hidden = found.length > 0;
  empty.textContent = (results.dataset.noMatch ?? '').replace('{q}', q);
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

function openSheet() {
  // 시스템 뒤로(안드로이드 단추·제스처)가 페이지를 떠나지 않고 이 화면을 닫도록 기록에 한 칸을 넣는다.
  if (!open && !(history.state as { shSearch?: boolean } | null)?.shSearch) {
    history.pushState({ ...(history.state ?? {}), shSearch: true, shN: nextSeq() }, '');
    arrive();
  }
  open = true;
  document.body.toggleAttribute('data-search-open', true);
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
  input.value = '';
  open = false;
  document.body.toggleAttribute('data-search-open', false);
  input.blur();
  render();
  syncKeyboard();
}

document.querySelectorAll('[data-open-search]').forEach((b) => b.addEventListener('click', openSheet));
document.querySelectorAll('[data-close-search]').forEach((b) => b.addEventListener('click', close));

// 검색 화면의 기록 칸에 검색어를 적어 둔다. 다른 페이지에 갔다가 뒤로 와서 화면을 다시 열 때 쓴다.
// 글자마다 적지 않고 입력이 멈춘 뒤 한 번 적는다. Safari는 replaceState를 짧은 시간에 너무 많이 부르면 오류를 던진다
// (한글은 자모마다 input이 온다). 적지 못해도 검색은 그대로 되도록 결과를 먼저 그리고, 오류는 삼킨다.
let saveTimer = 0;
function saveQuery() {
  clearTimeout(saveTimer);
  if (!open || !(history.state as SheetState | null)?.shSearch) return;
  try {
    history.replaceState({ ...history.state, q: input.value }, '');
  } catch {}
}
const saveLater = () => {
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(saveQuery, 400);
};
input.addEventListener('input', (e) => {
  render((e as InputEvent).isComposing);
  saveLater();
});
input.addEventListener('compositionend', () => render());
// 결과를 눌러 다른 페이지로 갈 때는 기다리지 않고 바로 적는다.
results.addEventListener('click', saveQuery);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.isComposing) {
    const first = find(input.value)[0];
    if (input.value.trim() && first) {
      saveQuery();
      input.blur();
      location.href = first.href;
    }
  } else if (e.key === 'Escape') {
    close();
  }
});

// 넓은 화면에서 ‘/’를 누르면 검색창으로 간다.
document.addEventListener('keydown', (e) => {
  const t = e.target as HTMLElement;
  if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
  e.preventDefault();
  input.focus();
});

// 기록 칸이 ‘검색 화면’인데 화면이 닫혀 있으면 다시 연다(뒤로 와서 페이지를 새로 읽었을 때, 앞으로 가기로 그 칸에 들어왔을 때).
// 넓은 화면에는 그 화면이 없으므로(폰에서 열고 태블릿을 돌린 경우) 그 칸을 온 쪽으로 건너뛴다. 그대로 두면 뒤로를 한 번 더 눌러야 했다.
// 예전에는 늘 뒤로 건너뛰어서, 앞으로 가기로 들어오면 다시 뒤로 튕겨 그 칸 너머로 앞으로 갈 수 없었다.
const wide = () => !matchMedia('(max-width:1023px)').matches;
function skip(dir: -1 | 0 | 1) {
  // 앞쪽에 칸이 없으면(Navigation API로 알 수 있을 때) 앞으로 가도 제자리이므로 온 곳으로 돌아간다.
  const canForward = (window as { navigation?: { canGoForward?: boolean } }).navigation?.canGoForward;
  if (dir > 0 && canForward !== false) history.forward();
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
  open = true;
  document.body.toggleAttribute('data-search-open', true);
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
  if ((history.state as SheetState | null)?.shSearch && wide() && dir !== null) skip(dir);
  else render();
});

// 검색 화면에서 용어를 열었다가 뒤로 왔는데 브라우저가 페이지를 새로 읽었으면(뒤로 가기 저장본이 없을 때),
// 기록 칸은 아직 ‘검색 화면’이다. 떠날 때처럼 화면을 다시 연다.
const back = history.state as SheetState | null;
const dir = arrive();
if (back?.shSearch) reopen(back, dir);
else render();
