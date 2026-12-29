'use strict';

/* ---------- המקומות ---------- */

const CATEGORIES = { food: 'אוכל', beach: 'חופים', culture: 'תרבות' };

const PLACES = [
  { id: 'port', name: 'נמל תל אביב', english: 'Tel Aviv Port', sign: 'הנמל', category: 'food', lat: 32.0965, lng: 34.7733, kids: true,
    text: 'טיילת עץ רחבה על שפת הים, עם מסעדות, בתי קפה וחנויות.' },
  { id: 'sarona', name: 'שרונה מרקט', english: 'Sarona Market', sign: 'שרונה', category: 'food', lat: 32.0715, lng: 34.7868, kids: true,
    text: 'שוק אוכל מקורה וממוזג עם דוכנים ומסעדות, ליד מתחם שרונה הירוק.' },
  { id: 'carmel', name: 'שוק הכרמל', english: 'Carmel Market', sign: 'שוק הכרמל', category: 'food', lat: 32.0687, lng: 34.7690, kids: true,
    text: 'השוק הגדול והתוסס של העיר, עם פירות, מאפים ואוכל רחוב.' },
  { id: 'levinsky', name: 'שוק לוינסקי', english: 'Levinsky Market', sign: 'לוינסקי', category: 'food', lat: 32.0602, lng: 34.7726, kids: false,
    text: 'רחובות של תבלינים, פיצוחים ומעדניות ותיקות בשכונת פלורנטין.' },
  { id: 'nahat', name: 'קפה נחת', english: 'Nahat Coffee', sign: 'נחת', category: 'food', lat: 32.0799, lng: 34.7753, kids: false,
    text: 'בית קפה ובית קלייה קטן ליד כיכר דיזנגוף, לאוהבי קפה טוב.' },
  { id: 'shneor', name: 'קפה שניאור', english: 'Cafe Shneor', sign: 'שניאור', category: 'food', lat: 32.0745, lng: 34.7704, kids: true,
    text: 'בית קפה שכונתי ונעים, עם ארוחות בוקר והרבה מנות טבעוניות.' },
  { id: 'hakosem', name: 'הקוסם', english: 'HaKosem', sign: 'הקוסם', category: 'food', lat: 32.0764, lng: 34.7767, kids: true,
    text: 'אוכל רחוב אהוב: פלאפל, סביח ושווארמה בפיתה.' },
  { id: 'abu-hassan', name: 'אבו חסן', english: 'Abu Hassan', sign: 'אבו חסן', category: 'food', lat: 32.0502, lng: 34.7509, kids: true,
    text: 'חומוסייה מפורסמת ביפו, פשוטה ומהירה, שפתוחה בבוקר ובצהריים.' },
  { id: 'old-man-sea', name: 'הזקן והים', english: 'The Old Man and the Sea', sign: 'הזקן והים', category: 'food', lat: 32.0528, lng: 34.7498, kids: true,
    text: 'מסעדת דגים ליד הים בנמל יפו, עם שולחן מלא סלטים.' },
  { id: 'goocha', name: "גוצ'ה דיזנגוף", english: 'Goocha Dizengoff', sign: "גוצ'ה", category: 'food', lat: 32.0847, lng: 34.7743, kids: true,
    text: 'מסעדת דגים ופירות ים ותיקה ונינוחה ברחוב דיזנגוף.' },
  { id: 'port-said', name: 'פורט סעיד', english: 'Port Said', sign: 'פורט סעיד', category: 'food', lat: 32.0648, lng: 34.7721, kids: false,
    text: 'מסעדה ובר תוססים לערב, עם תקליטים ושולחנות ליד בית הכנסת הגדול.' },
  { id: 'rothschild-48', name: 'רוטשילד 48 בראסרי', english: 'Rothschild 48 Brasserie', sign: 'רוטשילד 48', category: 'food', lat: 32.0639, lng: 34.7749, kids: false,
    text: 'בראסרי אלגנטי בסגנון צרפתי בשדרות רוטשילד, לארוחת ערב חגיגית.' },
  { id: 'metzitzim', name: 'חוף מציצים', english: 'Metzitzim Beach', sign: 'מציצים', category: 'beach', lat: 32.0936, lng: 34.7710, kids: true,
    text: 'חוף נעים בצפון העיר, במרחק הליכה קצר מהנמל.' },
  { id: 'gordon', name: 'חוף גורדון', english: 'Gordon Beach', sign: 'גורדון', category: 'beach', lat: 32.0828, lng: 34.7675, kids: true,
    text: 'חוף מרכזי ופופולרי, עם חול רחב ומשחקי כדורעף.' },
  { id: 'frishman', name: 'חוף פרישמן', english: 'Frishman Beach', sign: 'פרישמן', category: 'beach', lat: 32.0803, lng: 34.7669, kids: true,
    text: 'חוף עירוני מלא חיים על הטיילת, קרוב לבתי קפה ולמלונות.' },
  { id: 'jerusalem', name: 'חוף ירושלים', english: 'Jerusalem Beach', sign: 'ירושלים', category: 'beach', lat: 32.0739, lng: 34.7642, kids: true,
    text: 'חוף מרכזי בקצה רחוב אלנבי, במרחק הליכה משוק הכרמל.' },
  { id: 'art-museum', name: 'מוזיאון תל אביב לאמנות', english: 'Tel Aviv Museum of Art', sign: 'מוזיאון תל אביב', category: 'culture', lat: 32.0773, lng: 34.7869, kids: true,
    text: 'אמנות ישראלית ובינלאומית, מודרנית ועכשווית, בבניין מרשים.' },
  { id: 'habima', name: 'תיאטרון הבימה', english: 'Habima Theatre', sign: 'הבימה', category: 'culture', lat: 32.0725, lng: 34.7793, kids: false,
    text: 'התיאטרון הלאומי של ישראל, בכיכר גדולה בקצה שדרות רוטשילד.' },
  { id: 'eretz-israel', name: 'מוזיאון ארץ ישראל', english: 'Eretz Israel Museum', sign: 'ארץ ישראל', category: 'culture', lat: 32.1028, lng: 34.7956, kids: true,
    text: 'תערוכות על היסטוריה, ארכאולוגיה ותרבות הארץ, סביב גן פתוח.' },
  { id: 'clock-tower', name: 'מגדל השעון ביפו', english: 'Jaffa Clock Tower', sign: 'מגדל השעון', category: 'culture', lat: 32.0556, lng: 34.7566, kids: true,
    text: 'סמל מוכר מתחילת המאה העשרים, ונקודת פתיחה טובה לסיור ביפו העתיקה.' }
];

