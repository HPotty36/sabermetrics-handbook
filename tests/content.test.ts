// 실제 콘텐츠 파일이 스키마와 참조 검사를 통과하는지 본다. `astro build`가 하는 검사를 빌드 없이 빠르게 돌린다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { changelogSchema, laddersSchema, stubsSchema, termEnSchema, termSchema } from '../src/lib/schema.ts';
import { termSearchNames } from '../src/lib/search.ts';
import { latestDate, validateChangelog, validateEnglish, validateHandbook, validateLadderText, validateSearchNames } from '../src/lib/validate.ts';

const dir = new URL('../src/content/', import.meta.url);
const readJson = (path: string | URL) => JSON.parse(readFileSync(path, 'utf8'));

const termFiles = readdirSync(new URL('terms/', dir)).filter((f) => f.endsWith('.json'));
const terms = termFiles.map((f) => ({ id: basename(f, '.json'), raw: readJson(new URL(`terms/${f}`, dir)) }));
const enFiles = readdirSync(new URL('en/terms/', dir)).filter((f) => f.endsWith('.json'));
const enTerms = enFiles.map((f) => ({ id: basename(f, '.json'), raw: readJson(new URL(`en/terms/${f}`, dir)) }));
const stubs = readJson(new URL('stubs.json', dir));
const ladders = readJson(new URL('ladders.json', dir));

test('용어 파일이 스키마를 통과한다', () => {
  for (const { id, raw } of terms) {
    const r = termSchema.safeParse(raw);
    assert.ok(r.success, `${id}: ${r.error?.message}`);
  }
});

test('영어 파일이 스키마를 통과하고 한국어 파일과 짝이 맞는다', () => {
  for (const { id, raw } of enTerms) {
    const r = termEnSchema.safeParse(raw);
    assert.ok(r.success, `en/${id}: ${r.error?.message}`);
  }
  const problems = validateEnglish(
    terms.map(({ id, raw }) => ({ id, ...raw })),
    enTerms.map(({ id, raw }) => ({ id, ...raw })),
  );
  assert.deepEqual(problems, []);
});

test('stubs와 ladders가 스키마를 통과한다', () => {
  const s = stubsSchema.safeParse(stubs);
  assert.ok(s.success, s.error?.message);
  const l = laddersSchema.safeParse(ladders);
  assert.ok(l.success, l.error?.message);
});

test('주제와 준비 중 용어의 글을 빌드와 같은 규칙으로 검사한다', () => {
  assert.deepEqual(validateLadderText(ladders, stubs), []);
  const withNumber = [{ ...ladders[0], intro: ladders[0].intro + ' 평균은 100이다.' }, ...ladders.slice(1)];
  assert.deepEqual(validateLadderText(withNumber, stubs).length, 1);
  const withName = [{ ...ladders[0], intro: 'RE24와 K-BB%는 이름이다.' }, ...ladders.slice(1)];
  assert.deepEqual(validateLadderText(withName, stubs), []);
});

test('검색 이름(두 언어의 이름과 별칭)이 용어 사이에서 겹치지 않는다', () => {
  const en = new Map(enTerms.map(({ id, raw }) => [id, raw]));
  assert.deepEqual(validateSearchNames(terms.map(({ id, raw }) => ({ id, ...termSearchNames(raw, en.get(id)) }))), []);
});

test('참조가 모두 이어진다', () => {
  const problems = validateHandbook({
    terms: terms.map(({ id, raw }) => ({ id, related: raw.related })),
    stubs,
    ladders,
  });
  assert.deepEqual(problems, []);
});

test('스키마가 오타 필드와 범위 밖 눈금을 막는다', () => {
  const base = terms.find((t) => t.id === 'woba')!.raw;

  const typo = { ...base, releated: ['ops'] };
  assert.equal(termSchema.safeParse(typo).success, false);

  const outOfRange = structuredClone(base);
  outOfRange.scale.avg.v = 0.5;
  const r = termSchema.safeParse(outOfRange);
  assert.equal(r.success, false);
  assert.deepEqual(r.error!.issues[0].path, ['scale', 'avg', 'v']);
});

test('바뀐 내용이 스키마를 통과하고 새것부터 놓여 있다', () => {
  const raw = readJson(new URL('changelog.json', dir));
  const r = changelogSchema.safeParse(raw);
  assert.ok(r.success, r.error?.message);
  assert.deepEqual(validateChangelog(raw), []);
});

test('스키마가 한글 약어, 겹친 분야, 아직 오지 않은 날을 막는다', () => {
  const base = terms.find((t) => t.id === 'woba')!.raw;
  const fails = (over: object) => termSchema.safeParse({ ...base, ...over }).error?.issues.map((i) => i.path[0]);
  assert.deepEqual(fails({ abbr: '가중출루율' }), ['abbr']);
  assert.deepEqual(fails({ cats: ['타격', '타격'] }), ['cats']);
  assert.deepEqual(fails({ checked: '2099-01-01' }), ['checked']);
  assert.equal(changelogSchema.safeParse([{ date: '2099-01-01', ko: '가', en: 'a' }]).success, false);
});

test('마지막 확인 날짜는 첫 기록(2026-10-15)과 오늘 사이이고, docs/verified-facts.md에 그날의 기록이 있다', () => {
  const facts = readFileSync(new URL('../docs/verified-facts.md', import.meta.url), 'utf8');
  for (const { id, raw } of terms) {
    assert.ok(raw.checked >= '2026-10-15' && raw.checked <= latestDate(), `${id}: ${raw.checked}`);
    assert.ok(facts.includes(raw.checked), `${id}: verified-facts.md에 ${raw.checked} 기록이 없다`);
  }
});
