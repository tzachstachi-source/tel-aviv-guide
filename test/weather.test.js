import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WEATHER_URL, readWeather, tip } from '../lib/weather.js';

const sample = () => ({
  current: { time: '2026-12-30T18:15', temperature_2m: 16.3, weather_code: 1, wind_speed_10m: 11.8, is_day: 0 },
  hourly: { time: ['2026-12-30T18:00', '2026-12-30T19:00', '2026-12-30T20:00'], precipitation_probability: [0, 5, 10] }
});

test('weather is read and named correctly', () => {
  const now = readWeather(sample());
  assert.equal(now.temp, 16);
  assert.equal(now.text, 'בהיר ברובו');
  assert.equal(now.tip, "ז'קט קל ויוצאים");
});
test('missing weather data is refused, not shown as a number', () => {
  const data = sample();
  data.current.temperature_2m = null;
  assert.throws(() => readWeather(data));
  assert.throws(() => readWeather({}));
});
test('the tip stays honest about rain, storms and strong wind', () => {
  const nice = { temp: 24, icon: 'sun', night: false, wind: 10, rainSoon: 0 };
  assert.equal(tip(nice), 'יום נעים לטיול');
  assert.match(tip({ ...nice, rainSoon: 70 }), /מטרייה/);
  assert.match(tip({ ...nice, icon: 'storm' }), /מקורה/);
  assert.match(tip({ ...nice, wind: 50 }), /מקורה/);
  assert.match(tip({ ...nice, temp: 36 }), /מים/);
});
test('the security policy allows the weather service', () => {
  assert.ok(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8').includes(new URL(WEATHER_URL).origin));
});
