import { PLACES, CATEGORIES, findPlace, stayMinutes, walkMinutes, routeMinutes, quickPlan, swapStop, reasonFor, priceText } from './lib/planner.js';
import { WEATHER_URL, readWeather } from './lib/weather.js';

const $ = (id) => document.getElementById(id);
const DEMO = document.documentElement.hasAttribute('data-demo'); // בדוגמה אין שרת
let stops = [];
let reasons = new Map();
let question = '';
let seen = new Set();
let previous = null;
let turn = 0;
const EXAMPLE = $('question').placeholder;

/* ---------- הנוף: השמיים לפי השמש בתל אביב ---------- */

// גובה השמש במעלות, בחישוב מקורב. ככה חורף וקיץ נראים נכון
function sunHeight(date) {
  const turn = Math.PI / 180;
  const day = (date - Date.UTC(date.getUTCFullYear(), 0, 1)) / 86400000;
  const tilt = -23.44 * Math.cos(2 * Math.PI * (day + 10) / 365.25) * turn;
  const angle = ((date.getUTCHours() + date.getUTCMinutes() / 60) * 15 + 34.77 - 180) * turn;
  return Math.asin(Math.sin(32.07 * turn) * Math.sin(tilt) + Math.cos(32.07 * turn) * Math.cos(tilt) * Math.cos(angle)) / turn;
}
const now = new Date();
const height = sunHeight(now);
const rising = sunHeight(new Date(now.getTime() + 600000)) > height;
const sky = height < -6 ? 'night' : height > 9 ? 'day' : rising ? 'dawn' : 'sunset';
$('poster').dataset.sky = sky;

