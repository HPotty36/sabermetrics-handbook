// 검색과 필터. 빌드 때 색인을 만들고, 브라우저에서 같은 함수로 거른다.

/** 분야 고르기에서 ‘전체’를 뜻하는 값. 화면에 보이는 이름은 i18n.ts에 있다. */
export const ALL_CATS = '전체';

/** 빼기 기호(−), 엔 대시(–), 엠 대시(—). 하이픈(-)과 같게 본다(K-BB%의 한국어 이름 ‘삼진 비율 − 볼넷 비율’). */
const DASHES = /[−–—]/g;

/**
 * 대소문자, 공백, 구두점을 무시한다. %와 +는 남긴다(ERA와 ERA+, K와 K%는 다른 용어다).
 * 끝에 붙은 -도 남긴다(ERA-는 ERA+의 다른 이름이다). 가운데의 -는 지운다(K-BB%와 kbb%는 같다).
 * −, –, —는 -와 같다. 자모로 풀어 적은 한글(macOS 파일 이름에서 복사한 글)과 전각 글자는 보통 글자로 바꾼다(NFKC).
 */
export function norm(s: string): string {
  const t = s.normalize('NFKC').toLowerCase().trim().replace(DASHES, '-');
  // 구두점을 지우면 떨어져 있던 자모가 붙을 수 있어 한 번 더 맞춘다(두 번 해도 결과가 같게).
  const core = t.replace(/[\s\-·.,()/|]/g, '').normalize('NFKC');
  // 구두점만 있고 글자가 없으면(‘.-’, ‘(-’) 빈 문자열이다. 예전에는 ‘-’가 남아서 norm을 두 번 하면 결과가 달랐고,
  // ‘-’는 모든 용어, ‘(-’는 ERA+와 xFIP만 찾았다.
  return core && /[^\s-]-$/.test(t) ? `${core}-` : core;
}

export interface SearchEntry {
  id: string;
  href: string;
  level: number;
  cats: string[];
  /** 정식 이름(약어, 표기, 한국어·영어 이름)을 정규화해 |로 이은 것 */
  name: string;
  /** 별칭을 정규화해 |로 이은 것. 정식 이름보다 뒤에 센다. */
  alias: string;
  /** 이름과 별칭을 띄어쓰기·구두점에서 나눈 낱말을 정규화해 |로 이은 것. 검색어가 한 낱말 안에 들었는지 본다. */
  words: string;
  summary: string;
}

export interface SearchQuery {
  q: string;
  /** 0이면 모든 레벨 */
  level: number;
  /** ALL_CATS면 모든 분야 */
  cat: string;
}

interface Searchable {
  id: string;
  /** 두 언어의 정식 이름 */
  searchNames: string[];
  /** 두 언어의 별칭 */
  searchAliases?: string[];
  level: number;
  cats: string[];
  /** 지금 화면 언어의 한 줄 정의 */
  summary: string;
}

/**
 * 용어 하나의 검색 이름. 두 언어의 이름과 별칭을 모두 넣는다(어느 쪽 화면에서든 ‘ERA’, ‘평균자책점’, ‘earned run’으로 찾는다).
 * 빌드(handbook.ts)와 겹침 검사(validate.ts의 validateSearchNames)가 같이 쓴다.
 */
export function termSearchNames(
  t: { abbr: string; chip: string; ko: string; aliases?: string[] },
  en: { name: string; aliases?: string[] },
): { names: string[]; aliases: string[] } {
  return { names: [t.abbr, t.chip, t.ko, en.name], aliases: [...(t.aliases ?? []), ...(en.aliases ?? [])] };
}

const join = (xs: string[]) => [...new Set(xs.map(norm).filter(Boolean))].join('|');
const SEP = /[\s\-−–—·.,()/|]+/;

export function toSearchEntry(t: Searchable, href: string): SearchEntry {
  return {
    id: t.id,
    href,
    level: t.level,
    cats: t.cats,
    name: join(t.searchNames),
    alias: join(t.searchAliases ?? []),
    words: join([...t.searchNames, ...(t.searchAliases ?? [])].flatMap((n) => n.split(SEP))),
    summary: norm(t.summary),
  };
}

const allNames = (e: SearchEntry) => (e.alias ? `${e.name}|${e.alias}` : e.name).split('|');

/** 조건에 맞는 것 가운데 가장 짧은 것의 길이. 없으면 Infinity. */
const shortest = (xs: string[], ok: (x: string) => boolean) => Math.min(...xs.filter(ok).map((x) => x.length));

