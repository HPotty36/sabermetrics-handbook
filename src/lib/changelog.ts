// 바뀐 내용(src/content/changelog.json). 페이지(changelog.astro)와 RSS(rss.xml.ts)가 같이 쓴다. 어긋나면 빌드를 멈춘다.
import json from '../content/changelog.json';
import { changelogSchema } from './schema.ts';
import { formatIssues, validateChangelog } from './validate.ts';

const parsed = changelogSchema.safeParse(json);
const problems = parsed.success ? validateChangelog(parsed.data) : formatIssues('changelog.json', parsed.error.issues);
if (problems.length) throw new Error(`changelog.json에서 문제 ${problems.length}개를 찾았다.\n${problems.map((p) => `  - ${p}`).join('\n')}`);

/** 새것부터 */
export const changelog = parsed.data!;