function drawScene() {
  const night = sky === 'night';
  const wall = night ? '#c9d3ea' : '#fffdf6';
  const shade = night ? '#97a6cb' : '#dfe6e6';
  const glass = night ? '#ffd873' : '#3f6c8f';
  const far = { night: '#24407a', day: '#a9d8dc', dawn: '#e3c9c4', sunset: '#e9956f' }[sky];
  const tower = (x, w, h) => `<path d="M${x} 400V${400 - h}h${w}V400z" fill="${far}"/>`;
  const windows = (x, y, w, rows) => Array.from({ length: rows }, (_, i) =>
    `<rect x="${x}" y="${y + i * 40}" width="${w}" height="13" rx="2" fill="${(i + x) % 3 || !night ? glass : '#6f80aa'}"/>`).join('');
  // בניין באוהאוס: מרפסות מעוגלות וצל בצד
  const house = (x, w, h, rows) => `<g><path d="M${x} 420V${420 - h}h${w - 34}q34 0 34 34V420z" fill="${wall}"/>
    <path d="M${x} 420V${420 - h}h${w * .2}V420z" fill="${shade}"/>${windows(x + w * .28, 442 - h, w * .5, rows)}
    ${Array.from({ length: rows }, (_, i) => `<path d="M${x + w * .55} ${458 - h + i * 40}h${w * .45 + 8}q8 0 8 9H${x + w * .55}z" fill="${shade}"/>`).join('')}</g>`;
  const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 0Q4-60-2-112h8Q14-60 8 0z" fill="#7b5236"/>
    ${[-160, -128, -90, -52, -20].map((a) => `<path d="M0-112q30-24 66 6q-34-8-66-6z" fill="${night ? '#1f6d62' : '#2b8a5b'}" transform="rotate(${a + 20} 0 -112)"/>`).join('')}</g>`;
  $('scene').innerHTML = `
    <circle cx="${night ? 205 : 230}" cy="${sky === 'day' ? 70 : night ? 90 : 300}" r="${night ? 40 : 74}" fill="${night ? '#fdf3cf' : '#ffca3a'}"/>
    ${tower(690, 54, 285)}${tower(752, 60, 325)}${tower(822, 46, 255)}${tower(960, 70, 220)}${tower(1090, 56, 270)}${tower(560, 60, 170)}
    <path d="M0 372H1200V520H0z" fill="${night ? '#123b66' : '#118c96'}"/>
    <path d="M150 392h170M120 414h230M185 436h120" stroke="${night ? '#fdf3cf' : '#ffe08a'}" stroke-width="5" stroke-linecap="round" opacity=".75"/>
    <path d="M330 404q90-14 150 4t140-6" stroke="#fff" stroke-width="4" fill="none" opacity=".45"/>
    <g><path d="M395 428l84 0q-10 22-26 22h-36q-16 0-22-22z" fill="#e2452f"/><path d="M438 420V338l44 82z" fill="#fff"/><path d="M430 420V352l-30 68z" fill="${shade}"/></g>
    ${house(1080, 150, 205, 4)}${house(905, 165, 170, 3)}${house(735, 160, 215, 4)}
    <g><path d="M622 424V238h56v186z" fill="${night ? '#c4a97c' : '#e9c995'}"/><path d="M622 424V238h18v186z" fill="${night ? '#9c8560' : '#cfa86e'}"/>
      <path d="M614 238h72l-10-14h-52zM630 224v-34h40v34zM626 190l24-34 24 34z" fill="${night ? '#a88d62' : '#d9b57c'}"/>
      <circle cx="652" cy="266" r="16" fill="#fffdf6"/><path d="M652 256v10l7 5" stroke="#14305c" stroke-width="3" fill="none"/>
      <path d="M642 424v-44q10-16 20 0v44zM644 330v-24q8-12 16 0v24z" fill="#14305c"/></g>
    <path d="M430 520Q620 404 1200 408V520z" fill="${night ? '#c7a973' : '#f6e2b8'}"/>
    <path d="M430 520Q620 404 1200 408v10Q640 424 470 520z" fill="#fff" opacity=".55"/>
    ${palm(860, 446, 1.25)}${palm(1035, 440, .95)}
    <g><path d="M745 484V432" stroke="#14305c" stroke-width="4"/><path d="M700 440q45-52 90 0z" fill="#e2452f"/><path d="M730 440q15-52 30 0z" fill="#fff"/><path d="M768 482h54l10-14" stroke="#14305c" stroke-width="5" fill="none"/></g>`;
}

/* ---------- המפה ---------- */

const COAST = [[34.7300, 32.0300], [34.7440, 32.0440], [34.7482, 32.0510], [34.7492, 32.0546], [34.7545, 32.0568], [34.7592, 32.0620], [34.7615, 32.0680], [34.7632, 32.0739], [34.7655, 32.0803], [34.7664, 32.0828], [34.7690, 32.0890], [34.7698, 32.0936], [34.7716, 32.0968], [34.7760, 32.1040], [34.7850, 32.1250]];
const YARKON = [[34.7725, 32.0975], [34.7800, 32.0966], [34.7870, 32.0990], [34.7960, 32.0983], [34.8200, 32.0985]];

function drawMap() {
  const box = $('map').getBoundingClientRect();
  if (!box.width || !stops.length) return;
  const { width, height } = box;
  const lats = stops.map((s) => s.lat), lngs = stops.map((s) => s.lng);
  const mid = [(Math.min(...lngs) + Math.max(...lngs)) / 2, (Math.min(...lats) + Math.max(...lats)) / 2];
  const spanX = Math.max(.007, Math.max(...lngs) - Math.min(...lngs)) * .848;
  const spanY = Math.max(.007, Math.max(...lats) - Math.min(...lats));
  const scale = Math.min((width - 170) / spanX, (height - 170) / spanY);
  const at = ([lng, lat]) => [width / 2 + (lng - mid[0]) * .848 * scale, height / 2 - 12 - (lat - mid[1]) * scale];
  const path = (points) => points.map((p, i) => (i ? 'L' : 'M') + at(p).map(Math.round)).join('');
  const color = { food: '#c9342b', beach: '#0b7f86', culture: '#2456ab' };
  const spots = stops.map((s) => at([s.lng, s.lat]));
  const labels = spots.map(([x, y], i) => {
    const left = x > width * .55 && !spots.some(([a, b], j) => j !== i && a < x && x - a < 150 && Math.abs(b - y) < 24);
    return `<text x="${x + (left ? -27 : 27)}" y="${y + 6}" text-anchor="${left ? 'end' : 'start'}">${stops[i].sign}</text>`;
  }).join('');
  $('map').innerHTML = `
    <path d="${path(COAST)}L${-width * 9} ${-height * 9}L${-width * 9} ${height * 9}z" fill="#118c96"/>
    <path d="${path(COAST)}" fill="none" stroke="#f0cf8e" stroke-width="12" stroke-linejoin="round"/>
    <path d="${path(YARKON)}" fill="none" stroke="#118c96" stroke-width="9" stroke-linejoin="round"/>
    ${PLACES.filter((p) => !stops.includes(p)).map((p) => { const [x, y] = at([p.lng, p.lat]); return `<circle cx="${x}" cy="${y}" r="5" fill="${color[p.category]}" opacity=".35"/>`; }).join('')}
    <path d="${path(stops.map((s) => [s.lng, s.lat]))}" fill="none" stroke="#14305c" stroke-width="5" stroke-dasharray="1 11" stroke-linecap="round"/>
    ${spots.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="19" fill="${color[stops[i].category]}" stroke="#fff" stroke-width="3"/><text class="n" x="${x}" y="${y + 8}" text-anchor="middle">${i + 1}</text>`).join('')}
    ${labels}`;
}
const mapObserver = new ResizeObserver(drawMap);
mapObserver.observe($('map'));

/* ---------- המסלול ---------- */

const node = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text });