const findPlace = (id) => PLACES.find((place) => place.id === id);
const kidsText = (place) => (place.kids ? 'מתאים לילדים' : 'פחות מתאים לילדים קטנים');
const $ = (id) => document.getElementById(id);

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/* ---------- שמירת המפתחות בדפדפן ---------- */

const STORAGE = { map: 'tlv-guide-map-key', chat: 'tlv-guide-chat-key' };

function readKey(kind) {
  try {
    return localStorage.getItem(STORAGE[kind]) || '';
  } catch {
    return '';
  }
}

function saveKeys(keys) {
  try {
    for (const kind of ['map', 'chat']) {
      if (keys[kind]) localStorage.setItem(STORAGE[kind], keys[kind]);
      else localStorage.removeItem(STORAGE[kind]);
    }
    return readKey('map') === keys.map && readKey('chat') === keys.chat;
  } catch {
    return false;
  }
}

const savedKeys = { map: readKey('map'), chat: readKey('chat') };

/* ---------- מסך הפתיחה ---------- */

function setKeyError(kind, message) {
  $('error-' + kind).textContent = message;
  $('key-' + kind).setAttribute('aria-invalid', String(Boolean(message)));
}

function openWelcome(focusKind = 'map', errors = {}) {
  if ($('welcome').hidden) {
    for (const kind of ['map', 'chat']) {
      $('key-' + kind).value = savedKeys[kind];
      setKeyError(kind, '');
    }
    $('error-general').textContent = '';
  }
  for (const kind of Object.keys(errors)) setKeyError(kind, errors[kind]);
  $('welcome-back').hidden = !savedKeys.map && !savedKeys.chat;
  $('welcome').hidden = false;
  $('app').inert = true;
  $('key-' + focusKind).focus();
}

function closeWelcome() {
  $('welcome').hidden = true;
  $('app').inert = false;
}

