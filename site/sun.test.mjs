// Run: node site/sun.test.mjs
// Loads the sun function straight out of index.html so the page and the test share one implementation.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'index.html'), 'utf8');
const src = html.match(/<script id="sun-core">([\s\S]*?)<\/script>/)[1];
const ctx = vm.createContext({});
vm.runInContext(src, ctx);
const { sunTimes, localParts } = ctx.SUN;

const TZ = 'America/Los_Angeles';
const st = sunTimes(2026, 12, 21, 47.6101, -122.2015);
const rise = localParts(st.sunrise, TZ).minutes;
const set = localParts(st.sunset, TZ).minutes;
const fmt = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`;

assert.ok(Math.abs(rise - (7 * 60 + 55)) <= 5, `sunrise ${fmt(rise)} not within 5 min of 07:55`);
assert.ok(Math.abs(set - (16 * 60 + 20)) <= 5, `sunset ${fmt(set)} not within 5 min of 16:20`);
console.log(`PASS sun.test: Bellevue 2026-12-21 sunrise ${fmt(rise)} PST, sunset ${fmt(set)} PST (within 5 min of 07:55 / 16:20)`);