/**
 * 검색어가 얼마나 잘 맞는지(r)와, 맞은 이름(낱말) 가운데 가장 짧은 것의 길이(len).
 * r: 0 정식 이름과 똑같음, 1 별칭과 똑같음, 2 이름이 검색어로 시작함,
 * 3 이름의 한 낱말 안에 들어 있음(babip의 bip), 4 띄어쓰기를 지운 이름에만 들어 있음(chase rate의 sera),
 * 5 요약에만 있음, 6 안 맞음.
 * len: r이 같으면 짧은 이름에 맞은 용어가 앞이다(‘walk’는 walk rate의 BB%가 walks and hits per inning pitched의 WHIP보다 앞).
 * 검색어가 이름에서 차지하는 몫이 클수록 찾던 용어일 가능성이 크다.
 */
function rank(e: SearchEntry, nq: string): { r: number; len: number } {
  if (!nq) return { r: 0, len: 0 };
  if (e.name.split('|').includes(nq)) return { r: 0, len: 0 };
  if (e.alias && e.alias.split('|').includes(nq)) return { r: 1, len: 0 };
  const names = allNames(e);
  let len = shortest(names, (n) => n.startsWith(nq));
  if (len < Infinity) return { r: 2, len };
  len = shortest(e.words.split('|'), (w) => w.includes(nq));
  if (len < Infinity) return { r: 3, len };
  len = shortest(names, (n) => n.includes(nq));
  if (len < Infinity) return { r: 4, len };
  return { r: e.summary.includes(nq) ? 5 : 6, len: 0 };
}

/**
 * 조건에 맞는 용어를 고른다. 정식 이름이 검색어와 똑같은 용어를 맨 앞에(‘era’는 ERA, Enter로 바로 열린다),
 * 그다음 별칭이 똑같은 것, 이름이 검색어로 시작하는 것, 이름에 들어 있는 것, 요약에만 있는 것 순이다.
 * 같으면 레벨 순, 맞은 이름이 짧은 순, 들어온 순서대로 둔다.
 */
export function search(entries: SearchEntry[], { q, level, cat }: SearchQuery): SearchEntry[] {
  const inFilter = (e: SearchEntry) => (!level || e.level === level) && (cat === ALL_CATS || e.cats.includes(cat));
  const run = (nq: string) =>
    entries
      .map((e, i) => ({ e, i, ...rank(e, nq) }))
      .filter(({ e, r }) => inFilter(e) && r < 6)
      .sort((a, b) => a.r - b.r || a.e.level - b.e.level || a.len - b.len || a.i - b.i);
  let nq = norm(q);
  let found = run(nq);
  // ‘K-’처럼 치는 중이면 끝의 -를 떼고 다시 찾는다.
  if (!found.length && nq.endsWith('-')) found = run((nq = nq.slice(0, -1)));
  if (nq.length < 3 || found.some(({ r }) => r < 3)) return found.map(({ e }) => e);
  // 이름이 검색어와 같거나 검색어로 시작하는 게 없으면 오타일 수 있다. 이름이 한두 글자만 다른 용어를 가까운 순으로 더한다
  // (‘sierra’ → SIERA, ‘babpi’ → BABIP).
  // - 한 낱말 안에 든 것(‘bip’ → BABIP, ‘tilt’ → 스윙 틸트)은 오타 후보보다 앞이다.
  // - 낱말 사이에 걸쳐서만 맞거나(‘chase rate’의 ‘sera’) 요약에만 맞은 용어는 오타 후보 뒤다.
  // 예전에는 한 낱말 안에 든 것이 있으면 오타 후보를 찾지 않아서, ‘whiffs’가 CSW%의 영어 이름(Called Strikes + Whiffs)에만 맞고
  // 한 글자 다른 Whiff%는 빠졌다.
  const max = nq.length < 6 ? 1 : 2;
  const near = entries
    .map((e, i) => ({ e, i, d: Math.min(...allNames(e).map((n) => distance(n, nq, max))) }))
    .filter(({ e, d }) => inFilter(e) && d <= max)
    .sort((a, b) => a.d - b.d || a.e.level - b.e.level || a.i - b.i)
    .map(({ e }) => e);
  const inWord = found.filter(({ r }) => r === 3).map(({ e }) => e);
  const rest = found.filter(({ r }) => r > 3).map(({ e }) => e);
  return [...new Set([...inWord, ...near, ...rest])];
}

/**
 * 두 낱말의 편집 거리(글자를 넣고, 빼고, 바꾸고, 이웃한 두 글자를 맞바꾸는 횟수). ‘babpi’와 ‘babip’는 1이다.
 * max를 넘으면 더 세지 않고 max + 1을 준다.
 */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let before: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, before[j - 2] + 1);
      cur[j] = v;
    }
    // 맞바꾸기는 두 줄 앞을 보므로, 두 줄이 모두 max를 넘어야 멈춘다.
    if (Math.min(...cur) > max && Math.min(...prev) > max) return max + 1;
    before = prev;
    prev = cur;
  }
  return prev[b.length];
}
