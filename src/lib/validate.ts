// 빌드 때 콘텐츠를 검사하는 순수 함수. Astro에 의존하지 않아 테스트에서 바로 불러 쓴다.
import { avgCaption, fmt, type Fmt } from './format.ts';
import { norm } from './search.ts';

export const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const HANGUL = /[ᄀ-ᇿ㄰-㆏가-힣]/;
export const hasHangul = (s: string) => HANGUL.test(s);

/** 콘텐츠에 적을 수 있는 가장 늦은 날. 한국 시간으로 적은 오늘 날짜가 UTC로는 내일일 수 있어 하루를 더 둔다. */
export const latestDate = () => new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);

/** 눈금 라벨이 겹치지 않도록 둬야 하는 최소 간격 (범위 대비). */
export const MIN_MARK_GAP = 0.1;

export interface Issue {
  path: (string | number)[];
  message: string;
}

export interface ScaleLike {
  min: number;
  max: number;
  marks: { v: number }[];
  avg?: { v: number };
  kbo?: { v: number };
  band?: [number, number];
}

/** `scale` 한 개 안에서 `marks`, `avg`, `band`가 `min`~`max` 안에 있는지 본다. */
export function scaleIssues(s: ScaleLike): Issue[] {
  if (!(s.min < s.max)) {
    return [{ path: ['max'], message: `max(${s.max})가 min(${s.min})보다 커야 한다` }];
  }
  const issues: Issue[] = [];
  const range = `${s.min}~${s.max}`;
  const inRange = (v: number) => v >= s.min && v <= s.max;

  s.marks.forEach((m, i) => {
    if (!inRange(m.v)) issues.push({ path: ['marks', i, 'v'], message: `눈금 ${m.v}: 범위(${range}) 밖이다` });
  });
  if (s.avg && !inRange(s.avg.v)) {
    issues.push({ path: ['avg', 'v'], message: `평균 ${s.avg.v}: 범위(${range}) 밖이다` });
  }
  if (s.kbo && !inRange(s.kbo.v)) {
    issues.push({ path: ['kbo', 'v'], message: `KBO 평균 ${s.kbo.v}: 범위(${range}) 밖이다` });
  }
  if (s.band) {
    const [a, b] = s.band;
    if (!(a < b)) issues.push({ path: ['band'], message: `band [${a}, ${b}]: 앞 값이 뒤 값보다 작아야 한다` });
    else if (!inRange(a) || !inRange(b)) issues.push({ path: ['band'], message: `band [${a}, ${b}]: 범위(${range}) 밖이다` });
  }

  const gap = (s.max - s.min) * MIN_MARK_GAP;
  const sorted = s.marks.map((m, i) => ({ v: m.v, i })).sort((x, y) => x.v - y.v);
  for (let k = 1; k < sorted.length; k++) {
    const prev = sorted[k - 1];
    const cur = sorted[k];
    if (cur.v - prev.v + 1e-9 < gap) {
      issues.push({
        path: ['marks', cur.i, 'v'],
        message: `눈금 ${prev.v}와 ${cur.v}: 간격이 범위의 10%(${+gap.toFixed(4)})보다 좁아 라벨이 겹친다`,
      });
    }
  }
  return issues;
}

export interface HandbookRefs {
  terms: { id: string; related: string[] }[];
  stubs: { id: string }[];
  ladders: { name: string; steps: string[] }[];
}

/**
 * 주제(ladders.json)와 준비 중 용어(stubs.json)의 글을 검사한다. 빌드(handbook.ts)와 npm test가 같은 함수를 쓴다.
 * - 영어 이름과 영어 소개에 한글이 없다.
 * - 두 언어의 이름과 slug(주소)가 겹치지 않는다.
 * - 소개에는 숫자를 쓰지 않는다(RE24처럼 이름에 붙은 숫자는 괜찮다). 숫자는 확인한 용어 파일 것만 화면에 나온다(docs/content-guide.md).
 */
export function validateLadderText(
  ladders: { name: string; en: string; slug: string; intro: string; introEn: string }[],
  stubs: { id: string; en: string }[],
): string[] {
  const again = (key: 'name' | 'en' | 'slug') =>
    ladders.flatMap((l, i) => (ladders.findIndex((x) => x[key] === l[key]) !== i ? [`ladders.json › ${l.name} › ${key}: ‘${l[key]}’가 겹친다`] : []));
  return [
    ...ladders.flatMap((l) => (hasHangul(l.en + l.introEn) ? [`ladders.json › ${l.name} › en, introEn: 영어 글에 한글이 있다`] : [])),
    ...again('name'),
    ...again('en'),
    ...again('slug'),
    ...ladders.flatMap((l) => (/(?<![A-Za-z0-9])[0-9]/.test(l.intro + l.introEn) ? [`ladders.json › ${l.name} › intro, introEn: 소개에 숫자가 있다`] : [])),
    ...stubs.flatMap((s) => (hasHangul(s.en) ? [`stubs.json › ${s.id} › en: 영어 이름에 한글이 있다`] : [])),
  ];
}

