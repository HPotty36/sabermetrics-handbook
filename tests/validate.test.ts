import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scaleIssues, validateChangelog, validateEnglish, validateHandbook, validateLadderText, validateSearchNames } from '../src/lib/validate.ts';

const handbook = () => ({
  terms: [
    { id: 'ops', related: ['woba'] },
    { id: 'woba', related: ['ops'] },
  ],
  stubs: [{ id: 'avg' }],
  ladders: [{ name: '타격 생산', steps: ['avg', 'ops', 'woba'] }],
});

test('문제없는 핸드북은 통과한다', () => {
  assert.deepEqual(validateHandbook(handbook()), []);
});

test('related가 없는 용어를 가리키면 잡는다', () => {
  const h = handbook();
  h.terms[0].related = ['woba', 'nope'];
  const problems = validateHandbook(h);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /terms\/ops\.json/);
  assert.match(problems[0], /"nope"/);
});

test('related가 준비 중 용어를 가리키면 잡는다', () => {
  const h = handbook();
  h.terms[0].related = ['avg'];
  const problems = validateHandbook(h);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /"avg"/);
  assert.match(problems[0], /준비 중/);
});

test('related의 자기 참조와 중복을 잡는다', () => {
  const h = handbook();
  h.terms[0].related = ['ops', 'woba', 'woba'];
  assert.equal(validateHandbook(h).length, 2);
});

test('사다리 단계가 없는 id를 가리키면 잡는다', () => {
  const h = handbook();
  h.ladders[0].steps = ['avg', 'ops', 'woba', 'wobaa'];
  const problems = validateHandbook(h);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /ladders\.json/);
  assert.match(problems[0], /타격 생산/);
  assert.match(problems[0], /"wobaa"/);
});

test('사다리 안의 중복 단계를 잡는다', () => {
  const h = handbook();
  h.ladders[0].steps = ['avg', 'ops', 'ops', 'woba'];
  assert.equal(validateHandbook(h).length, 1);
});

test('작성한 용어가 stubs에 남아 있으면 잡는다', () => {
  const h = handbook();
  h.stubs.push({ id: 'ops' });
  const problems = validateHandbook(h);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /stubs/);
});

test('stubs의 중복 id를 잡는다', () => {
  const h = handbook();
  h.stubs.push({ id: 'avg' });
  const problems = validateHandbook(h);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /stubs\.json/);
});

test('어느 사다리에도 없는 준비 중 용어를 잡는다', () => {
  const h = handbook();
  h.stubs.push({ id: 'era' });
  const problems = validateHandbook(h);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /era/);
});

test('어느 주제에도 없는 용어를 잡는다', () => {
  const h = handbook();
  h.ladders[0].steps = ['avg', 'ops'];
  const problems = validateHandbook(h);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /terms\/woba\.json: 어느 주제/);
});

test('검색 이름이 여러 용어에 있으면 잡는다', () => {
  const ok = [
    { id: 'batspeed', names: ['Bat Speed', '배트 스피드'], aliases: ['배트스피드', 'swing speed'] },
    { id: 'blast', names: ['Blast', '블라스트'], aliases: ['blasts'] },
  ];
  assert.deepEqual(validateSearchNames(ok), []);
  // 별칭이 다른 용어의 이름과 같다(정규화하면 ‘batspeed’)
  assert.match(validateSearchNames([ok[0], { ...ok[1], aliases: ['bat-speed'] }])[0], /batspeed\(이름\), blast\(별칭\)/);
  // 두 용어가 같은 별칭을 가진다
  assert.match(validateSearchNames([ok[0], { ...ok[1], aliases: ['Swing Speed'] }])[0], /swingspeed/);
});

test('kebab-case가 아닌 파일 이름(id)을 잡는다', () => {
  const h = handbook();
  h.terms.push({ id: 'Stuff_Plus', related: ['ops'] });
  h.ladders[0].steps.push('Stuff_Plus');
  assert.equal(validateHandbook(h).length, 1);
});

const scale = () => ({
  min: 0.27,
  max: 0.42,
  avg: { v: 0.316 },
  marks: [{ v: 0.29 }, { v: 0.34 }, { v: 0.37 }, { v: 0.4 }],
  band: [0.3, 0.35] as [number, number],
});

test('범위 안의 눈금은 통과한다', () => {
  assert.deepEqual(scaleIssues(scale()), []);
});

