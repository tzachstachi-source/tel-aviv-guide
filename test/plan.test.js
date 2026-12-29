import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { POST } from '../api/plan.js';
import { quickPlan, swapStop, understand, reasonFor, priceText, PLACES } from '../lib/planner.js';

const KEY = 'secret-test-key';
let counts, geminiCalls, geminiReply;
beforeEach(() => {
  counts = new Map(); geminiCalls = [];
  geminiReply = { stops: [{ id: 'port', why: 'א' }, { id: 'metzitzim', why: 'ב' }] };
  Object.assign(process.env, { GEMINI_API_KEY: KEY, KV_REST_API_URL: 'https://kv.test', KV_REST_API_TOKEN: 't' });
  delete process.env.SITE_DAILY_LIMIT;
  globalThis.fetch = async (url, options) => {
    if (String(url).startsWith('https://kv.test')) {
      const key = JSON.parse(options.body)[0][1];
      counts.set(key, (counts.get(key) || 0) + 1);
      return Response.json([{ result: counts.get(key) }, { result: 1 }]);
    }
    geminiCalls.push(options);
    return Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify(geminiReply) }] } }] });
  };
});
const ask = (question = 'ים', { ip = '1.1.1.1', origin = 'https://site.test', country = 'IL' } = {}) => POST(new Request('https://site.test/api/plan', {
  method: 'POST', headers: { host: 'site.test', origin, 'x-forwarded-for': ip, ...(country && { 'x-vercel-ip-country': country }) }, body: JSON.stringify({ question })
}));

