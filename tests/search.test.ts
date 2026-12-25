import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { ALL_CATS, norm, search, toSearchEntry } from '../src/lib/search.ts';

const entries = [
  { id: 'ops', searchNames: ['OPS', '출루율 + 장타율', 'On-base Plus Slugging', '오피에스'], level: 1, cats: ['타격'], summary: '출루율과 장타율을 더한 값.' },
  { id: 'fip', searchNames: ['FIP', '수비 무관 평균자책점', 'Fielding Independent Pitching'], level: 2, cats: ['투구'], summary: '투수가 혼자 결정하는 결과만으로 계산한 지표.' },
  { id: 'oaa', searchNames: ['OAA', '평균 대비 아웃 기여', 'Outs Above Average'], level: 2, cats: ['수비', '트래킹'], summary: '평균적인 수비수와 비교해 아웃을 몇 개 더 잡았는지 센 값.' },
  { id: 'wrc-plus', searchNames: ['wRC+', '조정 득점 창출력', 'Weighted Runs Created Plus'], level: 2, cats: ['타격'], summary: '리그 평균을 100으로 맞춘 지표.' },
].map((t) => toSearchEntry(t, `/terms/${t.id}/`));

const ids = (q: string, level = 0, cat = ALL_CATS) => search(entries, { q, level, cat }).map((e) => e.id);

test('norm은 대소문자, 공백, 구두점을 무시하고 %와 +는 남긴다', () => {
  assert.equal(norm('wRC+'), 'wrc+');
  assert.equal(norm('수비 무관'), '수비무관');
  assert.equal(norm('C+SwStr%'), 'c+swstr%');
  assert.equal(norm('K-BB%'), 'kbb%');
  assert.equal(norm('ERA-'), 'era-');
  assert.equal(norm('a|b'), 'ab');
});

test('norm은 구두점만 있으면 빈 문자열이고, 두 번 해도 같다', () => {
  assert.equal(norm('-'), '');
  assert.equal(norm('(-'), '');
  assert.equal(norm('.-'), '');
  assert.equal(norm('a.-'), 'a-');
  // 글자 몇 개와 구두점으로 만들 수 있는 짧은 문자열 전부
  const chars = ['a', '-', '−', '—', '.', ' ', '(', '%', '+'];
  let strs = [''];
  for (let n = 0; n < 4; n++) strs = [...strs, ...strs.filter((s) => s.length === n).flatMap((s) => chars.map((c) => s + c))];
  for (const s of strs) assert.equal(norm(norm(s)), norm(s), JSON.stringify(s));
});

test('norm은 빼기 기호(−)와 대시(–, —)를 -와 같게 본다', () => {
  assert.equal(norm('ERA−'), 'era-');
  assert.equal(norm('K–BB%'), 'kbb%');
  assert.equal(norm('K—BB%'), 'kbb%');
  assert.equal(norm('삼진 비율 − 볼넷 비율'), '삼진비율볼넷비율');
  assert.equal(norm('−'), '');
  assert.equal(norm(' — '), '');
});

test('이름에 빼기 기호(−)가 있어도 하이픈이나 띄어쓰기로 찾는다', () => {
  const kbb = toSearchEntry({ id: 'k-bb', searchNames: ['K-BB%', '삼진 비율 − 볼넷 비율'], level: 2, cats: ['투구'], summary: '' }, '/terms/k-bb/');
  const kpct = toSearchEntry({ id: 'k-pct', searchNames: ['K%', '삼진 비율'], level: 1, cats: ['투구'], summary: '' }, '/terms/k-pct/');
  const first = (q: string) => search([kpct, kbb], { q, level: 0, cat: ALL_CATS })[0]?.id;
  assert.equal(first('삼진 비율 − 볼넷 비율'), 'k-bb');
  assert.equal(first('삼진 비율 - 볼넷 비율'), 'k-bb');
  assert.equal(first('삼진비율볼넷'), 'k-bb');
  // 낱말도 −에서 나눈다: ‘율볼’은 두 낱말에 걸쳐서만 맞는다.
  assert.ok(!kbb.words.includes('−'));
  assert.deepEqual(kbb.words.split('|').sort(), ['k', 'bb%', '삼진', '비율', '볼넷'].sort());
});

test('검색어가 없으면 들어온 순서를 그대로 둔다', () => {
  assert.deepEqual(ids(''), ['ops', 'fip', 'oaa', 'wrc-plus']);
});