// מוריד רווחים, ירידות שורה וסימנים בלתי נראים שנדבקים בהעתקה
const cleanKey = (text) => text.replace(/[\s\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, '');

$('welcome-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const keys = { map: cleanKey($('key-map').value), chat: cleanKey($('key-chat').value) };
  $('error-general').textContent = '';
  let badKey = '';

  for (const kind of ['map', 'chat']) {
    $('key-' + kind).value = keys[kind];
    const isBad = /[^\x21-\x7E]/.test(keys[kind]);
    setKeyError(kind, isBad ? 'זה לא נראה כמו מפתח. העתיקו אותו שוב והדביקו כאן.' : '');
    if (isBad && !badKey) badKey = kind;
  }
  if (badKey) {
    $('key-' + badKey).focus();
    return;
  }
  if (!keys.map && !keys.chat) {
    $('error-general').textContent = 'צריך להדביק לפחות מפתח אחד כדי להתחיל.';
    $('key-map').focus();
    return;
  }
  if (!saveKeys(keys)) {
    $('error-general').textContent = 'הדפדפן לא מאפשר לשמור את המפתחות. נסו לפתוח את העמוד בחלון רגיל ולא בחלון פרטי.';
    return;
  }
  // את המפה של Google אפשר לטעון רק פעם אחת, לכן מרעננים את העמוד
  location.reload();
});

$('welcome-back').addEventListener('click', closeWelcome);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !$('welcome').hidden && !$('welcome-back').hidden) closeWelcome();
});
document.querySelectorAll('[data-open-welcome]').forEach((button) => {
  button.addEventListener('click', () => openWelcome(button.dataset.openWelcome || 'map'));
});

/* ---------- רשימה, סינון ובחירה ---------- */

let currentFilter = 'all';
let selectedId = null;
const listItems = new Map();

const isVisible = (place) => currentFilter === 'all' || place.category === currentFilter;

function buildList() {
  for (const place of PLACES) {
    const item = element('li');
    const button = element('button', 'place');
    button.type = 'button';
    button.dataset.category = place.category;

    const names = element('span');
    const english = element('span', 'place-english', place.english);
    english.lang = 'en';
    names.append(element('span', 'place-name', place.name), english);

    button.append(
      element('span', 'place-dot'),
      names,
      element('span', 'place-category', CATEGORIES[place.category]),
      element('span', 'place-details', `${place.text} ${kidsText(place)}.`)
    );
    button.addEventListener('click', () => selectPlace(place.id));
    item.append(button);
    $('places').append(item);
    listItems.set(place.id, item);
  }
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  });
  if (selectedId && !isVisible(findPlace(selectedId))) {
    selectedId = null;
    if (infoWindow) infoWindow.close();
  }
  refresh();
}

function refresh() {
  for (const place of PLACES) {
    const selected = place.id === selectedId;
    const item = listItems.get(place.id);
    item.hidden = !isVisible(place);
    item.firstChild.classList.toggle('is-selected', selected);
    item.firstChild.setAttribute('aria-pressed', String(selected));

    const marker = markers.get(place.id);
    if (marker) {
      const wantedMap = isVisible(place) ? map : null;
      if (marker.pin.map !== wantedMap) marker.pin.map = wantedMap;
      marker.pin.zIndex = selected ? 1000 : null;
      marker.sign.classList.toggle('is-selected', selected);
    }
  }
}

function selectPlace(id) {
  const place = findPlace(id);
  selectedId = id;
  if (isVisible(place)) refresh();
  else setFilter('all');
  scrollListTo(id);
  showOnMap(place);
}

// גוללים רק את הרשימה עצמה, כדי שהתשובה של המדריך תישאר על המסך
function scrollListTo(id) {
  const list = $('places');
  const item = listItems.get(id);
  if (item.offsetTop < list.scrollTop) {
    list.scrollTop = item.offsetTop;
  } else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
    list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
  }
}

$('filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (button) setFilter(button.dataset.filter);
});

/* ---------- המפה ---------- */

let map = null;
let infoWindow = null;
let mapRejected = false;
const markers = new Map();

function showMapMessage(text, button) {
  document.body.classList.add('no-map');
  $('map-message-text').textContent = text;
  $('map-key-button').hidden = button !== 'key';
  $('map-retry-button').hidden = button !== 'retry';
  $('map-message').hidden = false;
}