test('범위 밖의 눈금을 잡는다', () => {
  const s = scale();
  s.marks[3].v = 0.43;
  const issues = scaleIssues(s);
  assert.equal(issues.length, 1);
  assert.deepEqual(issues[0].path, ['marks', 3, 'v']);
});

test('범위 밖의 평균을 잡는다', () => {
  const s = scale();
  s.avg.v = 0.2;
  const issues = scaleIssues(s);
  assert.equal(issues.length, 1);
  assert.deepEqual(issues[0].path, ['avg', 'v']);
});

test('범위 밖의 KBO 평균을 잡는다', () => {
  const issues = scaleIssues({ ...scale(), kbo: { v: 0.5 } });
  assert.equal(issues.length, 1);
  assert.deepEqual(issues[0].path, ['kbo', 'v']);
});

test('범위를 벗어나거나 뒤집힌 band를 잡는다', () => {
  const out = scale();
  out.band = [0.3, 0.5];
  assert.equal(scaleIssues(out).length, 1);
  const flipped = scale();
  flipped.band = [0.35, 0.3];
  assert.equal(scaleIssues(flipped).length, 1);
});

test('min이 max보다 크거나 같으면 잡는다', () => {
  const s = scale();
  s.max = s.min;
  assert.equal(scaleIssues(s).length, 1);
});

test('범위의 10%보다 가까운 눈금을 잡는다', () => {
  const s = scale();
  s.marks = [{ v: 0.29 }, { v: 0.3 }, { v: 0.4 }];
  const issues = scaleIssues(s);
  assert.equal(issues.length, 1);
  assert.deepEqual(issues[0].path, ['marks', 1, 'v']);
});

test('정확히 10% 간격은 통과한다 (부동소수점 오차 포함)', () => {
  assert.deepEqual(scaleIssues({ min: 0.55, max: 1.05, marks: [{ v: 0.6 }, { v: 0.65 }, { v: 0.7 }] }), []);
});

const pair = () => ({
  ko: [{
    id: 'era',
    scale: { fmt: 'dec2' as const, avg: { v: 4.17, t: '2026 MLB 평균 4.17' }, marks: [{ v: 3.5 }, { v: 4.5 }] },
    myth: { claim: '가', truth: '나' },
    sources: [{ u: 'https://a.example/' }, { u: 'https://b.example/' }],
  }],
  en: [{
    id: 'era',
    scale: { avg: '2026 MLB average 4.17', marks: [{ v: 4.5 }, { v: 3.5 }] },
    myth: { claim: 'a', truth: 'b' },
    sources: [{ u: 'https://a.example/' }, { u: 'https://b.example/' }],
  }],
});

test('짝이 맞는 영어 파일은 통과한다', () => {
  const { ko, en } = pair();
  assert.deepEqual(validateEnglish(ko, en), []);
});

test('영어 파일이 없거나 한국어 파일이 없으면 잡는다', () => {
  const { ko, en } = pair();
  assert.match(validateEnglish(ko, [])[0], /영어 파일이 없다/);
  assert.match(validateEnglish([], en)[0], /한국어 파일/);
});

test('영어 글에 남은 한글을 잡는다', () => {
  const { ko, en } = pair();
  en[0].myth.truth = 'b 평균';
  const problems = validateEnglish(ko, en);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /myth\.truth/);
});

test('눈금 숫자, 평균 표기, 출처 URL이 다르면 잡는다', () => {
  const { ko, en } = pair();
  en[0].scale.marks[0].v = 4.4;
  en[0].scale.avg = '2026 MLB average 4.2';
  en[0].sources.reverse();
  const problems = validateEnglish(ko, en);
  assert.equal(problems.length, 3);
});

test('평균 숫자가 두 언어의 글에 같은 표기로 없으면 잡는다(빠지지 않고 두 번 나온다)', () => {
  const { ko, en } = pair();
  ko[0].scale.avg.t = '2026 MLB 평균 4.170';
  assert.match(validateEnglish(ko, en)[0], /scale\.avg: 한국어 글/);
  // 숫자(v)만 새 시즌으로 고치고 두 언어의 글을 두었다
  const p = pair();
  p.ko[0].scale.avg.v = 4.21;
  assert.equal(validateEnglish(p.ko, p.en).length, 2);
});

const withKbo = () => {
  const { ko, en } = pair();
  return {
    ko: [{ ...ko[0], scale: { ...ko[0].scale, kbo: { v: 4.66, t: '2026 KBO 평균 4.66' } } }],
    en: [{ ...en[0], scale: { ...en[0].scale, kbo: '2026 KBO average 4.66' as string | undefined } }],
  };
};