test('약어, 한글, 영문, 별칭으로 찾는다', () => {
  assert.deepEqual(ids('fip'), ['fip']);
  assert.deepEqual(ids('수비 무관'), ['fip']);
  assert.deepEqual(ids('fielding'), ['fip']);
  assert.deepEqual(ids('오피에스'), ['ops']);
  assert.deepEqual(ids('WRC+'), ['wrc-plus']);
});

test('이름이 맞는 용어를 요약만 맞는 용어보다 앞에 둔다', () => {
  // '수비'는 FIP의 한글 이름과 OAA의 요약에 들어 있다.
  assert.deepEqual(ids('수비'), ['fip', 'oaa']);
  // '평균'은 OAA의 한글 이름 맨 앞, FIP의 한글 이름 가운데, wRC+의 요약에 들어 있다.
  assert.deepEqual(ids('평균'), ['oaa', 'fip', 'wrc-plus']);
});

test('레벨과 분야로 거른다', () => {
  assert.deepEqual(ids('', 2), ['fip', 'oaa', 'wrc-plus']);
  assert.deepEqual(ids('', 0, '타격'), ['ops', 'wrc-plus']);
  assert.deepEqual(ids('', 1, '수비'), []);
});

test('이름이 검색어와 똑같은 용어가 맨 앞에 온다', () => {
  const more = [
    { id: 'avg', searchNames: ['AVG', '타율', 'Batting Average'], level: 1, cats: ['타격'], summary: '안타 ÷ 타수.' },
    { id: 'era', searchNames: ['ERA', '평균자책점', 'Earned Run Average'], level: 1, cats: ['투구'], summary: '9이닝당 자책점.' },
    { id: 'era-plus', searchNames: ['ERA+', '조정 평균자책점'], level: 2, cats: ['투구'], summary: '리그 평균을 100으로 맞춘 평균자책점.' },
    { id: 'babip', searchNames: ['BABIP', '인플레이 타구 타율'], level: 1, cats: ['타격'], summary: '인플레이 타구가 안타가 된 비율.' },
  ].map((t) => toSearchEntry(t, `/terms/${t.id}/`));
  const first = (q: string) => search(more, { q, level: 0, cat: ALL_CATS }).map((e) => e.id);
  // 'era'는 AVG의 영어 이름(av-era-ge)에도 들어 있지만 ERA가 먼저다.
  assert.deepEqual(first('era'), ['era', 'era-plus', 'avg']);
  assert.equal(first('ERA+')[0], 'era-plus');
  assert.deepEqual(first('타율'), ['avg', 'babip']);
  assert.equal(first('wrc').length, 0);
  assert.equal(ids('wrc')[0], 'wrc-plus');
});

test('맞는 게 없으면 이름이 한두 글자 다른 용어를 준다', () => {
  assert.deepEqual(ids('fpi'), ['fip']); // 이웃한 두 글자가 바뀐 오타
  assert.deepEqual(ids('fipp'), ['fip']);
  assert.deepEqual(ids('feilding'), []);
  assert.deepEqual(ids('오피애스'), ['ops']);
  assert.deepEqual(ids('zz'), []);
});

test('이름이 안 맞고 요약에만 맞으면 오타 후보를 앞에 둔다', () => {
  const more = [
    { id: 'fip', searchNames: ['FIP'], level: 2, cats: ['투구'], summary: 'Not the same thing as sera.' },
    { id: 'siera', searchNames: ['SIERA'], level: 3, cats: ['투구'], summary: '타구 유형까지 넣은 추정.' },
  ].map((t) => toSearchEntry(t, `/terms/${t.id}/`));
  assert.deepEqual(search(more, { q: 'sera', level: 0, cat: ALL_CATS }).map((e) => e.id), ['siera', 'fip']);
  // 다른 이름 가운데에 들어 있어도(chase rate) 오타 후보가 먼저다.
  const chase = toSearchEntry({ id: 'chase', searchNames: ['Chase%'], searchAliases: ['chase rate'], level: 2, cats: ['타격'], summary: '' }, '/terms/chase/');
  assert.equal(search([chase, ...more], { q: 'sera', level: 0, cat: ALL_CATS })[0].id, 'siera');
});