function showMapLoadError() {
  if (mapRejected) return;
  showMapMessage(navigator.onLine
    ? 'המפה לא נטענה. בדקו את החיבור לאינטרנט ונסו שוב.'
    : 'אין חיבור לאינטרנט, ולכן המפה לא נטענה.', 'retry');
}

// Google קורא לפונקציה הזו כשהוא דוחה את המפתח של המפה
window.gm_authFailure = () => {
  mapRejected = true;
  $('map-key-button').textContent = 'החלפת המפתח למפה';
  showMapMessage('Google לא קיבל את המפתח של המפה.', 'key');
  openWelcome('map', { map: 'המפתח של המפה נדחה. בדקו שהעתקתם את כולו, או הביאו מפתח חדש. אם הוא עבד קודם, אולי נגמרה המכסה להיום.' });
};

window.startMap = async () => {
  try {
    const [{ Map: GoogleMap, InfoWindow }, { AdvancedMarkerElement }] = await Promise.all([
      google.maps.importLibrary('maps'),
      google.maps.importLibrary('marker')
    ]);
    if (mapRejected) return;

    map = new GoogleMap($('map'), {
      center: { lat: 32.079, lng: 34.776 },
      zoom: $('map').clientHeight > 650 ? 14 : 13,
      mapId: 'DEMO_MAP_ID',
      gestureHandling: 'greedy',
      mapTypeControl: false,
      streetViewControl: false
    });
    infoWindow = new InfoWindow({ maxWidth: 280 });

    for (const place of PLACES) {
      const sign = element('div', 'sign', place.sign);
      sign.dataset.category = place.category;
      sign.dir = 'rtl';
      const pin = new AdvancedMarkerElement({
        position: { lat: place.lat, lng: place.lng },
        title: place.name,
        content: sign,
        gmpClickable: true
      });
      pin.addEventListener('gmp-click', () => selectPlace(place.id));
      markers.set(place.id, { pin, sign });
    }
    $('map-message').hidden = true;
    refresh();
    if (selectedId) showOnMap(findPlace(selectedId));
  } catch (error) {
    console.error(error);
    showMapLoadError();
  }
};

function showOnMap(place) {
  const marker = markers.get(place.id);
  if (!map || !marker || mapRejected) return;

  const title = element('div', 'info-title', place.name);
  const body = element('div', 'info-body');
  title.dir = body.dir = 'rtl';
  body.append(element('div', '', place.text), element('div', 'info-kids', kidsText(place)));

  if (map.getZoom() < 15) map.setZoom(15);
  map.panTo({ lat: place.lat, lng: place.lng });
  infoWindow.close();
  infoWindow.setHeaderContent(title);
  infoWindow.setContent(body);
  infoWindow.open({ map, anchor: marker.pin, shouldFocus: false });
}

function loadMap() {
  if (!savedKeys.map) {
    showMapMessage('חסר המפתח למפה, ולכן היא לא מוצגת.', 'key');
    return;
  }
  const script = document.createElement('script');
  script.src = 'https://maps.googleapis.com/maps/api/js?' + new URLSearchParams({
    key: savedKeys.map, v: 'weekly', language: 'he', region: 'IL', loading: 'async', callback: 'startMap'
  });
  script.async = true;
  script.onerror = showMapLoadError;
  document.head.append(script);
}

$('map-retry-button').addEventListener('click', () => location.reload());

/* ---------- הצ'אט עם Gemini ---------- */

const MODEL = 'gemini-3.8-flash';
const BACKUP_MODEL = 'gemini-3.5-flash-lite';
const isBusy = (status) => status === 503 || status === 429;

const INSTRUCTIONS = [
  'אתה מדריך טיולים ידידותי בתל אביב. ענה על השאלה האחרונה, והתחשב בכל השיחה עד עכשיו.',
  'בחר תמיד מקום אחד בלבד מהרשימה הבאה, המתאים ביותר לשאלה:',
  JSON.stringify(PLACES.map((place) => ({
    placeId: place.id, name: place.name, english: place.english,
    category: CATEGORIES[place.category], description: place.text, kids: kidsText(place)
  }))),
  'החזר אך ורק JSON, בלי שום טקסט לפניו או אחריו, במבנה הזה:',
  '{"placeId": "המזהה מהרשימה", "answer": "תשובה קצרה בעברית, משפט או שניים"}',
  'אין לך מידע חי על מזג אוויר, שעות פתיחה או מחירים, אז אל תמציא אותם.'
].join('\n');

