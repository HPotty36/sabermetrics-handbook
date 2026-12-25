// 읽은 진도(2-B): 읽은 용어를 이 브라우저에만 적어 두고(localStorage sh-read), 주제의 선에 칠한다. 어디로도 보내지 않는다.
// - 읽음의 기준: 용어 페이지를 연 것만으로는 세지 않는다. 본문 끝([data-read-mark])에 닿은 채로 10초가 지나면 읽음이다.
//   끝에 닿았다는 것은 끝이 화면에 보이거나, 그보다 아래(관련 용어, 출처)를 보고 있다는 뜻이다.
//   한국어와 영어는 용어 id가 같아서 같은 기록을 쓴다.
// - 칠하기: 첫 화면 전에는 Base.astro의 shMarkLine이 선마다 칠한다. 여기서는 기록이 바뀌었을 때(다른 탭, 지우기)와
//   뒤로 가기로 저장본(bfcache)에서 돌아왔을 때 다시 칠한다.
// - 지우기: 주제 페이지 맨 아래의 ‘읽은 기록 지우기’([data-read-clear]). 기록이 있을 때만 보인다.
const KEY = 'sh-read';
const DWELL_MS = 10_000;

declare function shMarkLine(ol: Element): void;

function load(): string[] {
  try {
    return (localStorage.getItem(KEY) ?? '').split(' ').filter(Boolean);
  } catch {
    return [];
  }
}

function save(ids: string[]) {
  try {
    if (ids.length) localStorage.setItem(KEY, ids.join(' '));
    else localStorage.removeItem(KEY);
  } catch {}
}

function repaint() {
  document.querySelectorAll('[data-progress]').forEach((ol) => shMarkLine(ol));
  syncClear();
}

// 지우기 단추: 기록이 있을 때만 보인다. 지우면 단추 자리에 ‘지웠어요’를 적는다.
const clear = document.querySelector<HTMLButtonElement>('[data-read-clear]');
const cleared = document.querySelector<HTMLElement>('[data-read-cleared]');
function syncClear() {
  if (!clear) return;
  clear.hidden = load().length === 0;
  // 다른 탭에서 다시 읽었거나 뒤로 가기로 돌아와 단추가 다시 보이면 ‘지웠어요’는 맞지 않는다.
  if (!clear.hidden && cleared) cleared.hidden = true;
}
clear?.addEventListener('click', () => {
  save([]);
  repaint();
  if (cleared) {
    cleared.hidden = false;
    // 누른 단추가 사라지므로 초점을 알림 글로 옮긴다(키보드로 누른 사람이 맨 위로 튕기지 않게).
    cleared.focus();
  }
});
syncClear();

addEventListener('storage', (e) => {
  if (e.key === KEY || e.key === null) repaint();
});
addEventListener('pageshow', (e) => {
  if (e.persisted) repaint();
});

// 용어 페이지: 본문 끝까지 오고 충분히 머물렀으면 읽음으로 적는다.
const id = document.body.dataset.term;
const mark = document.querySelector('[data-read-mark]');
if (id && mark && 'IntersectionObserver' in window) {
  // 끝에 닿는 순간부터 시계를 재고, 끝보다 위로 돌아가면 시계를 멈춘다. 끝에 머문 시간이 이어서 10초여야 한다.
  // 예전에는 ‘연 지 10초’와 ‘지금 끝이 보임’을 따로 봐서, 9초 동안 위에 있다가 끝으로 내리면 1초 만에 읽음이 됐다.
  // 본문이 안 보이는 동안(폰의 찾기 화면이 덮었거나, 다른 탭을 볼 때)은 세지 않는다.
  let atEnd = false;
  let timer = 0;
  const tick = () => {
    const reading = atEnd && document.visibilityState === 'visible' && !document.body.hasAttribute('data-search-open') && !load().includes(id);
    if (reading && !timer) {
      timer = window.setTimeout(() => {
        timer = 0;
        const ids = load();
        if (!ids.includes(id)) save([...ids, id]);
      }, DWELL_MS);
    } else if (!reading && timer) {
      clearTimeout(timer);
      timer = 0;
    }
  };
  // 화면 위쪽을 아주 넓게 잡아서(rootMargin), 끝이 화면에 보이거나 화면 위로 지나갔으면 ‘겹침’이다.
  // 그러면 끝에 닿고 벗어나는 일이 늘 화면 아래 가장자리를 지나므로, 맨 아래에서 맨 위로 한 번에 뛰어도 알림이 온다.
  new IntersectionObserver(
    (entries) => {
      atEnd = entries[entries.length - 1].isIntersecting;
      tick();
    },
    { rootMargin: '1000000px 0px 0px 0px' },
  ).observe(mark);
  new MutationObserver(tick).observe(document.body, { attributes: true, attributeFilter: ['data-search-open'] });
  document.addEventListener('visibilitychange', tick);
  // 다른 탭에서 기록을 지웠으면 여기서 다시 읽은 것도 다시 센다.
  addEventListener('storage', (e) => {
    if (e.key === KEY || e.key === null) tick();
  });
}