test('한 낱말 안에 든 검색어는 오타 후보보다 앞이다', () => {
  const more = [
    { id: 'fip', searchNames: ['FIP'], level: 2, cats: ['투구'], summary: '' },
    { id: 'babip', searchNames: ['BABIP'], level: 1, cats: ['타격'], summary: '' },
    { id: 'obp', searchNames: ['OBP'], level: 1, cats: ['타격'], summary: '' },
    { id: 'woba', searchNames: ['wOBA'], level: 2, cats: ['타격'], summary: '' },
  ].map((t) => toSearchEntry(t, `/terms/${t.id}/`));
  const first = (q: string) => search(more, { q, level: 0, cat: ALL_CATS })[0]?.id;
  assert.equal(first('bip'), 'babip');
  assert.equal(first('oba'), 'woba');
});

test('정식 이름이 같은 용어를 별칭이 같은 용어보다 앞에 둔다', () => {
  const more = [
    { id: 'baserunning', searchNames: ['Baserunning Run Value'], searchAliases: ['baserunning'], level: 2, cats: ['종합'], summary: '' },
    { id: 'bsr', searchNames: ['BsR', 'Base Running'], level: 3, cats: ['종합'], summary: '' },
    { id: 'era', searchNames: ['ERA'], level: 1, cats: ['투구'], summary: '' },
    { id: 'era-plus', searchNames: ['ERA+'], searchAliases: ['ERA-'], level: 2, cats: ['투구'], summary: '' },
    { id: 'k-bb', searchNames: ['K-BB%'], level: 2, cats: ['투구'], summary: '' },
  ].map((t) => toSearchEntry(t, `/terms/${t.id}/`));
  const first = (q: string) => search(more, { q, level: 0, cat: ALL_CATS })[0]?.id;
  assert.equal(first('Base Running'), 'bsr');
  assert.equal(first('ERA-'), 'era-plus');
  assert.equal(first('K-'), 'k-bb'); // 치는 중
});

test('실제 용어 64개가 제 정식 이름으로 찾으면 맨 앞에 온다', () => {
  const dir = new URL('../src/content/', import.meta.url);
  const read = (f: URL) => JSON.parse(readFileSync(f, 'utf8'));
  const terms = readdirSync(new URL('terms/', dir)).filter((f) => f.endsWith('.json')).map((f) => {
    const ko = read(new URL(`terms/${f}`, dir));
    const en = read(new URL(`en/terms/${f}`, dir));
    return { id: f.replace('.json', ''), ko, en };
  });
  const all = terms.map(({ id, ko, en }) =>
    toSearchEntry(
      { id, searchNames: [ko.abbr, ko.chip, ko.ko, en.name], searchAliases: [...(ko.aliases ?? []), ...(en.aliases ?? [])], level: ko.level, cats: ko.cats, summary: ko.summary },
      `/terms/${id}/`,
    ),
  );
  const wrong = terms.flatMap(({ id, ko, en }) =>
    [ko.abbr, ko.chip, ko.ko, en.name]
      .filter((q) => search(all, { q, level: 0, cat: ALL_CATS })[0]?.id !== id)
      .map((q) => `${id}: ‘${q}’ → ${search(all, { q, level: 0, cat: ALL_CATS })[0]?.id}`),
  );
  assert.deepEqual(wrong, []);
});

test('한 낱말 안에 든 것만 있어도 오타 후보를 그 뒤에 더한다', () => {
  const more = [
    { id: 'csw', searchNames: ['CSW%', 'Called Strikes + Whiffs'], level: 3, cats: ['투구'], summary: '' },
    { id: 'whiff', searchNames: ['Whiff%', 'Whiff Rate'], level: 2, cats: ['투구'], summary: '' },
    { id: 'fip', searchNames: ['FIP'], level: 2, cats: ['투구'], summary: '' },
    { id: 'babip', searchNames: ['BABIP'], level: 1, cats: ['타격'], summary: '' },
  ].map((t) => toSearchEntry(t, `/terms/${t.id}/`));
  const all = (q: string) => search(more, { q, level: 0, cat: ALL_CATS }).map((e) => e.id);
  // ‘whiffs’는 CSW%의 영어 이름 한 낱말이고, Whiff%와는 한 글자 다르다.
  assert.deepEqual(all('whiffs'), ['csw', 'whiff']);
  // 한 낱말 안에 든 것(BABIP)이 오타 후보(FIP)보다 앞이다.
  assert.deepEqual(all('bip'), ['babip', 'fip']);
});