let conversation = [];

// שגיאה שההודעה שלה מיועדת להצגה על המסך
class GuideError extends Error {
  constructor(message, keyRejected = false) {
    super(message);
    this.keyRejected = keyRejected;
  }
}

async function callGemini(model, contents) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 60000);
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': savedKeys.chat },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: INSTRUCTIONS }] }, contents }),
      signal: controller.signal
    });
    return { status: response.status, ok: response.ok, body: await response.text() };
  } catch {
    throw new GuideError(controller.signal.aborted
      ? 'המדריך לא ענה בזמן. נסו לשאול שוב.'
      : 'אין חיבור לאינטרנט. בדקו את החיבור ונסו שוב.');
  } finally {
    clearTimeout(timer);
  }
}

// מוצא את ה-JSON גם אם יש טקסט סביבו, ומוודא שהמקום באמת ברשימה
function extractReply(text) {
  for (let start = text.indexOf('{'); start !== -1; start = text.indexOf('{', start + 1)) {
    for (let end = text.lastIndexOf('}'); end > start; end = text.lastIndexOf('}', end - 1)) {
      try {
        const data = JSON.parse(text.slice(start, end + 1));
        if (findPlace(data.placeId) && typeof data.answer === 'string' && data.answer.trim()) {
          return { placeId: data.placeId, answer: data.answer.trim() };
        }
      } catch { /* ממשיכים לחפש */ }
    }
  }
  return null;
}

async function askGuide(question) {
  const contents = [...conversation, { role: 'user', parts: [{ text: question }] }];
  let result = await callGemini(MODEL, contents);
  if (isBusy(result.status)) result = await callGemini(BACKUP_MODEL, contents);

  if (!result.ok) {
    if (result.status === 401 || result.status === 403 ||
        (result.status === 400 && result.body.includes('API_KEY_INVALID'))) {
      throw new GuideError("המפתח של הצ'אט נדחה.", true);
    }
    if (isBusy(result.status)) {
      throw new GuideError('המדריך עמוס כרגע, או שנגמרה המכסה. חכו קצת ונסו שוב.');
    }
    throw new GuideError('משהו השתבש אצל המדריך. נסו שוב בעוד רגע.');
  }

  let text = '';
  try {
    const parts = JSON.parse(result.body).candidates?.[0]?.content?.parts || [];
    text = parts.filter((part) => !part.thought).map((part) => part.text || '').join('');
  } catch { /* תשובה לא קריאה, מטופל למטה */ }

  const reply = extractReply(text);
  if (!reply) throw new GuideError('המדריך לא הצליח לבחור מקום מהרשימה. נסו לשאול במילים אחרות.');

  conversation = [...contents, { role: 'model', parts: [{ text: JSON.stringify(reply) }] }].slice(-20);
  return reply;
}

function showAnswer(text, isError = false) {
  $('answer').textContent = text;
  $('answer').classList.toggle('is-error', isError);
  $('answer').scrollTop = 0;
}

$('ask-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  if ($('ask-button').disabled) return;
  const question = $('question').value.trim();
  if (!question) {
    showAnswer('כתבו קודם שאלה, ואז לחצו על "שאלו".', true);
    $('question').focus();
    return;
  }

  $('ask-button').disabled = true;
  showAnswer('המדריך חושב…');
  try {
    const reply = await askGuide(question);
    if ($('question').value.trim() === question) $('question').value = '';
    showAnswer(reply.answer);
    selectPlace(reply.placeId);
  } catch (error) {
    if (!(error instanceof GuideError)) console.error(error);
    showAnswer(error instanceof GuideError ? error.message : 'משהו השתבש. נסו שוב.', true);
    if (error.keyRejected) {
      openWelcome('chat', { chat: "המפתח של הצ'אט נדחה. בדקו שהעתקתם את כולו, או הביאו מפתח חדש." });
    }
  } finally {
    $('ask-button').disabled = false;
  }
});

/* ---------- התחלה ---------- */

buildList();
refresh();
$('chat').hidden = !savedKeys.chat;
$('chat-missing').hidden = Boolean(savedKeys.chat);
if (savedKeys.map || savedKeys.chat) loadMap();
else {
  showMapMessage('חסר המפתח למפה, ולכן היא לא מוצגת.', 'key');
  openWelcome('map');
}