function duration(minutes) {
  const halves = Math.max(1, Math.round(minutes / 30));
  if (halves === 1) return 'חצי שעה';
  const hours = Math.floor(halves / 2);
  const text = hours === 1 ? 'שעה' : hours === 2 ? 'שעתיים' : `${hours} שעות`;
  return halves % 2 ? `${text} וחצי` : text;
}

function render(note) {
  $('route-title').textContent = `${stops.length} תחנות, בערך ${duration(routeMinutes(stops))}`;
  if (note !== undefined) $('note').textContent = note;
  $('stops').replaceChildren(...stops.map((stop, i) => {
    const item = node('li', stop.category, '');
    const body = node('div', '', '');
    const swap = node('button', 'swap', 'להחליף');
    swap.type = 'button';
    swap.setAttribute('aria-label', `להחליף את ${stop.name}`);
    swap.onclick = () => replaceStop(i);
    const why = reasons.get(stop.id) || reasonFor(stop, question);
    body.append(node('h3', '', stop.name), node('p', 'meta', `${CATEGORIES[stop.category]}, בערך ${stayMinutes(stop)} דקות`), node('p', '', stop.text), node('p', 'price', priceText(stop)));
    if (why) body.append(node('p', 'why', `למה כאן: ${why}`));
    const links = node('div', 'links', '');
    if (stop.details.menu) links.append(Object.assign(node('a', 'swap', 'לתפריט'), { href: stop.details.menu, target: '_blank', rel: 'noopener', ariaLabel: `התפריט של ${stop.name}` }));
    links.prepend(swap);
    body.append(links);
    item.append(node('span', 'num', i + 1), body);
    if (stops[i + 1]) item.append(node('span', 'line', ''), node('p', 'walk', `${walkMinutes(stop, stops[i + 1])} דקות הליכה`));
    return item;
  }));

  const point = (s) => `${s.lat},${s.lng}`;
  const maps = 'https://www.google.com/maps/dir/?' + new URLSearchParams({
    api: 1, travelmode: 'walking', origin: point(stops[0]), destination: point(stops.at(-1)),
    ...(stops.length > 2 && { waypoints: stops.slice(1, -1).map(point).join('|') })
  });
  const link = DEMO ? maps : `${location.origin}${location.pathname}#r=${stops.map((s) => s.id).join(',')}`;
  $('navigate').href = maps;
  $('share').href = 'https://wa.me/?text=' + encodeURIComponent(`המסלול שלנו בתל אביב:\n${stops.map((s, i) => `${i + 1}. ${s.name}`).join('\n')}\n${link}`);
  $('undo').hidden = !previous;
  drawMap();
}

