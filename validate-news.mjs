/**
 * Checks news.json the way the app reads it (src-tauri/src/news.rs in
 * rsipka/ReacherCM). The app leaves a malformed item out silently, so CI is
 * where a typo is caught.
 *
 *   node validate-news.mjs
 */

import { readFileSync } from 'fs';

const PLATFORMS = ['windows', 'macos', 'linux', 'android', 'ios'];
const KEYS = ['id', 'date', 'title', 'body', 'link', 'linkLabel', 'until', 'minVersion', 'maxVersion', 'platforms', 'translations'];
const bytes = (s) => Buffer.byteLength(s, 'utf8');
const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const isText = (s, max) => typeof s === 'string' && bytes(s) <= max;

const problems = [];
let list;
try {
	list = JSON.parse(readFileSync(new URL('./news.json', import.meta.url), 'utf8'));
} catch (e) {
	console.error(`news.json: ${e.message}`);
	process.exit(1);
}
if (!Array.isArray(list)) {
	console.error('news.json: must be a JSON array');
	process.exit(1);
}
if (list.length > 50) problems.push('more than 50 items: the app reads only the first 50, drop old ones');

const ids = new Set();
list.forEach((item, i) => {
	const at = `item ${i + 1}${item?.id ? ` (${item.id})` : ''}`;
	const bad = (msg) => problems.push(`${at}: ${msg}`);
	if (typeof item !== 'object' || item === null || Array.isArray(item)) return bad('not an object');
	for (const key of Object.keys(item)) if (!KEYS.includes(key)) bad(`unknown field "${key}"`);
	if (typeof item.id !== 'string' || !/^[A-Za-z0-9._-]{1,64}$/.test(item.id)) bad('id: 1-64 of A-Z a-z 0-9 . _ -');
	else if (ids.has(item.id)) bad('id used twice');
	else ids.add(item.id);
	if (!isDate(item.date)) bad('date: YYYY-MM-DD');
	if (item.until !== undefined && !isDate(item.until)) bad('until: YYYY-MM-DD');
	if (isDate(item.date) && isDate(item.until) && item.until < item.date) bad('until is before date');
	if (!isText(item.title, 200) || !item.title.trim()) bad('title: required, at most 200 bytes');
	if (item.body !== undefined && !isText(item.body, 8192)) bad('body: text, at most 8 KB');
	if (item.link !== undefined && !(typeof item.link === 'string' && /^https:\/\/\S+$/.test(item.link) && item.link.length <= 2048)) bad('link: one https:// address');
	if (item.linkLabel !== undefined && !isText(item.linkLabel, 200)) bad('linkLabel: at most 200 bytes');
	for (const key of ['minVersion', 'maxVersion']) {
		if (item[key] !== undefined && !(typeof item[key] === 'string' && /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(item[key]))) bad(`${key}: a version like 26.12.1`);
	}
	if (item.platforms !== undefined && !(Array.isArray(item.platforms) && item.platforms.every((p) => PLATFORMS.includes(p)))) bad(`platforms: a list of ${PLATFORMS.join(', ')}`);
	if (item.translations !== undefined) {
		const tr = item.translations;
		if (typeof tr !== 'object' || tr === null || Array.isArray(tr)) bad('translations: an object keyed by language');
		else for (const [lang, t] of Object.entries(tr)) {
			if (!/^[a-z]{2}(-[A-Za-z]{2,4})?$/.test(lang)) bad(`translations.${lang}: key must be a language code like cs`);
			if (typeof t !== 'object' || t === null) { bad(`translations.${lang}: an object with title and/or body`); continue; }
			for (const key of Object.keys(t)) if (key !== 'title' && key !== 'body') bad(`translations.${lang}: unknown field "${key}"`);
			if (t.title !== undefined && !isText(t.title, 200)) bad(`translations.${lang}.title: at most 200 bytes`);
			if (t.body !== undefined && !isText(t.body, 8192)) bad(`translations.${lang}.body: at most 8 KB`);
		}
	}
});

if (problems.length) {
	for (const p of problems) console.error(`news.json: ${p}`);
	process.exit(1);
}
console.log(`news.json: ${list.length} item(s) ok`);