/** 바뀐 내용(changelog.json)이 새것부터 놓였는지, 영어 글에 한글이 없는지 본다. */
export function validateChangelog(entries: { date: string; en: string }[]): string[] {
  return entries.flatMap((c, i) => [
    ...(i > 0 && c.date > entries[i - 1].date ? [`changelog.json › ${i} › date: ${c.date}이 앞의 ${entries[i - 1].date}보다 뒤다. 새것을 맨 앞에 적는다`] : []),
    ...(hasHangul(c.en) ? [`changelog.json › ${i} › en: 영어 글에 한글이 있다`] : []),
  ]);
}

/** 파일 사이의 참조를 검사한다. 문제마다 한 줄씩 돌려준다. */
export function validateHandbook({ terms, stubs, ladders }: HandbookRefs): string[] {
  const problems: string[] = [];
  const termIds = new Set(terms.map((t) => t.id));
  const stubIds = new Set<string>();
  for (const s of stubs) {
    if (stubIds.has(s.id)) problems.push(`stubs.json › ${s.id}: 두 번 들어 있다`);
    stubIds.add(s.id);
  }

  for (const t of terms) {
    const where = `terms/${t.id}.json`;
    if (!ID_PATTERN.test(t.id)) problems.push(`${where}: 파일 이름(id)은 kebab-case로 쓴다`);
    if (stubIds.has(t.id)) problems.push(`${where}: stubs.json에 같은 id가 남아 있다. 작성한 용어는 stubs에서 뺀다`);

    const seen = new Set<string>();
    for (const r of t.related) {
      const problem =
        r === t.id ? '자기 자신이다' :
        seen.has(r) ? '두 번 들어 있다' :
        termIds.has(r) ? null :
        stubIds.has(r) ? '아직 준비 중인 용어다. related에는 작성된 용어만 넣는다' :
        '그런 용어가 없다';
      if (problem) problems.push(`${where} › related "${r}": ${problem}`);
      seen.add(r);
    }
  }

  const laddered = new Set<string>();
  for (const l of ladders) {
    const where = `ladders.json › ${l.name}`;
    const seen = new Set<string>();
    for (const s of l.steps) {
      const problem =
        seen.has(s) ? '두 번 들어 있다' :
        termIds.has(s) || stubIds.has(s) ? null :
        'terms에도 stubs에도 없는 id다';
      if (problem) problems.push(`${where} › steps "${s}": ${problem}`);
      seen.add(s);
      laddered.add(s);
    }
  }

  for (const s of stubIds) {
    if (!laddered.has(s)) problems.push(`stubs.json › ${s}: 어느 사다리에도 없다. 준비 중 용어는 사다리에서만 보인다`);
  }
  // 홈은 두 입구와 주제로만 용어를 보인다. 모든 용어가 주제 하나 이상에 있어야 홈에서 닿는다(CLAUDE.md).
  for (const t of terms) {
    if (!laddered.has(t.id)) problems.push(`terms/${t.id}.json: 어느 주제(ladders.json)에도 없다. 용어는 주제 하나 이상에 넣는다`);
  }
  return problems;
}

/**
 * 검색 이름이 용어 사이에서 겹치지 않는지 본다(정규화한 뒤). 이름과 별칭은 두 언어 것을 함께 본다.
 * - 별칭이 다른 용어의 이름과 같으면 그 별칭으로는 제 용어가 맨 앞에 오지 않는다(이름이 별칭보다 앞이다).
 * - 두 용어가 같은 별칭을 가지면 어느 쪽이 먼저인지를 뜻이 아니라 레벨과 파일 순서가 정한다.
 * - 이름끼리 같으면 둘을 가를 수 없다.
 */
export function validateSearchNames(terms: { id: string; names: string[]; aliases: string[] }[]): string[] {
  const owners = new Map<string, { id: string; kind: '이름' | '별칭' }[]>();
  for (const t of terms) {
    const seen = new Set<string>();
    for (const [kind, list] of [['이름', t.names], ['별칭', t.aliases]] as const) {
      for (const raw of list) {
        const k = norm(raw);
        if (!k || seen.has(k)) continue;
        seen.add(k);
        owners.set(k, [...(owners.get(k) ?? []), { id: t.id, kind }]);
      }
    }
  }
  const problems: string[] = [];
  for (const [k, list] of owners) {
    if (list.length < 2) continue;
    const who = list.map((o) => `${o.id}(${o.kind})`).join(', ');
    problems.push(`검색 이름 ‘${k}’가 여러 용어에 있다: ${who}. 별칭은 한 용어에만 두고, 따로 용어가 된 이름은 별칭에서 뺀다`);
  }
  return problems;
}

/** 스키마 오류를 `파일 › 경로: 메시지` 줄로 바꾼다. */
export function formatIssues(file: string, issues: { path: PropertyKey[]; message: string }[]): string[] {
  return issues.map((i) => `${file}${i.path.length ? ` › ${i.path.map(String).join('.')}` : ''}: ${i.message}`);
}