test('순위와 레벨이 같으면 짧은 이름에 맞은 용어가 앞이다', () => {
  const more = [
    { id: 'ops', searchNames: ['OPS', 'On-base Plus Slugging'], level: 1, cats: ['타격'], summary: '' },
    { id: 'obp', searchNames: ['OBP', 'On-base Percentage'], searchAliases: ['on-base average'], level: 1, cats: ['타격'], summary: '' },
    { id: 'whip', searchNames: ['WHIP', 'Walks and Hits per Inning Pitched'], level: 1, cats: ['투구'], summary: '' },
    { id: 'bb-pct', searchNames: ['BB%', 'Walk Rate'], level: 1, cats: ['타격', '투구'], summary: '' },
    { id: 'k-bb', searchNames: ['K-BB%', 'Strikeout Rate Minus Walk Rate'], level: 2, cats: ['투구'], summary: '' },
  ].map((t) => toSearchEntry(t, `/terms/${t.id}/`));
  const all = (q: string) => search(more, { q, level: 0, cat: ALL_CATS }).map((e) => e.id);
  assert.deepEqual(all('walk'), ['bb-pct', 'whip', 'k-bb']);
  assert.deepEqual(all('on base'), ['obp', 'ops']);
  assert.deepEqual(all('on-base'), ['obp', 'ops']);
  // 레벨이 먼저다: 이름이 더 짧아도 레벨이 높으면 뒤다.
  const lv = [
    { id: 'long', searchNames: ['Abc Defghijk'], level: 1, cats: ['타격'], summary: '' },
    { id: 'short', searchNames: ['Abcd'], level: 2, cats: ['타격'], summary: '' },
  ].map((t) => toSearchEntry(t, `/terms/${t.id}/`));
  assert.deepEqual(search(lv, { q: 'abc', level: 0, cat: ALL_CATS }).map((e) => e.id), ['long', 'short']);
});

test('자모로 풀어 적은 한글과 전각 글자로도 찾는다', () => {
  assert.equal(norm('출루율'.normalize('NFD')), '출루율');
  assert.equal(norm('ＦＩＰ'), 'fip');
  assert.equal(norm('ｗＲＣ＋'), 'wrc+');
  assert.deepEqual(ids('수비 무관'.normalize('NFD')), ['fip']);
  // 떨어져 있던 자모가 구두점을 지우면서 붙어도 두 번 한 것과 같다
  for (const s of ['\u1107-\u1161', '\u1107 \u1161', 'ㅂ.ㅏ', 'İ-', '…']) assert.equal(norm(norm(s)), norm(s), JSON.stringify(s));
});

test('별칭과 영어 이름으로도 찾고, 오타는 여섯 글자부터 두 글자까지 봐준다', () => {
  const more = [
    { id: 'era', searchNames: ['ERA', '평균자책점', 'Earned Run Average'], searchAliases: ['방어율'], level: 1, cats: ['투구'], summary: '' },
    { id: 'barrel', searchNames: ['Barrel%', '배럴', 'Barrel Rate'], level: 2, cats: ['타격', '트래킹'], summary: '' },
    { id: 'framing', searchNames: ['Framing', '프레이밍'], level: 2, cats: ['수비'], summary: '' },
  ].map((t) => toSearchEntry(t, `/terms/${t.id}/`));
  const all = (q: string, level = 0, cat = ALL_CATS) => search(more, { q, level, cat }).map((e) => e.id);
  assert.deepEqual(all('방어율'), ['era']);
  assert.deepEqual(all('earned run'), ['era']);
  assert.deepEqual(all('framnig'), ['framing']); // 이웃한 두 글자를 바꿈(1)
  assert.deepEqual(all('farmnig'), ['framing']); // 두 군데(2)
  assert.deepEqual(all('fxamxxg'), []); // 세 글자
  assert.deepEqual(all('exa'), ['era']); // 짧은 말은 한 글자까지
  assert.deepEqual(all('exx'), []);
  // 오타 후보도 레벨과 분야로 거른다
  assert.deepEqual(all('framnig', 1), []);
  assert.deepEqual(all('framnig', 0, '투구'), []);
  assert.deepEqual(all('framnig', 2, '수비'), ['framing']);
});
