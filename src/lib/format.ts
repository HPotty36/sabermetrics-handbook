// 눈금 막대의 숫자 표기와 위치.

export type Fmt = 'int' | 'dec1' | 'dec2' | 'dec3';

export function fmt(v: number, s: { fmt: Fmt; unit?: string }): string {
  let str: string;
  if (s.fmt === 'dec3') str = Math.abs(v) < 1 ? v.toFixed(3).replace(/^(-?)0/, '$1') : v.toFixed(3);
  else if (s.fmt === 'dec2') str = v.toFixed(2);
  else if (s.fmt === 'dec1') str = v.toFixed(1);
  else str = String(Math.round(v));
  // 0으로 반올림된 음수(−0.0004 → ‘-.000’)는 부호를 뗀다. ‘−0.0’은 0보다 작은 값처럼 읽힌다.
  if (/^-[0.]+$/.test(str)) str = str.slice(1);
  return str.replace('-', '−') + (s.unit ?? '');
}

/**
 * 한국어 글의 줄이 엉뚱한 데서 꺾이지 않게, 보이지 않는 이음 문자(U+2060)를 넣는다. 화면에 그릴 때만 쓴다(검색 색인, 문서 제목, 설명에는 넣지 않는다).
 * CSS의 word-break: keep-all은 글자 사이만 지켜서, 기호 뒤의 조사가 다음 줄로 떨어지거나(‘1% / 다’, ‘쉬운 공’ / 으로) 줄이 ‘·’로 시작했다.
 * ‘·’ 뒤에서는 그대로 꺾인다. 영어 글에는 걸리는 것이 거의 없어 그대로 둔다.
 */
export function glue(t: string): string {
  return t.replace(/([)\]%°’”])(?=[가-힣])/g, '$1\u2060').replace(/([^\s\u2060])(?=·)/g, '$1\u2060');
}

/** 막대 왼쪽 끝에서의 위치(%)를 소수 둘째 자리 문자열로 준다. */
export function pos(v: number, s: { min: number; max: number }): string {
  return (((v - s.min) / (s.max - s.min)) * 100).toFixed(2);
}

/**
 * 평균 설명에서, 옆에 크게 따로 적는 평균 숫자를 뺀 말.
 * ‘2026 MLB 평균 4.17 (2025년 4.15)’ → ‘2026 MLB 평균 (2025년 4.15)’. 숫자가 그대로 들어 있지 않으면 설명을 그대로 둔다.
 */
export function avgCaption(avg: { v: number; t: string }, s: { fmt: Fmt; unit?: string }): string {
  const n = fmt(avg.v, s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(^|[^\\d.])${n}(?![\\d])`);
  if (!re.test(avg.t)) return avg.t;
  return avg.t.replace(re, '$1').replace(/\s{2,}/g, ' ').replace(/\s+\)/g, ')').trim();
}