/** 영어 글에 한글이 섞였는지 본다(옮기다 남은 문장을 잡는다). 문제가 있는 글의 경로를 돌려준다. */
export function hangulPaths(value: unknown, path: (string | number)[] = []): string[] {
  if (typeof value === 'string') return HANGUL.test(value) ? [path.join('.') || '(값)'] : [];
  if (Array.isArray(value)) return value.flatMap((v, i) => hangulPaths(v, [...path, i]));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => hangulPaths(v, [...path, k]));
  return [];
}

interface KoSide {
  id: string;
  scale?: { fmt: Fmt; unit?: string; avg?: { v: number; t: string }; kbo?: { v: number; t: string }; marks: { v: number }[]; note?: string };
  formula?: { vars?: unknown[] };
  myth?: unknown;
  leagues?: unknown[];
  sources: { u: string }[];
}

interface EnSide {
  id: string;
  scale?: { avg?: string; kbo?: string; marks: { v: number }[]; note?: string };
  formula?: { vars?: unknown[] };
  myth?: unknown;
  leagues?: unknown[];
  sources: { u: string }[];
}

/**
 * 한국어 용어 파일과 영어 파일이 짝이 맞는지 본다.
 * 영어 파일은 글만 옮긴 것이므로 숫자(눈금, 평균), 출처 URL, 있고 없는 부분(눈금, 수식, 오해, 리그)이 같아야 한다.
 */
export function validateEnglish(ko: KoSide[], en: EnSide[]): string[] {
  const problems: string[] = [];
  const enMap = new Map(en.map((e) => [e.id, e]));
  const koIds = new Set(ko.map((t) => t.id));
  for (const e of en) {
    if (!koIds.has(e.id)) problems.push(`en/terms/${e.id}.json: 같은 id의 한국어 파일(terms/${e.id}.json)이 없다`);
  }
  for (const t of ko) {
    const where = `en/terms/${t.id}.json`;
    const e = enMap.get(t.id);
    if (!e) {
      problems.push(`${where}: 영어 파일이 없다. 용어마다 영어 글이 있어야 한다`);
      continue;
    }
    for (const p of hangulPaths(e)) if (p !== 'id') problems.push(`${where} › ${p}: 영어 글에 한글이 있다`);
    for (const k of ['scale', 'formula', 'myth'] as const) {
      if (Boolean(t[k]) !== Boolean(e[k])) problems.push(`${where} › ${k}: 한국어 파일에 ${t[k] ? '있는데 없다' : '없는데 있다'}`);
    }
    if (t.formula && e.formula && (t.formula.vars?.length ?? 0) !== (e.formula.vars?.length ?? 0)) problems.push(`${where} › formula.vars: 한국어 파일과 개수가 다르다`);
    if ((t.leagues?.length ?? 0) !== (e.leagues?.length ?? 0)) problems.push(`${where} › leagues: 한국어 파일과 개수가 다르다`);
    if (t.scale && e.scale) {
      const ks = t.scale;
      const es = e.scale;
      if (Boolean(ks.avg) !== Boolean(es.avg)) problems.push(`${where} › scale.avg: 한국어 파일과 있고 없음이 다르다`);
      if (Boolean(ks.kbo) !== Boolean(es.kbo)) problems.push(`${where} › scale.kbo: 한국어 파일과 있고 없음이 다르다`);
      // 화면은 평균 설명에서 큰 숫자와 같은 표기를 뺀다(avgCaption). 표기가 다르면(‘27%’와 ‘27.0%’) 빠지지 않고 숫자가 두 번 나온다.
      // 그래서 두 언어 모두 큰 숫자와 같은 표기로 적는다. 숫자(v)만 새 시즌으로 고치고 글을 두었을 때도 여기서 걸린다.
      for (const key of ['avg', 'kbo'] as const) {
        const k = ks[key];
        const enText = es[key];
        if (!k || !enText) continue;
        for (const [lang, t] of [['한국어', k.t], ['영어', enText]] as const) {
          if (avgCaption({ v: k.v, t }, ks) === t) problems.push(`${where} › scale.${key}: ${lang} 글에 평균 숫자 ${fmt(k.v, ks)}가 이 표기 그대로 들어 있어야 한다`);
        }
      }
      if (Boolean(ks.note) !== Boolean(es.note)) problems.push(`${where} › scale.note: 한국어 파일과 있고 없음이 다르다`);
      const values = (ms: { v: number }[]) => ms.map((m) => m.v).sort((a, b) => a - b).join(',');
      if (values(ks.marks) !== values(es.marks)) problems.push(`${where} › scale.marks: 눈금 숫자(v)가 한국어 파일과 다르다`);
    }
    const urls = (ss: { u: string }[]) => ss.map((s) => s.u).join('\n');
    if (urls(t.sources) !== urls(e.sources)) problems.push(`${where} › sources: 출처 URL이 한국어 파일과 같은 순서로 같아야 한다`);
  }
  return problems;
}