function replaceStop(index) {
  const old = stops[index];
  let next = swapStop(stops, index, question, seen.add(old.id));
  if (!next) next = swapStop(stops, index, question, seen = new Set([old.id]));
  if (!next) return;
  previous = stops;
  const added = next.find((stop) => !stops.includes(stop));
  stops = next;
  render(`${added.name} במקום ${old.name}. סידרנו מחדש את הסדר.`);
  $('stops').children[stops.indexOf(added)].querySelector('.swap').focus({ preventScroll: true });
}

$('undo').onclick = () => {
  stops = previous;
  previous = null;
  render('החזרנו את המסלול הקודם.');
  $('route-title').focus({ preventScroll: true });
};

const LIMIT_NOTES = {
  minute: 'הרבה בקשות ברצף, אז בנינו מסלול מהיר בלי AI. נסו שוב בעוד דקה.',
  user: 'הגעתם למספר המסלולים היומי עם AI. זה מסלול מהיר, בלי AI.',
  site: 'הסוכן סיים להיום. זה מסלול מהיר, בלי AI.'
};

async function plan(text) {
  const mine = ++turn;
  $('go').disabled = true;
  $('go').textContent = 'בונים מסלול…';
  $('note').textContent = 'בונים מסלול…'; // גם לקוראי מסך
  document.body.classList.add('busy');
  let ids = null;
  let note = DEMO ? 'מסלול מהיר, בלי AI. באתר עצמו הסוכן יבחר את המקומות.' : 'הסוכן לא זמין כרגע. זה מסלול מהיר, בלי AI.';
  if (!DEMO) {
    try {
      const response = await fetch('/api/plan', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: text }), signal: AbortSignal.timeout(20000)
      });
      const data = await response.json();
      if (response.ok) { ids = data.stops; note = 'הסוכן בחר את התחנות לפי מה שסיפרתם.'; }
      else if (data.error === 'region') note = 'הסוכן לא זמין במדינה שלכם. זה מסלול מהיר, בלי AI.';
      else if (LIMIT_NOTES[data.limit]) note = LIMIT_NOTES[data.limit];
    } catch { /* ממשיכים למסלול המהיר */ }
  }
  if (mine !== turn) return;
  question = text;
  seen = new Set();
  previous = null;
  reasons = new Map((ids || []).map((stop) => [stop.id, stop.why]));
  stops = ids ? ids.map((stop) => findPlace(stop.id)) : quickPlan(text);
  document.body.classList.remove('busy');
  $('go').disabled = false;
  $('go').textContent = 'בנו לי מסלול';
  render(note);
  $('route-title').focus({ preventScroll: true });
  $('route').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

$('form').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('question').value.trim() || EXAMPLE;
  $('question').value = text;
  if (!$('go').disabled) plan(text);
});
$('ideas').addEventListener('click', (event) => {
  const idea = event.target.closest('button');
  if (!idea || $('go').disabled) return;
  $('question').value = idea.textContent;
  plan(idea.textContent);
});

/* ---------- דיבור ---------- */

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (Recognition && !DEMO) {
  $('mic').hidden = false;
  let active = null;
  $('mic').onclick = () => {
    if (active) return active.stop();
    if ($('go').disabled) return;
    active = new Recognition();
    active.lang = 'he-IL';
    active.interimResults = true;
    let heard = '';
    let failed = false;
    $('mic').setAttribute('aria-pressed', 'true');
    active.onresult = (event) => {
      heard = Array.from(event.results, (result) => result[0].transcript).join(' ').slice(0, 300);
      $('question').value = heard;
    };
    active.onerror = () => { failed = true; };
    active.onend = () => {
      active = null;
      $('mic').setAttribute('aria-pressed', 'false');
      if (heard.trim()) plan(heard.trim());
      else if (failed) $('note').textContent = $('question').placeholder = 'לא הצלחנו לשמוע. אפשר לכתוב כאן';
    };
    try { active.start(); } catch { active.onend(); }
  };
}

/* ---------- מזג אוויר ---------- */