test('KBO 평균 숫자가 어느 한 글에라도 없으면 잡는다', () => {
  assert.deepEqual(validateEnglish(withKbo().ko, withKbo().en), []);
  const a = withKbo();
  a.ko[0].scale.kbo.t = '2026 KBO 평균';
  assert.match(validateEnglish(a.ko, a.en)[0], /scale\.kbo: 한국어 글/);
  const b = withKbo();
  b.en[0].scale.kbo = '2026 KBO average 4.7';
  assert.match(validateEnglish(b.ko, b.en)[0], /scale\.kbo: 영어 글/);
});

test('평균, KBO 평균, 눈금 메모, 리그별 차이가 한 언어에만 있으면 잡는다', () => {
  const noAvg = pair();
  delete (noAvg.en[0].scale as { avg?: string }).avg;
  assert.match(validateEnglish(noAvg.ko, noAvg.en)[0], /scale\.avg: .*있고 없음/);
  const noKbo = withKbo();
  delete noKbo.en[0].scale.kbo;
  assert.match(validateEnglish(noKbo.ko, noKbo.en)[0], /scale\.kbo: .*있고 없음/);
  const { ko, en } = pair();
  assert.match(validateEnglish([{ ...ko[0], scale: { ...ko[0].scale, note: '메모' } }], en)[0], /scale\.note/);
  assert.match(validateEnglish([{ ...ko[0], leagues: [{ lg: 'KBO', t: '글' }] }], en)[0], /leagues/);
});

test('식의 기호 풀이 개수가 두 언어에서 다르면 잡는다', () => {
  const { ko, en } = pair();
  const f = (n: number) => ({ expr: 'a ÷ b', vars: Array.from({ length: n }, (_, i) => [String(i), 'x']) });
  assert.deepEqual(validateEnglish([{ ...ko[0], formula: f(2) }], [{ ...en[0], formula: f(2) }]), []);
  assert.match(validateEnglish([{ ...ko[0], formula: f(2) }], [{ ...en[0], formula: f(1) }])[0], /formula\.vars/);
});

const topic = (over = {}) => ({ name: '투수 평가', en: 'Pitching', slug: 'pitching', intro: '소개다.', introEn: 'An intro.', ...over });

test('주제의 이름과 주소가 겹치면 잡는다', () => {
  assert.deepEqual(validateLadderText([topic(), topic({ name: '주루', en: 'Baserunning', slug: 'baserunning' })], []), []);
  assert.match(validateLadderText([topic(), topic({ name: '주루', en: 'Baserunning' })], [])[0], /slug: ‘pitching’가 겹친다/);
  assert.match(validateLadderText([topic(), topic({ en: 'Baserunning', slug: 'baserunning' })], [])[0], /› name:/);
  assert.match(validateLadderText([topic(), topic({ name: '주루', slug: 'baserunning' })], [])[0], /› en:/);
});

test('주제와 준비 중 용어의 영어 글에 남은 한글, 소개의 숫자를 잡는다', () => {
  assert.match(validateLadderText([topic({ en: '투수' })], [])[0], /en, introEn: 영어 글에 한글/);
  assert.match(validateLadderText([topic({ introEn: 'An 소개.' })], [])[0], /en, introEn: 영어 글에 한글/);
  assert.match(validateLadderText([topic({ intro: '평균은 100이다.' })], [])[0], /소개에 숫자/);
  assert.match(validateLadderText([topic({ introEn: 'The average is 100.' })], [])[0], /소개에 숫자/);
  assert.match(validateLadderText([topic()], [{ id: 'risp', en: '득점권' }])[0], /stubs\.json › risp/);
});

test('바뀐 내용이 새것부터 놓이지 않았거나 영어 글에 한글이 있으면 잡는다', () => {
  const entries = [{ date: '2026-12-02', en: 'b' }, { date: '2026-11-12', en: 'a' }, { date: '2026-11-12', en: 'a' }];
  assert.deepEqual(validateChangelog(entries), []);
  assert.match(validateChangelog([...entries, { date: '2026-12-25', en: 'c' }])[0], /changelog\.json › 3 › date/);
  assert.match(validateChangelog([{ date: '2026-12-02', en: '고침' }])[0], /› en/);
});

test('한쪽에만 있는 부분(오해, 눈금)을 잡는다', () => {
  const { ko, en } = pair();
  delete (en[0] as { myth?: unknown }).myth;
  assert.match(validateEnglish(ko, en)[0], /myth/);
});