test('returns a route and never the key', async () => {
  const response = await ask();
  const body = await response.text();
  assert.equal(response.status, 200);
  assert.equal(JSON.parse(body).stops.length, 2);
  assert.ok(!body.includes(KEY) && !JSON.stringify([...response.headers]).includes(KEY));
});
test('blocks one visitor after 3 a minute, not others', async () => {
  for (let i = 0; i < 3; i++) assert.equal((await ask()).status, 200);
  assert.equal((await ask()).status, 429);
  assert.equal((await ask('ים', { ip: '2.2.2.2' })).status, 200);
  assert.equal(geminiCalls.length, 4);
});
test('blocks a visitor after 10 a day', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.UTC(2027, 0, 1, 9) });
  for (let i = 0; i < 10; i++) { assert.equal((await ask()).status, 200); t.mock.timers.tick(60000); }
  assert.equal((await (await ask()).json()).limit, 'user');
});
test('counts one IPv6 network as one visitor, however it is written', async () => {
  for (const ip of ['2001:db8::1', '2001:db8::2', '2001:0DB8:0:0:9::3']) assert.equal((await ask('ים', { ip })).status, 200);
  assert.equal((await ask('ים', { ip: '2001:db8:0:0:1:2:3:4' })).status, 429);
  assert.equal((await ask('ים', { ip: '2001:db8:0:1::1' })).status, 200);
});
test('counts IPv4 inside IPv6 by the IPv4 address', async () => {
  for (let i = 0; i < 3; i++) await ask('ים', { ip: '::ffff:1.1.1.1' });
  assert.equal((await ask('ים', { ip: '1.1.1.1' })).status, 429);
  assert.equal((await ask('ים', { ip: '::ffff:2.2.2.2' })).status, 200);
});
test('logs neither the key nor text from the model', async (t) => {
  const log = t.mock.method(console, 'error', () => {});
  const mock = globalThis.fetch;
  globalThis.fetch = async (url, options) => { new Headers(options.headers); return mock(url, options); };
  process.env.GEMINI_API_KEY = `${KEY}\nx`; // מפתח שהודבק עם שורה מיותרת
  assert.equal((await ask()).status, 503);
  process.env.GEMINI_API_KEY = KEY;
  globalThis.fetch = async (url, options) => (String(url).startsWith('https://kv.test') ? mock(url, options)
    : Response.json({ candidates: [{ content: { parts: [{ text: 'אני דנה' }] } }] }));
  assert.equal((await ask()).status, 503);
  const lines = log.mock.calls.map((call) => call.arguments.join(' '));
  assert.equal(lines.length, 2);
  assert.ok(lines.every((line) => !line.includes(KEY) && !line.includes('דנה')));
});
test('.env files are never uploaded to Vercel', () => {
  assert.ok(readFileSync(new URL('../.vercelignore', import.meta.url), 'utf8').split('\n').includes('.env*'));
});
test('stops the whole site at the daily limit', async () => {
  process.env.SITE_DAILY_LIMIT = '2';
  await ask('ים', { ip: '1' }); await ask('ים', { ip: '2' });
  assert.equal((await (await ask('ים', { ip: '3' })).json()).limit, 'site');
  assert.equal(geminiCalls.length, 2);
});
test('no counter means no Gemini call', async () => {
  delete process.env.KV_REST_API_URL;
  assert.equal((await ask()).status, 503);
  assert.equal(geminiCalls.length, 0);
});
test('rejects other sites, long and empty questions', async () => {
  assert.equal((await ask('ים', { origin: 'https://evil.test' })).status, 403);
  assert.equal((await ask('א'.repeat(301))).status, 400);
  assert.equal((await ask(' ')).status, 400);
  assert.equal(geminiCalls.length, 0);
});
test('drops invented places', async () => {
  geminiReply = { stops: [{ id: 'fake', why: 'x' }, { id: 'port', why: 'y' }] };
  assert.equal((await ask()).status, 503);
});
test('quick plan follows the request', () => {
  const kids = quickPlan('עם ילדים, שלוש שעות, ים ואוכל');
  assert.equal(kids.length, 3);
  assert.ok(kids.every((p) => p.kids) && kids.some((p) => p.category === 'beach') && kids.some((p) => p.category === 'food'));
  assert.ok(quickPlan('חצי יום ביפו, לא יקר').filter((p) => p.lat < 32.057).length >= 2);
  assert.deepEqual(understand('ערב זוגי, שעתיים, אוכל ותרבות').wants, ['food', 'culture']);
  assert.ok(!understand('צהריים עם אוכל').wants.includes('beach'));
  const swapped = swapStop(kids, 0, 'עם ילדים');
  assert.equal(new Set(swapped).size, 3);
  assert.ok(!swapped.includes(kids[0]));
});

test('free tier is never used where only the paid service is allowed', async () => {
  for (const country of ['DE', 'GB', 'CH', '']) assert.equal((await ask('ים', { country })).status, 403);
  assert.equal((await ask('ים', { country: 'US' })).status, 200);
  assert.equal(geminiCalls.length, 1);
});
test('falls back when the free quota at Google is used up', async () => {
  const counter = globalThis.fetch;
  globalThis.fetch = (url, options) => (String(url).startsWith('https://kv.test') ? counter(url, options) : Promise.resolve(new Response('{}', { status: 429 })));
  assert.equal((await ask()).status, 503);
});
test('reasons only repeat what was asked', () => {
  const port = PLACES.find((place) => place.id === 'port');
  assert.equal(reasonFor(port, 'עם ילדים, אוכל'), 'ביקשתם אוכל, מתאים לילדים');
  assert.equal(reasonFor(port, 'משהו נחמד'), '');
});

test('prices: a cheap request avoids expensive places, and unknown stays unknown', () => {
  const text = 'חצי יום ביפו, לא יקר';
  const route = quickPlan(text);
  assert.ok([...route, ...swapStop(route, 0, text)].every((place) => place.details.level !== 'יקר'));
  assert.equal(priceText(PLACES.find((place) => place.id === 'abu-hassan')), 'מחיר לא ידוע');
  assert.match(priceText(PLACES.find((place) => place.id === 'goocha')), /יקר.*84 עד 176.*29\.12\.2026/);
});