const DROPS = '<path class="drop" d="M16 41v5" stroke="#2f8fd0" stroke-width="3.5" stroke-linecap="round"/><path class="drop" d="M25 41v5" stroke="#2f8fd0" stroke-width="3.5" stroke-linecap="round"/><path class="drop" d="M34 41v5" stroke="#2f8fd0" stroke-width="3.5" stroke-linecap="round"/>';
function weatherIcon(kind, night) {
  const cloud = (color) => `<path class="drift" d="M14 39a8.5 8.5 0 0 1 0-17 11.5 11.5 0 0 1 22-1 9 9 0 0 1 0 18z" fill="${color}"/>`;
  const sun = `<circle class="glow" cx="24" cy="24" r="20" fill="#fff"/><g class="rays"><path d="M24 3v5M24 40v5M3 24h5M40 24h5M9 9l3.5 3.5M35.5 35.5l3.5 3.5M39 9l-3.5 3.5M12.5 35.5L9 39" stroke="#f08a00" stroke-width="3.5" stroke-linecap="round"/></g><circle cx="24" cy="24" r="11" fill="#ff9f1a"/><circle cx="21" cy="21" r="5" fill="#ffd05c"/>`;
  const moon = '<circle class="glow" cx="24" cy="24" r="20" fill="#8f7fe0"/><path d="M29 7a17 17 0 1 0 12 25A15 15 0 0 1 29 7z" fill="#ffe08a"/><path d="M38 9l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3z" fill="#fff"/>';
  const drops = night ? DROPS.replaceAll('#2f8fd0', '#9fd4ff') : DROPS;
  const light = night ? moon : sun;
  const art = {
    sun: light,
    partly: `<g transform="translate(13 -3) scale(.75)">${light}</g>${cloud('#fff')}`,
    cloud: `<g transform="translate(18 1) scale(.55)">${light}</g>${cloud(night ? '#c9d3ef' : '#8fa8cc')}`,
    rain: `<g transform="translate(0 -6)">${cloud(night ? '#c9d3ef' : '#6f93bf')}</g>${drops}`,
    storm: `<g transform="translate(0 -6)">${cloud('#c9d3ef')}</g><path d="M27 28l-8 10h6l-3 9 10-12h-6l4-7z" fill="#ffd05c"/>`
  }[kind];
  return `<svg viewBox="0 0 48 48" aria-hidden="true">${art}</svg>`;
}

// תגית קטנה. אם אין תחזית, היא פשוט לא מופיעה
async function loadWeather() {
  try {
    const response = await fetch(WEATHER_URL, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('weather failed');
    const now = readWeather(await response.json());
    const badge = $('weather');
    badge.className = `${now.icon}${now.night ? ' night' : ''}`;
    badge.innerHTML = weatherIcon(now.icon, now.night);
    const words = node('div', '', '');
    const top = node('div', 'sky', '');
    top.append(node('strong', '', `${now.temp}°`), now.text);
    words.append(top, node('div', 'tip', now.tip));
    badge.append(words);
    badge.hidden = false;
  } catch { /* האתר עובד גם בלי התגית */ }
}

/* ---------- התחלה ---------- */

drawScene();
// הציור מופיע מיד. התלת ממד נטען אחריו ומחליף אותו, ואם הוא לא נתמך הציור נשאר
if (!navigator.connection?.saveData) {
  import('./scene3d.js').then(({ startScene }) => {
    startScene($('poster'), $('scene3d'), sky);
    $('poster').classList.add('is-3d');
  }).catch((error) => console.warn('3D is off:', error.message));
}
const shared = [...new Set((location.hash.match(/^#r=([\w,-]+)$/)?.[1] || '').split(','))].map(findPlace).filter(Boolean).slice(0, 4);
if (shared.length > 1) {
  stops = shared;
  render('המסלול ששלחו לכם. אפשר להחליף תחנות, או לבנות מסלול משלכם.');
} else {
  question = 'עם ילדים, שלוש שעות, ים ואוכל';
  stops = quickPlan(question);
  render(`מסלול לדוגמה: ${question}.`);
}
document.fonts?.ready.then(drawMap);
loadWeather();
